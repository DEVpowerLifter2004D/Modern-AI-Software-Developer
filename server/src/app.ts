import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import { vocabRouter } from './routes/vacab.js'
import { dictionaryRouter } from './routes/dictionary.js'
import { quizRouter } from './routes/quiz.js'

const allowedOrigins = (process.env.CLIENT_URL ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter((origin) => origin.length > 0)

export const app = express()

app.use(
  cors({
    origin(origin, callback) {
      // Same-origin and non-browser requests send no Origin header.
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }
      callback(null, false)
    },
  }),
)

app.use(express.json({ limit: '16kb' }))

app.use('/api/vocab', vocabRouter)
app.use('/api/dictionary', dictionaryRouter)
app.use('/api/quiz', quizRouter)

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Return a JSON error for malformed or oversized bodies instead of Express'
// default handler, which can include the error stack outside production.
app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (error as { status?: number })?.status ?? 500
  const message = status === 413 ? 'Dữ liệu gửi lên quá lớn' : status < 500 ? 'Yêu cầu không hợp lệ' : 'Internal error'
  res.status(status).json({ error: message })
})

export default app
