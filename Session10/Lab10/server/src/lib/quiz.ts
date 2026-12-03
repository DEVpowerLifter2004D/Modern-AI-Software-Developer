export type QuizSource = {
  id: string
  word: string
  reading: string | null
  meaning: string
}

export type QuizQuestion = {
  id: string
  word: string
  reading: string | null
  options: string[]
  correctMeaning: string
}

export type QuizAnswer = { id: string; answer: string }

export type QuizResultRow = {
  id: string
  word: string
  correctMeaning: string
  selected: string
  correct: boolean
}

export type QuizScore = {
  score: number
  total: number
  results: QuizResultRow[]
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Builds multiple-choice questions from saved words only.
 * Returns an empty list when there are fewer than two saved words or fewer
 * than two distinct meanings — the app must not invent unanswerable questions.
 */
export function buildQuiz(sources: QuizSource[], limit = 5): QuizQuestion[] {
  const playable = sources.filter((item) => item.word.trim().length > 0 && item.meaning.trim().length > 0)
  const meanings = Array.from(new Set(playable.map((item) => item.meaning)))

  if (playable.length < 2 || meanings.length < 2) return []

  return playable.slice(0, limit).map((source) => {
    const distractors = shuffle(meanings.filter((meaning) => meaning !== source.meaning)).slice(0, 3)
    return {
      id: source.id,
      word: source.word,
      reading: source.reading,
      options: shuffle([source.meaning, ...distractors]),
      correctMeaning: source.meaning,
    }
  })
}

export function scoreQuiz(sources: QuizSource[], answers: QuizAnswer[]): QuizScore {
  const byId = new Map(sources.map((source) => [source.id, source]))

  // A duplicated id must not earn points twice or push the total above the
  // number of questions that were asked. Keep the first answer per question.
  const seen = new Set<string>()
  const uniqueAnswers = answers.filter((answer) => {
    if (seen.has(answer.id)) return false
    seen.add(answer.id)
    return true
  })

  const results = uniqueAnswers.flatMap((answer) => {
    const source = byId.get(answer.id)
    if (!source) return []
    return [
      {
        id: source.id,
        word: source.word,
        correctMeaning: source.meaning,
        selected: answer.answer,
        correct: answer.answer === source.meaning,
      },
    ]
  })

  return {
    score: results.filter((row) => row.correct).length,
    total: results.length,
    results,
  }
}
