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

let fetchMock: ReturnType<typeof vi.fn>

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
})
