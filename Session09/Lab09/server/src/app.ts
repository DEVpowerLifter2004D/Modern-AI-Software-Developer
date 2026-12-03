import { randomUUID } from 'node:crypto'
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import prisma from './lib/prisma.js'
import { logError, logRequest } from './lib/logger.js'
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

app.use((req, res, next) => {
  const requestId = randomUUID()
  res.locals.requestId = requestId
  res.setHeader('X-Request-Id', requestId)
  const startedAt = Date.now()
  // Capture the path now: Express rewrites req.url while routing, so reading
  // req.path inside the finish callback logs "/" for mounted routes.
  const requestPath = req.originalUrl.split('?')[0] ?? req.path

  res.on('finish', () => {
    logRequest({
      method: req.method,
      path: requestPath,
      status: res.statusCode,
      durationMs: Date.now() - startedAt,
      requestId,
    })
  })

  next()
})

app.use(express.json({ limit: '16kb' }))

app.use('/api/vocab', vocabRouter)
app.use('/api/dictionary', dictionaryRouter)
app.use('/api/quiz', quizRouter)

app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'ok', db: 'ok' })
  } catch {
    res.status(503).json({ status: 'error', db: 'unavailable' })
  }
})

// Return a JSON error for malformed or oversized bodies instead of Express'
// default handler, which can include the error stack outside production.
app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (error as { status?: number })?.status ?? 500
  const requestId = (res.locals.requestId as string | undefined) ?? 'unknown'

  if (status >= 500) {
    logError({
      requestId,
      message: (error as Error)?.message ?? 'Unknown error',
      stack: (error as Error)?.stack,
    })
  }

  const message =
    status === 413 ? 'Dữ liệu gửi lên quá lớn' : status < 500 ? 'Yêu cầu không hợp lệ' : 'Internal error'
  res.status(status).json({ error: message, requestId })
})

export default app
