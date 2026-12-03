import request from 'supertest'
import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'
import { disconnectDb, resetDb } from './helpers.js'

beforeEach(async () => {
  await resetDb()
})

afterAll(async () => {
  await disconnectDb()
})

describe('CORS', () => {
  it('allows the configured frontend origin', async () => {
    const res = await request(app).get('/api/vocab').set('Origin', 'http://localhost:5173')

    expect(res.status).toBe(200)
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173')
  })

  it('does not allow an unknown browser origin', async () => {
    const res = await request(app).get('/api/vocab').set('Origin', 'https://evil.example')

    expect(res.headers['access-control-allow-origin']).toBeUndefined()
  })
})

describe('input limits', () => {
  it('rejects a word longer than the limit', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .send({ word: 'a'.repeat(101), meaning: 'student' })

    expect(res.status).toBe(400)
    expect(res.body.error).toMatch(/100/)
  })

  it('rejects a meaning longer than the limit', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .send({ word: '学生', meaning: 'a'.repeat(501) })

    expect(res.status).toBe(400)
    expect(res.body.error).toMatch(/500/)
  })

  it('rejects an oversized request body with 413', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .send({ word: '学生', meaning: 'a'.repeat(200_000) })

    expect(res.status).toBe(413)
  })
})

describe('error responses', () => {
  it('returns JSON for malformed JSON without leaking a stack trace', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .set('Content-Type', 'application/json')
      .send('{"word":')

    expect(res.status).toBe(400)
    expect(res.body).toMatchObject({ error: expect.any(String) })
    expect(JSON.stringify(res.body)).not.toMatch(/SyntaxError|at .*\.ts/)
  })
})
