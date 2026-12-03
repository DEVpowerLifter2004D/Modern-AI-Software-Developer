import { z } from 'zod'

export const vocabSchema = z.object({
  word: z.string().trim().min(1, 'Từ là bắt buộc'),
  reading: z.string().trim().optional(),
  meaning: z.string().trim().min(1, 'Nghĩa là bắt buộc'),
})

export const quizAnswersSchema = z.object({
  answers: z
    .array(
      z.object({
        id: z.string().trim().min(1, 'Thiếu mã câu hỏi'),
        answer: z.string().trim().min(1, 'Thiếu câu trả lời'),
      }),
    )
    .min(1, 'Cần ít nhất một câu trả lời'),
})

export function firstValidationMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? 'Dữ liệu không hợp lệ'
}
