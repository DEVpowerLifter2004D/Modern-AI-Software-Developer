import { z } from 'zod'

export const vocabSchema = z.object({
  word: z.string().min(1, 'Từ là bắt buộc'),
  reading: z.string().optional(),
  meaning: z.string().min(1, 'Nghĩa là bắt buộc'),
})
