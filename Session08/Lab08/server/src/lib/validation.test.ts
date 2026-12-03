import { describe, expect, it } from 'vitest'
import { vocabSchema } from './validation.js'

describe('vocabSchema', () => {
  it('accepts a vocabulary entry with an optional reading', () => {
    expect(vocabSchema.safeParse({ word: '学生', reading: 'がくせい', meaning: 'student' }).success).toBe(true)
    expect(vocabSchema.safeParse({ word: '学生', meaning: 'student' }).success).toBe(true)
  })

  it('rejects entries with an empty required field', () => {
    expect(vocabSchema.safeParse({ word: '', meaning: 'student' }).success).toBe(false)
    expect(vocabSchema.safeParse({ word: '学生', meaning: '' }).success).toBe(false)
  })
})
