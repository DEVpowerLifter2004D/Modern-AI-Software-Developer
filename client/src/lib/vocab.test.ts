import { describe, expect, it } from 'vitest'
import { toVocabDraft, type DictionaryResult } from './vocab'

const result: DictionaryResult = {
  slug: '学生',
  word: '学生',
  reading: 'がくせい',
  meanings: ['student', 'pupil'],
}

describe('toVocabDraft', () => {
  it('builds a draft from a result that has a word and a meaning', () => {
    expect(toVocabDraft(result)).toEqual({
      ok: true,
      draft: { word: '学生', reading: 'がくせい', meaning: 'student' },
    })
  })

  it('uses the first meaning only', () => {
    const outcome = toVocabDraft({ ...result, meanings: ['student', 'pupil'] })
    expect(outcome.ok && outcome.draft.meaning).toBe('student')
  })

  it('explains the missing value when the result has no English definition', () => {
    const outcome = toVocabDraft({ ...result, meanings: [] })

    expect(outcome.ok).toBe(false)
    if (!outcome.ok) {
      expect(outcome.error).toMatch(/nghĩa/i)
    }
  })

  it('explains the missing value when the result has no word or reading', () => {
    const outcome = toVocabDraft({ ...result, word: '', reading: null })

    expect(outcome.ok).toBe(false)
    if (!outcome.ok) {
      expect(outcome.error).toMatch(/từ/i)
    }
  })

  it('ignores blank meanings', () => {
    const outcome = toVocabDraft({ ...result, meanings: ['   '] })

    expect(outcome.ok).toBe(false)
  })
})
