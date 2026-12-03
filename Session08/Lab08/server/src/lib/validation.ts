import { z } from 'zod'

// Bounded inputs: unbounded strings let one request bloat the database or the
// response of every list call.
export const WORD_MAX_LENGTH = 100
export const READING_MAX_LENGTH = 100
export const MEANING_MAX_LENGTH = 500

export const vocabSchema = z.object({
  word: z
    .string()
    .trim()
    .min(1, 'Từ là bắt buộc')
    .max(WORD_MAX_LENGTH, `Từ tối đa ${WORD_MAX_LENGTH} ký tự`),
  reading: z
    .string()
    .trim()
    .max(READING_MAX_LENGTH, `Cách đọc tối đa ${READING_MAX_LENGTH} ký tự`)
    .optional(),
  meaning: z
    .string()
    .trim()
    .min(1, 'Nghĩa là bắt buộc')
    .max(MEANING_MAX_LENGTH, `Nghĩa tối đa ${MEANING_MAX_LENGTH} ký tự`),
})

export const quizAnswersSchema = z.object({
  answers: z
    .array(
      z.object({
        id: z.string().trim().min(1, 'Thiếu mã câu hỏi').max(100, 'Mã câu hỏi quá dài'),
        answer: z
          .string()
          .trim()
          .min(1, 'Thiếu câu trả lời')
          .max(MEANING_MAX_LENGTH, `Câu trả lời tối đa ${MEANING_MAX_LENGTH} ký tự`),
      }),
    )
    .min(1, 'Cần ít nhất một câu trả lời')
    .max(20, 'Tối đa 20 câu trả lời'),
})

export function firstValidationMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? 'Dữ liệu không hợp lệ'
}
