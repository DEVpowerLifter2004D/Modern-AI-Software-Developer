import { Router } from 'express'
import prisma from '../lib/prisma.js'
import { firstValidationMessage, vocabSchema } from '../lib/validation.js'

export const vocabRouter = Router()

vocabRouter.get('/', async (_req, res) => {
  const items = await prisma.vocabulary.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(items)
})

vocabRouter.get('/:id', async (req, res) => {
  const item = await prisma.vocabulary.findUnique({ where: { id: req.params.id } })
  if (!item) {
    res.status(404).json({ error: 'Không tìm thấy từ' })
    return
  }
  res.json(item)
})

vocabRouter.post('/', async (req, res) => {
  const parsed = vocabSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: firstValidationMessage(parsed.error) })
    return
  }
  const item = await prisma.vocabulary.create({ data: parsed.data })
  res.status(201).json(item)
})

vocabRouter.put('/:id', async (req, res) => {
  const parsed = vocabSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: firstValidationMessage(parsed.error) })
    return
  }
  try {
    const item = await prisma.vocabulary.update({
      where: { id: req.params.id },
      data: parsed.data,
    })
    res.json(item)
  } catch {
    res.status(404).json({ error: 'Không tìm thấy từ' })
  }
})

vocabRouter.delete('/:id', async (req, res) => {
  try {
    await prisma.vocabulary.delete({ where: { id: req.params.id } })
    res.status(204).end()
  } catch {
    res.status(404).json({ error: 'Không tìm thấy từ' })
  }
})
