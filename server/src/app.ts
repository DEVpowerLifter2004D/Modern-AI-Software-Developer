import express from 'express'
import cors from 'cors'
import { vocabRouter } from './routes/vacab.js'
import { dictionaryRouter } from './routes/dictionary.js'
import { quizRouter } from './routes/quiz.js'

export const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/vocab', vocabRouter)
app.use('/api/dictionary', dictionaryRouter)
app.use('/api/quiz', quizRouter)

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

export default app
