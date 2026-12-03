import { Router } from 'express'
import prisma from '../lib/prisma.js'
import { buildQuiz, scoreQuiz } from '../lib/quiz.js'
import { firstValidationMessage, quizAnswersSchema } from '../lib/validation.js'

export const quizRouter = Router()

quizRouter.get('/', async (_req, res) => {
  const items = await prisma.vocabulary.findMany({ orderBy: { createdAt: 'desc' } })
  const questions = buildQuiz(items)

  if (questions.length === 0) {
    res.status(409).json({ error: 'Cần ít nhất 2 từ vựng có nghĩa khác nhau để làm quiz.' })
    return
  }

  res.json({ questions })
})

quizRouter.post('/score', async (req, res) => {
  const parsed = quizAnswersSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: firstValidationMessage(parsed.error) })
    return
  }

  const ids = parsed.data.answers.map((answer) => answer.id)
  const items = await prisma.vocabulary.findMany({ where: { id: { in: ids } } })

  res.json(scoreQuiz(items, parsed.data.answers))
})
