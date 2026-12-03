import { z } from 'zod'

export const vocabSchema = z.object({
  word: z.string().trim().min(1, 'Từ là bắt buộc'),
  reading: z.string().trim().optional(),
  meaning: z.string().trim().min(1, 'Nghĩa là bắt buộc'),
})

export function firstValidationMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? 'Dữ liệu không hợp lệ'
}
