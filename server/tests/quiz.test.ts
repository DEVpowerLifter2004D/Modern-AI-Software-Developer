import request from 'supertest'
import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'
import { buildQuiz, scoreQuiz } from '../src/lib/quiz.js'
import { disconnectDb, resetDb } from './helpers.js'

beforeEach(async () => {
  await resetDb()
})

afterAll(async () => {
  await disconnectDb()
})

describe('buildQuiz', () => {
  it('returns no questions when fewer than two words are saved', () => {
    expect(buildQuiz([{ id: '1', word: '学生', reading: null, meaning: 'student' }])).toEqual([])
  })

  it('returns no questions when every word has the same meaning', () => {
    const sources = [
      { id: '1', word: '学生', reading: null, meaning: 'student' },
      { id: '2', word: '生徒', reading: null, meaning: 'student' },
    ]
    expect(buildQuiz(sources)).toEqual([])
  })

  it('offers only saved meanings as options, with no duplicates', () => {
    const sources = [
      { id: '1', word: '学生', reading: 'がくせい', meaning: 'student' },
      { id: '2', word: '先生', reading: 'せんせい', meaning: 'teacher' },
      { id: '3', word: '水', reading: 'みず', meaning: 'water' },
    ]

    const questions = buildQuiz(sources)
    const savedMeanings = new Set(sources.map((source) => source.meaning))

    expect(questions).toHaveLength(3)
    for (const question of questions) {
      expect(question.options).toContain(question.correctMeaning)
      expect(new Set(question.options).size).toBe(question.options.length)
      expect(question.options.length).toBeGreaterThanOrEqual(2)
      for (const option of question.options) {
        expect(savedMeanings.has(option)).toBe(true)
      }
    }
  })
})

describe('scoreQuiz', () => {
  const sources = [
    { id: '1', word: '学生', reading: 'がくせい', meaning: 'student' },
    { id: '2', word: '先生', reading: 'せんせい', meaning: 'teacher' },
  ]

  it('counts a duplicated answer id only once', () => {
    const result = scoreQuiz(sources, [
      { id: '1', answer: 'student' },
      { id: '1', answer: 'student' },
    ])

    expect(result.score).toBe(1)
    expect(result.total).toBe(1)
  })

  it('counts only correct answers', () => {
    const result = scoreQuiz(sources, [
      { id: '1', answer: 'student' },
      { id: '2', answer: 'student' },
    ])

    expect(result.score).toBe(1)
    expect(result.total).toBe(2)
    expect(result.results.find((row) => row.id === '2')).toMatchObject({
      correct: false,
      correctMeaning: 'teacher',
    })
  })
})

describe('GET /api/quiz', () => {
  it('returns 409 when fewer than two words are saved', async () => {
    await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })

    const res = await request(app).get('/api/quiz')

    expect(res.status).toBe(409)
    expect(res.body).toEqual({ error: expect.any(String) })
  })

  it('returns questions built from saved words', async () => {
    await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })
    await request(app).post('/api/vocab').send({ word: '先生', meaning: 'teacher' })

    const res = await request(app).get('/api/quiz')

    expect(res.status).toBe(200)
    expect(res.body.questions).toHaveLength(2)
    for (const question of res.body.questions) {
      expect(question).toMatchObject({ id: expect.any(String), word: expect.any(String) })
      expect(question.options).toContain(question.correctMeaning)
    }
  })
})

describe('POST /api/quiz/score', () => {
  it('returns the score and the correct answer for a wrong choice', async () => {
    const first = await request(app).post('/api/vocab').send({ word: '学生', meaning: 'student' })
    const second = await request(app).post('/api/vocab').send({ word: '先生', meaning: 'teacher' })

    const res = await request(app)
      .post('/api/quiz/score')
      .send({
        answers: [
          { id: first.body.id, answer: 'student' },
          { id: second.body.id, answer: 'student' },
        ],
      })

    expect(res.status).toBe(200)
    expect(res.body).toMatchObject({ score: 1, total: 2 })
    expect(res.body.results[1]).toMatchObject({ correct: false, correctMeaning: 'teacher' })
  })

  it('returns 400 for an invalid payload', async () => {
    const res = await request(app).post('/api/quiz/score').send({ answers: 'nope' })

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: expect.any(String) })
  })
})
