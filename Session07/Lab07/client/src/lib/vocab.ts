export type DictionaryResult = {
  slug: string
  word: string
  reading: string | null
  meanings: string[]
}

export type VocabDraft = {
  word: string
  reading?: string
  meaning: string
}

export type DraftOutcome = { ok: true; draft: VocabDraft } | { ok: false; error: string }

/**
 * US-03: a dictionary result may have no English definition (or no word).
 * In that case the app must not submit an invalid entry and must say which
 * required value is missing.
 */
export function toVocabDraft(result: DictionaryResult): DraftOutcome {
  const word = result.word?.trim() || result.reading?.trim() || ''
  if (!word) {
    return { ok: false, error: 'Không thể lưu: kết quả này thiếu từ tiếng Nhật.' }
  }

  const meaning = (result.meanings ?? []).map((item) => item.trim()).find((item) => item.length > 0)
  if (!meaning) {
    return { ok: false, error: 'Không thể lưu: kết quả này thiếu nghĩa tiếng Anh.' }
  }

  const draft: VocabDraft = { word, meaning }
  const reading = result.reading?.trim()
  if (reading) draft.reading = reading

  return { ok: true, draft }
}
