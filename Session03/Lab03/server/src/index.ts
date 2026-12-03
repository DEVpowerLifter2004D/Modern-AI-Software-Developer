import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { vocabRouter } from './routes/vacab.js'

dotenv.config()

type JishoItem = {
  slug: string
  japanese?: Array<{
    word?: string
    reading?: string
  }>
  senses?: Array<{
    english_definitions?: string[]
  }>
}

type JishoResponse = {
  data: JishoItem[]
}

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api/vocab', vocabRouter)

app.get('/api/dictionary/search', async (req, res) => {
  const q = req.query.q
  if (typeof q !== 'string' || !q.trim()) {
    res.status(400).json({ error: 'Từ khóa là bắt buộc' })
    return
  }

  try {
    const url = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(q.trim())}`
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'NihongoQuick/1.0',
      },
    })

    if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
      res.status(502).json({ error: 'Không thể kết nối từ điển' })
      return
    }

    const json = (await response.json()) as JishoResponse
    res.json({ data: json.data || [] })
  } catch {
    res.status(502).json({ error: 'Không thể kết nối từ điển' })
  }
})

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

export default app
