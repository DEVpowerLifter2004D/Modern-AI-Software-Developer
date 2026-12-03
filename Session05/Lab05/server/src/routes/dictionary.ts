import { Router } from 'express'
import { fetchJisho } from '../lib/dictionary.js'

export const dictionaryRouter = Router()

dictionaryRouter.get('/search', async (req, res) => {
  const q = req.query.q

  if (typeof q !== 'string' || !q.trim()) {
    res.status(400).json({ error: 'Từ khóa là bắt buộc' })
    return
  }

  try {
    const data = await fetchJisho(q.trim())
    res.json({ data })
  } catch {
    res.status(502).json({ error: 'Không thể kết nối từ điển' })
  }
})
