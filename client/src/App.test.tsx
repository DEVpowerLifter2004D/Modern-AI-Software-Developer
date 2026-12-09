import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const savedEntry = {
  id: '1',
  word: '学生',
  reading: 'がくせい',
  meaning: 'student',
  createdAt: new Date().toISOString(),
}

type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>

function response(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as unknown as Response
}

let fetchMock = vi.fn<Parameters<FetchLike>, ReturnType<FetchLike>>()

beforeEach(() => {
  fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input)
    if (url === '/api/vocab') return response([savedEntry])
    return response({ data: [] })
  })
  vi.stubGlobal('fetch', fetchMock as unknown as FetchLike)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('App', () => {
  it('shows the three main navigation actions', async () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Từ vựng' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Quick Quiz' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tra từ' })).toBeInTheDocument()
  })

  it('renders saved vocabulary loaded from the API', async () => {
    render(<App />)

    await userEvent.click(screen.getByRole('button', { name: 'Từ vựng' }))

    expect(await screen.findByText('学生')).toBeInTheDocument()
    expect(screen.getByText('student')).toBeInTheDocument()
  })

  it('shows an empty state when there is no saved vocabulary', async () => {
    fetchMock.mockImplementation(async () => response([]))
    render(<App />)

    await userEvent.click(screen.getByRole('button', { name: 'Từ vựng' }))

    expect(await screen.findByText(/Chưa có từ vựng nào/)).toBeInTheDocument()
  })

  it('does not save a dictionary result that has no English meaning', async () => {
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url === '/api/vocab') return response([])
      if (url.startsWith('/api/dictionary/search')) {
        return response({
          data: [{ slug: 'がく', word: 'がく', reading: 'がく', meanings: [] }],
        })
      }
      return response({}, 201)
    })
    render(<App />)

    await userEvent.type(screen.getByLabelText(/Từ khóa tra từ điển/i), 'study')
    await userEvent.click(screen.getByRole('button', { name: 'Tra' }))

    const saveButton = await screen.findByRole('button', { name: 'Lưu vào từ vựng' })
    await userEvent.click(saveButton)

    expect(screen.getByRole('alert')).toHaveTextContent(/nghĩa/i)
    await waitFor(() => {
      const postCall = fetchMock.mock.calls.find(([url]) => String(url) === '/api/vocab')
      expect(postCall?.[1]?.method ?? 'GET').not.toBe('POST')
    })
  })

  it('explains that a quiz needs at least two saved words', async () => {
    fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url === '/api/vocab') return response([savedEntry])
      if (url === '/api/quiz') {
        return response({ error: 'Cần ít nhất 2 từ vựng có nghĩa khác nhau để làm quiz.' }, 409)
      }
      return response({ data: [] })
    })
    render(<App />)

    await userEvent.click(screen.getByRole('button', { name: 'Quick Quiz' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/ít nhất 2 từ vựng/i)
  })

  it('filters saved vocabulary by meaning', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Từ vựng' }))
    await screen.findByText('学生')

    await userEvent.type(screen.getByLabelText('Tìm trong từ vựng đã lưu'), 'stud')
    expect(screen.getByText('学生')).toBeInTheDocument()

    await userEvent.clear(screen.getByLabelText('Tìm trong từ vựng đã lưu'))
    await userEvent.type(screen.getByLabelText('Tìm trong từ vựng đã lưu'), 'xyz')

    expect(screen.getByText(/Không có từ nào khớp/)).toBeInTheDocument()
    expect(screen.queryByText('学生')).not.toBeInTheDocument()
  })

  it('marks an entry saved only after the existing add form has persisted it', async () => {
    let entries: typeof savedEntry[] = []
    fetchMock.mockImplementation(async (input, init) => {
      if (String(input).startsWith('/api/dictionary/search')) {
        return response({ data: [{ slug: 'student', word: '学生', reading: 'がくせい', meanings: ['student'] }] })
      }
      if (init?.method === 'POST') {
        entries = [savedEntry]
        return response(savedEntry, 201)
      }
      return response(entries)
    })
    render(<App />)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Từ khóa tra từ điển'), 'student')
    await user.click(screen.getByRole('button', { name: 'Tra', exact: true }))
    await user.click(await screen.findByRole('button', { name: 'Lưu vào từ vựng' }))
    expect(screen.getByLabelText('Từ (Kanji)')).toHaveValue('学生')
    expect(fetchMock.mock.calls.some(([, init]) => init?.method === 'POST')).toBe(false)
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    await screen.findByText('student')
    await user.click(screen.getByRole('button', { name: 'Tra từ' }))
    expect(screen.getByRole('button', { name: 'Đã lưu' })).toBeDisabled()
  })

  it('keeps form content and exposes an error when saving fails', async () => {
    fetchMock.mockImplementation(async (_, init) => init?.method === 'POST' ? response({}, 500) : response([]))
    render(<App />)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Từ vựng', exact: true }))
    await user.type(screen.getByLabelText('Từ (Kanji)'), '猫')
    await user.type(screen.getByLabelText('Nghĩa'), 'cat')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Không thể lưu từ vựng')
    expect(screen.getByLabelText('Từ (Kanji)')).toHaveValue('猫')
    expect(screen.getByLabelText('Nghĩa')).toHaveValue('cat')
  })

  it('supports keyboard answers, persistent feedback, explicit advance, score retry and restart', async () => {
    const questions = [
      { id: '1', word: '学生', reading: 'がくせい', options: ['cat', 'student'], correctMeaning: 'student' },
      { id: '2', word: '猫', reading: 'ねこ', options: ['cat', 'student'], correctMeaning: 'cat' },
    ]
    let scoreAttempts = 0
    fetchMock.mockImplementation(async (input) => {
      if (String(input) === '/api/quiz') return response({ questions })
      if (String(input) === '/api/quiz/score') {
        scoreAttempts += 1
        if (scoreAttempts === 1) return response({}, 500)
        return response({ score: 1, total: 2, results: [
          { id: '1', word: '学生', correctMeaning: 'student', selected: 'cat', correct: false },
          { id: '2', word: '猫', correctMeaning: 'cat', selected: 'cat', correct: true },
        ] })
      }
      return response([savedEntry])
    })
    render(<App />)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Quick Quiz', exact: true }))
    await screen.findByText('Câu 1 / 2')
    await user.keyboard('1')
    expect(screen.getByRole('button', { name: /cat.*Sai/ })).toHaveClass('option--wrong')
    expect(screen.getByRole('button', { name: /student.*Trả lời đúng/ })).toHaveClass('option--correct')
    expect(screen.getByRole('button', { name: 'Câu tiếp' })).toHaveFocus()
    await new Promise((resolve) => setTimeout(resolve, 1000))
    expect(screen.getByText('Câu 1 / 2')).toBeInTheDocument()
    await user.keyboard('{Enter}')
    expect(screen.getByText('Câu 2 / 2')).toBeInTheDocument()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('button', { name: 'cat' })).toHaveFocus()
    await user.keyboard('{Enter}')
    await user.click(screen.getByRole('button', { name: 'Câu tiếp' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Không thể chấm điểm quiz.')
    await user.click(screen.getByRole('button', { name: 'Câu tiếp' }))
    expect(await screen.findByText(/Bạn đạt/)).toHaveTextContent('Bạn đạt 1 / 2 điểm.')
    const scoreCalls = fetchMock.mock.calls.filter(([url]) => String(url) === '/api/quiz/score')
    expect(JSON.parse(String(scoreCalls[1][1]?.body))).toEqual({ answers: [
      { id: '1', answer: 'cat' }, { id: '2', answer: 'cat' },
    ] })
    await user.click(screen.getByRole('button', { name: 'Làm lại' }))
    expect(await screen.findByText('Câu 1 / 2')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'cat' })).toBeEnabled()
  })
})
