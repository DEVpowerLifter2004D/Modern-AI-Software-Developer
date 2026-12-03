import request from 'supertest'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { app } from '../src/app.js'

function jsonResponse(payload: unknown): Response {
  return {
    ok: true,
    status: 200,
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => payload,
  } as unknown as Response
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('GET /api/dictionary/search', () => {
  it('rejects an empty query with 400', async () => {
    const res = await request(app).get('/api/dictionary/search')

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: expect.any(String) })
  })

  it('rejects a whitespace-only query with 400', async () => {
    const res = await request(app).get('/api/dictionary/search?q=%20%20')

    expect(res.status).toBe(400)
  })

  it('rejects a non-string query with 400', async () => {
    const res = await request(app).get('/api/dictionary/search?q=a&q=b')

    expect(res.status).toBe(400)
  })

  it('maps Jisho results to word, reading and meanings', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        data: [
          {
            slug: '学生',
            japanese: [{ word: '学生', reading: 'がくせい' }],
            senses: [{ english_definitions: ['student', 'pupil'] }],
          },
          {
            slug: 'がく',
            japanese: [{ reading: 'がく' }],
            senses: [{ english_definitions: ['learning'] }],
          },
        ],
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const res = await request(app).get('/api/dictionary/search?q=student')

    expect(res.status).toBe(200)
    expect(res.body.data).toEqual([
      { slug: '学生', word: '学生', reading: 'がくせい', meanings: ['student', 'pupil'] },
      { slug: 'がく', word: 'がく', reading: 'がく', meanings: ['learning'] },
    ])
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('sends the required upstream headers', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ data: [] }))
    vi.stubGlobal('fetch', fetchMock)

    await request(app).get('/api/dictionary/search?q=%E5%AD%A6%E7%94%9F')

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('https://jisho.org/api/v1/search/words?keyword=%E5%AD%A6%E7%94%9F')
    expect(init.headers).toMatchObject({
      Accept: 'application/json',
      'User-Agent': 'NihongoQuick/1.0',
    })
    expect(init.signal).toBeInstanceOf(AbortSignal)
  })

  it('returns 502 when upstream responds with an error status', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
      }),
    )

    const res = await request(app).get('/api/dictionary/search?q=student')

    expect(res.status).toBe(502)
    expect(res.body).toEqual({ error: expect.any(String) })
  })

  it('returns 502 when upstream returns HTML instead of JSON', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        json: async () => {
          throw new Error('not json')
        },
      }),
    )

    const res = await request(app).get('/api/dictionary/search?q=student')

    expect(res.status).toBe(502)
  })

  it('returns 502 when the upstream request throws', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')))

    const res = await request(app).get('/api/dictionary/search?q=student')

    expect(res.status).toBe(502)
  })
})
