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

describe('POST /api/vocab', () => {
  it('creates a vocabulary entry and returns it with an id', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .send({ word: '学生', reading: 'がくせい', meaning: 'student' })

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject({ word: '学生', reading: 'がくせい', meaning: 'student' })
    expect(typeof res.body.id).toBe('string')
    expect(res.body.id.length).toBeGreaterThan(0)
  })

  it('stores the entry so it can be read back', async () => {
    const created = await request(app)
      .post('/api/vocab')
      .send({ word: '先生', meaning: 'teacher' })

    const res = await request(app).get(`/api/vocab/${created.body.id}`)
    expect(res.status).toBe(200)
    expect(res.body.word).toBe('先生')
  })

  it('trims whitespace around submitted values', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .send({ word: '  水  ', reading: ' みず ', meaning: '  water  ' })

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject({ word: '水', reading: 'みず', meaning: 'water' })
  })

  it('rejects an empty required field with a JSON 400', async () => {
    const res = await request(app).post('/api/vocab').send({ word: '', meaning: 'student' })

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: expect.any(String) })
  })

  it('rejects a whitespace-only word', async () => {
    const res = await request(app).post('/api/vocab').send({ word: '   ', meaning: 'student' })

    expect(res.status).toBe(400)
    expect(res.body.error).toMatch(/từ/i)
  })

  it('rejects a missing meaning', async () => {
    const res = await request(app).post('/api/vocab').send({ word: '学生' })

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: expect.any(String) })
  })
})

describe('GET /api/vocab', () => {
  it('returns saved entries', async () => {
    await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })
    await request(app).post('/api/vocab').send({ word: '先生', meaning: 'teacher' })

    const res = await request(app).get('/api/vocab')

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(2)
    expect(res.body.map((item: { word: string }) => item.word).sort()).toEqual(['先生', '学生'])
  })

  it('returns 404 for an unknown id', async () => {
    const res = await request(app).get('/api/vocab/does-not-exist')

    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: expect.any(String) })
  })
})

describe('PUT /api/vocab/:id', () => {
  it('updates an existing entry', async () => {
    const created = await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })

    const res = await request(app)
      .put(`/api/vocab/${created.body.id}`)
      .send({ word: '学生', reading: 'がくせい', meaning: 'pupil' })

    expect(res.status).toBe(200)
    expect(res.body).toMatchObject({ id: created.body.id, meaning: 'pupil', reading: 'がくせい' })
  })

  it('returns 404 when updating an unknown id', async () => {
    const res = await request(app).put('/api/vocab/does-not-exist').send({ word: '学生', meaning: 'student' })

    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: expect.any(String) })
  })

  it('rejects an invalid body with a JSON 400 and keeps the stored entry', async () => {
    const created = await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })

    const res = await request(app).put(`/api/vocab/${created.body.id}`).send({ word: '', meaning: '' })

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: expect.any(String) })

    const unchanged = await request(app).get(`/api/vocab/${created.body.id}`)
    expect(unchanged.body).toMatchObject({ word: '学生', meaning: 'student' })
  })
})

describe('DELETE /api/vocab/:id', () => {
  it('deletes an entry and returns 204', async () => {
    const created = await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })

    const res = await request(app).delete(`/api/vocab/${created.body.id}`)
    expect(res.status).toBe(204)

    const list = await request(app).get('/api/vocab')
    expect(list.body).toHaveLength(0)
  })

  it('returns 404 when deleting an unknown id', async () => {
    const res = await request(app).delete('/api/vocab/does-not-exist')

    expect(res.status).toBe(404)
  })
})
