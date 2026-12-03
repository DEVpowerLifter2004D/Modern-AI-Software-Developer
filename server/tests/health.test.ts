import request from 'supertest'
import { afterAll, describe, expect, it, vi } from 'vitest'
import { app } from '../src/app.js'
import prisma from '../src/lib/prisma.js'
import { disconnectDb } from './helpers.js'

afterAll(async () => {
  await disconnectDb()
})

describe('GET /health', () => {
  it('reports ok when the database answers', async () => {
    const res = await request(app).get('/health')

    expect(res.status).toBe(200)
    expect(res.body).toEqual({ status: 'ok', db: 'ok' })
  })

  it('returns 503 when the database is unavailable', async () => {
    const spy = vi.spyOn(prisma, '$queryRaw').mockRejectedValueOnce(new Error('database down'))

    const res = await request(app).get('/health')

    expect(res.status).toBe(503)
    expect(res.body).toEqual({ status: 'error', db: 'unavailable' })
    spy.mockRestore()
  })

  it('sets a request id header and returns it with errors', async () => {
    const res = await request(app)
      .post('/api/vocab')
      .set('Content-Type', 'application/json')
      .send('{broken')

    expect(res.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/)
    expect(res.body.requestId).toBe(res.headers['x-request-id'])
  })
})
