export type DictionaryResult = {
  slug: string
  word: string
  reading: string | null
  meanings: string[]
}

type JishoJapanese = { word?: string; reading?: string }
type JishoSense = { english_definitions?: string[] }
type JishoWord = { slug?: string; japanese?: JishoJapanese[]; senses?: JishoSense[] }

const JISHO_ENDPOINT = 'https://jisho.org/api/v1/search/words'

// An upstream that never answers must not hold a request open forever.
const JISHO_TIMEOUT_MS = 5000

/**
 * Jisho returns `japanese` entries where a word can be missing (kana-only
 * results only carry a reading). Always fall back to the reading, then the slug.
 */
export function mapJishoResponse(payload: { data?: JishoWord[] } | null | undefined): DictionaryResult[] {
  const items = Array.isArray(payload?.data) ? payload.data : []

  return items.flatMap((item) => {
    const japanese = Array.isArray(item.japanese) ? item.japanese[0] : undefined
    const word = japanese?.word?.trim() || japanese?.reading?.trim() || item.slug?.trim() || ''
    if (!word) return []

    const meanings = (item.senses ?? [])
      .flatMap((sense) => sense.english_definitions ?? [])
      .map((definition) => definition.trim())
      .filter((definition) => definition.length > 0)

    return [
      {
        slug: item.slug?.trim() || word,
        word,
        reading: japanese?.reading?.trim() || null,
        meanings,
      },
    ]
  })
}

export async function fetchJisho(keyword: string): Promise<DictionaryResult[]> {
  const response = await fetch(`${JISHO_ENDPOINT}?keyword=${encodeURIComponent(keyword)}`, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'NihongoQuick/1.0',
    },
    signal: AbortSignal.timeout(JISHO_TIMEOUT_MS),
  })

  const contentType = response.headers.get('content-type') ?? ''
  if (!response.ok || !contentType.includes('application/json')) {
    throw new Error('Jisho returned a non-JSON or error response')
  }

  const payload = (await response.json()) as { data?: JishoWord[] }
  return mapJishoResponse(payload)
}
