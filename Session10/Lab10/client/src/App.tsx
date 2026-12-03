import { useEffect, useState } from 'react'
import { apiUrl } from './lib/api'
import { toVocabDraft, type DictionaryResult } from './lib/vocab'

type Vocab = {
  id: string
  word: string
  reading?: string | null
  meaning: string
  createdAt: string
}

type View = 'dict' | 'vocab' | 'quiz'

type QuizQuestion = {
  id: string
  word: string
  reading: string | null
  options: string[]
  correctMeaning: string
}

type QuizAnswer = { id: string; answer: string }

type QuizResultRow = {
  id: string
  word: string
  correctMeaning: string
  selected: string
  correct: boolean
}

type QuizScore = { score: number; total: number; results: QuizResultRow[] }

const API_BASE = '/api/vocab'

function App() {
  const [view, setView] = useState<View>('dict')

  // Dictionary (Jisho, through our backend)
  const [dictQuery, setDictQuery] = useState('')
  const [dictResults, setDictResults] = useState<DictionaryResult[]>([])
  const [dictLoading, setDictLoading] = useState(false)
  const [dictError, setDictError] = useState('')
  const [searched, setSearched] = useState(false)

  // Vocab CRUD
  const [vocabs, setVocabs] = useState<Vocab[]>([])
  const [vocabQuery, setVocabQuery] = useState('')
  const [vocabWord, setVocabWord] = useState('')
  const [vocabReading, setVocabReading] = useState('')
  const [vocabMeaning, setVocabMeaning] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saveError, setSaveError] = useState('')

  // Quiz (questions come from saved vocabulary through the API)
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([])
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([])
  const [quizResult, setQuizResult] = useState<QuizScore | null>(null)
  const [quizError, setQuizError] = useState('')
  const [quizLoading, setQuizLoading] = useState(false)

  useEffect(() => {
    fetchVocabs()
  }, [])

  async function fetchVocabs() {
    const res = await fetch(apiUrl(API_BASE))
    const data = (await res.json()) as Vocab[]
    setVocabs(data)
  }

  async function searchDict() {
    const keyword = dictQuery.trim()
    if (!keyword) {
      setDictResults([])
      setDictError('')
      return
    }

    setDictLoading(true)
    setDictError('')
    setSaveError('')
    setSearched(true)
    try {
      const res = await fetch(apiUrl(`/api/dictionary/search?q=${encodeURIComponent(keyword)}`))
      if (!res.ok) {
        setDictResults([])
        setDictError('Không thể kết nối từ điển. Vui lòng thử lại.')
        return
      }
      const json = (await res.json()) as { data?: DictionaryResult[] }
      setDictResults(json.data ?? [])
    } catch {
      setDictResults([])
      setDictError('Không thể kết nối từ điển. Vui lòng thử lại.')
    } finally {
      setDictLoading(false)
    }
  }

  function startSavingResult(result: DictionaryResult) {
    const outcome = toVocabDraft(result)
    if (!outcome.ok) {
      setSaveError(outcome.error)
      return
    }

    setSaveError('')
    setEditingId(null)
    setVocabWord(outcome.draft.word)
    setVocabReading(outcome.draft.reading ?? '')
    setVocabMeaning(outcome.draft.meaning)
    setView('vocab')
  }

  async function saveVocab() {
    if (!vocabWord.trim() || !vocabMeaning.trim()) {
      setSaveError('Từ và nghĩa là bắt buộc.')
      return
    }

    const body: { word: string; meaning: string; reading?: string } = {
      word: vocabWord.trim(),
      meaning: vocabMeaning.trim(),
    }
    if (vocabReading.trim()) body.reading = vocabReading.trim()

    if (editingId) {
      await fetch(apiUrl(`${API_BASE}/${editingId}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      setEditingId(null)
    } else {
      await fetch(apiUrl(API_BASE), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
    }

    setSaveError('')
    setVocabWord('')
    setVocabReading('')
    setVocabMeaning('')
    await fetchVocabs()
  }

  function editVocab(v: Vocab) {
    setEditingId(v.id)
    setVocabWord(v.word)
    setVocabReading(v.reading ?? '')
    setVocabMeaning(v.meaning)
    setSaveError('')
  }

  async function deleteVocab(id: string) {
    if (!confirm('Xóa từ này?')) return
    await fetch(apiUrl(`${API_BASE}/${id}`), { method: 'DELETE' })
    await fetchVocabs()
  }

  const normalizedQuery = vocabQuery.trim().toLowerCase()
  const filteredVocabs = normalizedQuery
    ? vocabs.filter((v) =>
        [v.word, v.reading ?? '', v.meaning].some((field) =>
          field.toLowerCase().includes(normalizedQuery),
        ),
      )
    : vocabs

  // Quiz
  useEffect(() => {
    if (view === 'quiz') {
      void startQuiz()
    }
  }, [view])

  async function startQuiz() {
    setQuizLoading(true)
    setQuizError('')
    setQuizResult(null)
    setQuizAnswers([])
    setQuizIndex(0)
    setQuizSelected(null)
    setQuizQuestions([])

    try {
      const res = await fetch(apiUrl('/api/quiz'))
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        setQuizError(data.error ?? 'Không thể tải quiz.')
        return
      }
      const data = (await res.json()) as { questions: QuizQuestion[] }
      setQuizQuestions(data.questions)
    } catch {
      setQuizError('Không thể tải quiz.')
    } finally {
      setQuizLoading(false)
    }
  }

  async function finishQuiz(answers: QuizAnswer[]) {
    try {
      const res = await fetch(apiUrl('/api/quiz/score'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })
      if (!res.ok) {
        setQuizError('Không thể chấm điểm quiz.')
        return
      }
      setQuizResult((await res.json()) as QuizScore)
    } catch {
      setQuizError('Không thể chấm điểm quiz.')
    }
  }

  function selectAnswer(question: QuizQuestion, answer: string) {
    if (quizSelected !== null) return

    setQuizSelected(answer)
    const answers = [...quizAnswers, { id: question.id, answer }]
    setQuizAnswers(answers)

    window.setTimeout(() => {
      const nextIndex = quizIndex + 1
      if (nextIndex >= quizQuestions.length) {
        void finishQuiz(answers)
      } else {
        setQuizIndex(nextIndex)
        setQuizSelected(null)
      }
    }, 900)
  }

  const currentQuestion = quizQuestions[quizIndex]

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Bỏ qua điều hướng
      </a>

      <header className="app__header">
        <h1 className="brand">
          Nihongo <span className="brand__accent">Quick</span>
        </h1>
        <nav className="nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={view === 'dict' ? 'nav__item nav__item--active' : 'nav__item'}
            aria-current={view === 'dict' ? 'page' : undefined}
            onClick={() => setView('dict')}
          >
            Tra từ
          </button>
          <button
            type="button"
            className={view === 'vocab' ? 'nav__item nav__item--active' : 'nav__item'}
            aria-current={view === 'vocab' ? 'page' : undefined}
            onClick={() => setView('vocab')}
          >
            Từ vựng
          </button>
          <button
            type="button"
            className={view === 'quiz' ? 'nav__item nav__item--active' : 'nav__item'}
            aria-current={view === 'quiz' ? 'page' : undefined}
            onClick={() => setView('quiz')}
          >
            Quick Quiz
          </button>
        </nav>
      </header>

      <main className="main" id="main">
        {view === 'dict' && (
          <section className="panel">
            <h2 className="panel__title">Tra từ điển (Jisho)</h2>

            <form
              className="form-row"
              onSubmit={(e) => {
                e.preventDefault()
                searchDict()
              }}
            >
              <label className="field" htmlFor="dict-query">
                Từ khóa tra từ điển
                <input
                  id="dict-query"
                  className="input"
                  value={dictQuery}
                  onChange={(e) => setDictQuery(e.target.value)}
                  placeholder="Nhập từ tiếng Nhật hoặc tiếng Anh"
                />
              </label>
              <button type="submit" className="button" disabled={dictLoading}>
                {dictLoading ? 'Đang tra...' : 'Tra'}
              </button>
            </form>

            {dictError && (
              <p role="alert" className="alert">
                {dictError}
              </p>
            )}

            {saveError && (
              <p role="alert" className="alert">
                {saveError}
              </p>
            )}

            {dictLoading ? (
              <p className="search-status">Đang tra cứu...</p>
            ) : dictResults.length > 0 ? (
              <ul className="result-list">
                {dictResults.slice(0, 8).map((item) => (
                  <li key={item.slug} className="result-card">
                    <div>
                      <strong className="word">{item.word}</strong>
                      {item.reading ? <span className="reading"> ({item.reading})</span> : null}
                      <p className="meaning">{item.meanings[0] ?? ''}</p>
                    </div>
                    <button type="button" className="button" onClick={() => startSavingResult(item)}>
                      Lưu vào từ vựng
                    </button>
                  </li>
                ))}
              </ul>
            ) : searched ? (
              <p className="search-status">Không tìm thấy từ.</p>
            ) : (
              <p className="search-status">Nhập từ để tra cứu.</p>
            )}
          </section>
        )}

        {view === 'vocab' && (
          <section className="panel">
            <h2 className="panel__title">Quản lý từ vựng</h2>

            {saveError && (
              <p role="alert" className="alert">
                {saveError}
              </p>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                saveVocab()
              }}
              className="form-row"
            >
              <label className="field" htmlFor="vocab-word">
                Từ (Kanji)
                <input
                  id="vocab-word"
                  className="input"
                  value={vocabWord}
                  onChange={(e) => setVocabWord(e.target.value)}
                  placeholder="学生"
                />
              </label>
              <label className="field" htmlFor="vocab-reading">
                Phát âm (kana)
                <input
                  id="vocab-reading"
                  className="input"
                  value={vocabReading}
                  onChange={(e) => setVocabReading(e.target.value)}
                  placeholder="がくせい"
                />
              </label>
              <label className="field" htmlFor="vocab-meaning">
                Nghĩa
                <input
                  id="vocab-meaning"
                  className="input"
                  value={vocabMeaning}
                  onChange={(e) => setVocabMeaning(e.target.value)}
                  placeholder="student"
                />
              </label>
              <button type="submit" className="button">
                {editingId ? 'Cập nhật' : 'Thêm'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => {
                    setEditingId(null)
                    setVocabWord('')
                    setVocabReading('')
                    setVocabMeaning('')
                  }}
                >
                  Hủy
                </button>
              )}
            </form>

            <label className="field" htmlFor="vocab-search">
              Tìm trong từ vựng đã lưu
              <input
                id="vocab-search"
                className="input"
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder="Từ, cách đọc hoặc nghĩa"
              />
            </label>

            <ul className="vocab-grid">
              {filteredVocabs.map((v) => (
                <li key={v.id} className="vocab-card">
                  <div>
                    <strong className="word">{v.word}</strong>
                    {v.reading ? <span className="reading"> ({v.reading})</span> : null}
                    <p className="meaning">{v.meaning}</p>
                  </div>
                  <div className="card-actions">
                    <button type="button" className="button button--ghost" onClick={() => editVocab(v)}>
                      Sửa
                    </button>
                    <button type="button" className="button button--danger" onClick={() => deleteVocab(v.id)}>
                      Xóa
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {vocabs.length === 0 && <p className="empty">Chưa có từ vựng nào.</p>}
            {vocabs.length > 0 && filteredVocabs.length === 0 && (
              <p className="empty">Không có từ nào khớp với tìm kiếm.</p>
            )}
          </section>
        )}

        {view === 'quiz' && (
          <section className="panel">
            <h2 className="panel__title">Quick Quiz</h2>

            {quizError && (
              <p role="alert" className="alert">
                {quizError}
              </p>
            )}

            {quizLoading && <p className="search-status">Đang tải câu hỏi...</p>}

            {!quizLoading && quizResult && (
              <>
                <p className="score">
                  Bạn đạt {quizResult.score} / {quizResult.total} điểm.
                </p>
                <ul className="result-review">
                  {quizResult.results.map((row) => (
                    <li
                      key={row.id}
                      className={
                        row.correct ? 'result-review__row' : 'result-review__row result-review__row--wrong'
                      }
                    >
                      <strong>{row.word}</strong>
                      <p className="meaning">
                        {row.correct ? 'Trả lời đúng' : `Sai — đáp án đúng: ${row.correctMeaning}`}
                      </p>
                    </li>
                  ))}
                </ul>
                <button type="button" className="button" onClick={startQuiz}>
                  Làm lại
                </button>
              </>
            )}

            {!quizLoading && !quizResult && currentQuestion && (
              <>
                <div className="quiz-header">
                  <p className="quiz-progress">
                    Câu {quizIndex + 1} / {quizQuestions.length}
                  </p>
                  <p className="quiz-progress">Chọn nghĩa đúng</p>
                </div>
                <p className="quiz-word">{currentQuestion.word}</p>
                <div className="options">
                  {currentQuestion.options.map((option) => {
                    const selected = quizSelected === option
                    const status = selected
                      ? option === currentQuestion.correctMeaning
                        ? ' option--correct'
                        : ' option--wrong'
                      : ''
                    return (
                      <button
                        type="button"
                        key={option}
                        className={`option${selected ? ' option--selected' : ''}${status}`}
                        onClick={() => selectAnswer(currentQuestion, option)}
                        disabled={quizSelected !== null}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
                {quizSelected !== null && quizSelected !== currentQuestion.correctMeaning && (
                  <p className="correction">Đáp án đúng: {currentQuestion.correctMeaning}</p>
                )}
              </>
            )}
          </section>
        )}
      </main>
    </div>
  )
}

export default App
