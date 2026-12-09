import { useEffect, useRef, useState } from 'react'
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
  const [vocabLoading, setVocabLoading] = useState(true)
  const [vocabError, setVocabError] = useState('')
  const [vocabSaving, setVocabSaving] = useState(false)
  const [quizSubmitting, setQuizSubmitting] = useState(false)
  const questionRef = useRef<HTMLParagraphElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const wordInputRef = useRef<HTMLInputElement>(null)
  const previousViewRef = useRef(view)
  const focusDraftRef = useRef(false)
  const quizRef = useRef<HTMLElement>(null)

  // Quiz (questions come from saved vocabulary through the API)
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([])
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([])
  const [quizResult, setQuizResult] = useState<QuizScore | null>(null)
  const [quizError, setQuizError] = useState('')
  const [quizLoading, setQuizLoading] = useState(false)

  useEffect(() => {
    if (previousViewRef.current === view) return
    previousViewRef.current = view
    const target = view === 'vocab' && focusDraftRef.current ? wordInputRef.current : titleRef.current
    focusDraftRef.current = false
    target?.focus({ preventScroll: true })
    document.documentElement.scrollTop = 0
  }, [view])

  useEffect(() => {
    fetchVocabs()
  }, [])

  async function fetchVocabs() {
    setVocabLoading(true)
    setVocabError('')
    try {
      const res = await fetch(apiUrl(API_BASE))
      if (!res.ok) throw new Error('Unable to load vocabulary')
      const data = (await res.json()) as Vocab[]
      setVocabs(data)
    } catch {
      setVocabError('Không thể tải từ vựng. Vui lòng thử lại.')
    } finally {
      setVocabLoading(false)
    }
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
    focusDraftRef.current = true
    setView('vocab')
  }

  async function saveVocab() {
    if (vocabSaving) return
    if (!vocabWord.trim() || !vocabMeaning.trim()) {
      setSaveError('Từ và nghĩa là bắt buộc.')
      return
    }

    const body: { word: string; meaning: string; reading?: string } = {
      word: vocabWord.trim(),
      meaning: vocabMeaning.trim(),
    }
    if (vocabReading.trim()) body.reading = vocabReading.trim()

    setVocabSaving(true)
    try {
      if (editingId) {
        const res = await fetch(apiUrl(`${API_BASE}/${editingId}`), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        if (!res.ok) throw new Error('Unable to save vocabulary')
        setEditingId(null)
      } else {
        const res = await fetch(apiUrl(API_BASE), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        if (!res.ok) throw new Error('Unable to save vocabulary')
      }

      setSaveError('')
      setVocabWord('')
      setVocabReading('')
      setVocabMeaning('')
      await fetchVocabs()
    } catch {
      setSaveError('Không thể lưu từ vựng. Nội dung vẫn được giữ lại, vui lòng thử lại.')
    } finally {
      setVocabSaving(false)
    }
  }

  function editVocab(v: Vocab) {
    setEditingId(v.id)
    setVocabWord(v.word)
    setVocabReading(v.reading ?? '')
    setVocabMeaning(v.meaning)
    setSaveError('')
    wordInputRef.current?.focus()
  }

  async function deleteVocab(id: string) {
    if (!confirm('Xóa từ này?')) return
    try {
      const res = await fetch(apiUrl(`${API_BASE}/${id}`), { method: 'DELETE' })
      if (!res.ok) throw new Error('Unable to delete vocabulary')
      await fetchVocabs()
    } catch {
      setSaveError('Không thể xóa từ vựng. Vui lòng thử lại.')
    }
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
    setQuizSubmitting(true)
    setQuizError('')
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
    } finally {
      setQuizSubmitting(false)
    }
  }

  function selectAnswer(question: QuizQuestion, answer: string) {
    if (quizSelected !== null) return

    setQuizSelected(answer)
    const answers = [...quizAnswers, { id: question.id, answer }]
    setQuizAnswers(answers)
  }

  function nextQuestion() {
    if (quizSelected === null || quizSubmitting) return
    const nextIndex = quizIndex + 1
    if (nextIndex >= quizQuestions.length) {
      void finishQuiz(quizAnswers)
    } else {
      setQuizIndex(nextIndex)
      setQuizSelected(null)
    }
  }

  const currentQuestion = quizQuestions[quizIndex]

  useEffect(() => {
    if (view === 'quiz' && currentQuestion && !quizResult) questionRef.current?.focus()
  }, [view, quizIndex, currentQuestion, quizResult])

  useEffect(() => {
    if (quizSelected !== null) nextRef.current?.focus()
  }, [quizSelected])

  useEffect(() => {
    if (quizResult) titleRef.current?.focus()
  }, [quizResult])

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (view !== 'quiz' || quizLoading || quizResult || !currentQuestion || quizSelected !== null) return
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
      const target = event.target as HTMLElement
      // Single-key shortcuts must not capture keys from navigation or the rest of the page.
      if (!quizRef.current?.contains(target)) return
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return
      const index = Number(event.key) - 1
      if (/^[1-4]$/.test(event.key) && currentQuestion.options[index]) {
        event.preventDefault()
        selectAnswer(currentQuestion, currentQuestion.options[index])
      }
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault()
        const options = Array.from(quizRef.current.querySelectorAll<HTMLButtonElement>('.option'))
        const focused = options.indexOf(document.activeElement as HTMLButtonElement)
        const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1
        const next = focused < 0 ? (direction === 1 ? 0 : options.length - 1) :
          (focused + direction + options.length) % options.length
        options[next]?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

  return (
    <div className="app">
      <a className="skip-link" href="#main">Bỏ qua điều hướng</a>
      <header className="app__header">
        <h1 className="brand">
          <span className="brand__stamp" lang="ja" aria-hidden="true">語</span>
          <span>Nihongo <span className="brand__accent">Quick</span></span>
        </h1>
        <nav className="nav" aria-label="Điều hướng chính">
          {([['dict', 'Tra từ'], ['vocab', 'Từ vựng'], ['quiz', 'Quick Quiz']] as const).map(([tab, label]) => (
            <button type="button" key={tab}
              className={`nav__item${view === tab ? ' nav__item--active' : ''}`}
              aria-current={view === tab ? 'page' : undefined}
              onClick={() => setView(tab)}>{label}</button>
          ))}
        </nav>
      </header>

      <main className="main" id="main" tabIndex={-1}>
        {view === 'dict' && (
          <section className="panel" aria-labelledby="dict-title">
            <div className="section-heading">
              <span className="section-number" aria-hidden="true">01</span>
              <h2 id="dict-title" className="panel__title" ref={titleRef} tabIndex={-1}>Tra từ điển (Jisho)</h2>
            </div>
            <form className="dictionary-search" onSubmit={(e) => { e.preventDefault(); void searchDict() }}>
              <label className="field" htmlFor="dict-query">Từ khóa tra từ điển</label>
              <div className="search-control">
                <input id="dict-query" className="input" value={dictQuery}
                  onChange={(e) => setDictQuery(e.target.value)}
                  placeholder="Nhập từ tiếng Nhật hoặc tiếng Anh" autoComplete="off" />
                <button type="submit" className="button" disabled={dictLoading}>
                  {dictLoading ? 'Đang tra...' : 'Tra'}
                </button>
              </div>
            </form>
            {dictError && <p role="alert" className="alert">{dictError}</p>}
            {saveError && <p role="alert" className="alert">{saveError}</p>}
            <div aria-busy={dictLoading}>
              {dictLoading ? (
                <div role="status" className="loading-state">
                  <span className="visually-hidden">Đang tra cứu...</span>
                  {[0, 1, 2].map((n) => (
                    <div className="skeleton-entry" key={n} aria-hidden="true">
                      <span className="skeleton skeleton--reading" />
                      <span className="skeleton skeleton--word" />
                      <span className="skeleton skeleton--meaning" />
                    </div>
                  ))}
                </div>
              ) : dictResults.length > 0 ? (
                <ul className="result-list">
                  {dictResults.slice(0, 8).map((item, index) => {
                    const draft = toVocabDraft(item)
                    const saved = draft.ok && vocabs.some((v) =>
                      v.word === draft.draft.word && (v.reading ?? '') === (draft.draft.reading ?? '') &&
                      v.meaning === draft.draft.meaning,
                    )
                    return (
                      <li key={item.slug} className="result-card">
                        <span className="entry-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        <div className="entry-content">
                          {item.reading && <span className="reading" lang="ja">{item.reading}</span>}
                          <strong className="word" lang="ja">{item.word}</strong>
                          <p className="meaning" lang="en">{item.meanings[0] ?? ''}</p>
                        </div>
                        <button type="button" className={`button button--secondary${saved ? ' button--saved' : ''}`}
                          disabled={saved} onClick={() => startSavingResult(item)}>
                          {saved ? 'Đã lưu' : 'Lưu vào từ vựng'}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              ) : !dictError && (
                <div className="empty-state" role="status">
                  <span className="empty-state__mark" lang="ja" aria-hidden="true">辞</span>
                  <div>
                    <p className="empty-state__title">{searched ? 'Không tìm thấy từ.' : 'Nhập từ để tra cứu.'}</p>
                    <p className="empty-state__text">
                      {searched ? 'Thử cách viết khác hoặc tìm bằng nghĩa tiếng Anh.' : 'Tra bằng kanji, kana hoặc nghĩa tiếng Anh. Lưu những từ bạn muốn ôn lại.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {view === 'vocab' && (
          <section className="panel" aria-labelledby="vocab-title">
            <div className="section-heading">
              <span className="section-number" aria-hidden="true">02</span>
              <h2 id="vocab-title" className="panel__title" ref={titleRef} tabIndex={-1}>Quản lý từ vựng</h2>
            </div>
            {saveError && <p role="alert" className="alert">{saveError}</p>}
            <form className={`form-row${editingId ? ' form-row--editing' : ''}`}
              onSubmit={(e) => { e.preventDefault(); void saveVocab() }} aria-busy={vocabSaving}>
              <label className="field" htmlFor="vocab-word">Từ (Kanji)
                <input ref={wordInputRef} id="vocab-word" className="input input--japanese" lang="ja"
                  value={vocabWord} onChange={(e) => setVocabWord(e.target.value)} placeholder="学生" disabled={vocabSaving} />
              </label>
              <label className="field" htmlFor="vocab-reading">Phát âm (kana)
                <input id="vocab-reading" className="input input--japanese" lang="ja"
                  value={vocabReading} onChange={(e) => setVocabReading(e.target.value)} placeholder="がくせい" disabled={vocabSaving} />
              </label>
              <label className="field field--meaning" htmlFor="vocab-meaning">Nghĩa
                <input id="vocab-meaning" className="input" value={vocabMeaning}
                  onChange={(e) => setVocabMeaning(e.target.value)} placeholder="student" disabled={vocabSaving} />
              </label>
              <button type="submit" className="button" disabled={vocabSaving}>
                {editingId ? 'Cập nhật' : 'Thêm'}
              </button>
              {editingId && (
                <button type="button" className="button button--ghost" disabled={vocabSaving} onClick={() => {
                  setEditingId(null); setVocabWord(''); setVocabReading(''); setVocabMeaning('')
                }}>Hủy</button>
              )}
            </form>
            <div className="vocab-toolbar">
              <label className="field" htmlFor="vocab-search">Tìm trong từ vựng đã lưu
                <input id="vocab-search" className="input" value={vocabQuery}
                  onChange={(e) => setVocabQuery(e.target.value)} placeholder="Từ, cách đọc hoặc nghĩa" />
              </label>
              <span className="word-count" role="status">{vocabLoading ? '…' : filteredVocabs.length} từ</span>
            </div>
            {vocabError && (
              <div className="alert" role="alert">
                <p>{vocabError}</p>
                <button type="button" className="button button--secondary" onClick={() => void fetchVocabs()}>Thử lại</button>
              </div>
            )}
            {vocabLoading ? (
              <div className="vocab-grid" role="status">
                <span className="visually-hidden">Đang tải từ vựng...</span>
                {[0, 1, 2].map((n) => <div className="skeleton-card" key={n} aria-hidden="true">
                  <span className="skeleton skeleton--reading" /><span className="skeleton skeleton--word" />
                  <span className="skeleton skeleton--meaning" />
                </div>)}
              </div>
            ) : (
              <ul className="vocab-grid">
                {filteredVocabs.map((v, index) => (
                  <li key={v.id} className={`vocab-card${editingId === v.id ? ' vocab-card--editing' : ''}`}>
                    <div>
                      <div className="card-topline">
                        <span className="reading" lang="ja">{v.reading}</span>
                        <span className="entry-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <strong className="word" lang="ja">{v.word}</strong>
                      <p className="meaning" lang="en">{v.meaning}</p>
                    </div>
                    <div className="card-actions">
                      <button type="button" className="button button--ghost" onClick={() => editVocab(v)} disabled={vocabSaving}>Sửa</button>
                      <button type="button" className="button button--danger" onClick={() => void deleteVocab(v.id)} disabled={vocabSaving}>Xóa</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {!vocabLoading && !vocabError && vocabs.length === 0 && (
              <div className="empty-state" role="status">
                <span className="empty-state__mark" lang="ja" aria-hidden="true">語</span>
                <div>
                  <p className="empty-state__title">Chưa có từ vựng nào.</p>
                  <p className="empty-state__text">Thêm từ ở trên hoặc vào Tra từ để tìm và lưu từ đầu tiên.</p>
                  <button type="button" className="button button--secondary" onClick={() => setView('dict')}>Tra từ</button>
                </div>
              </div>
            )}
            {!vocabLoading && vocabs.length > 0 && filteredVocabs.length === 0 && (
              <p className="empty" role="status">Không có từ nào khớp với tìm kiếm.</p>
            )}
          </section>
        )}

        {view === 'quiz' && (
          <section className="panel panel--quiz" aria-labelledby="quiz-title" ref={quizRef}>
            <div className="section-heading">
              <span className="section-number" aria-hidden="true">03</span>
              <h2 id="quiz-title" className="panel__title" ref={titleRef} tabIndex={-1}>Quick Quiz</h2>
            </div>
            {quizError && <p role="alert" className="alert">{quizError}</p>}
            {quizLoading && <p className="search-status" role="status">Đang tải câu hỏi...</p>}
            {!quizLoading && !quizResult && !currentQuestion && (
              <div className="empty-state">
                <span className="empty-state__mark" lang="ja" aria-hidden="true">学</span>
                <div>
                  <p className="empty-state__title">Chưa có câu hỏi.</p>
                  <p className="empty-state__text">Quiz cần ít nhất 2 từ vựng có nghĩa khác nhau. Thêm từ trong Từ vựng để bắt đầu.</p>
                  <div className="empty-state__actions">
                    <button type="button" className="button button--secondary" onClick={() => setView('vocab')}>Từ vựng</button>
                    {quizError && <button type="button" className="button button--ghost" onClick={() => void startQuiz()}>Thử lại</button>}
                  </div>
                </div>
              </div>
            )}
            {!quizLoading && quizResult && (
              <div className="quiz-result">
                <p className="score">Bạn đạt <strong>{quizResult.score} <span>/ {quizResult.total}</span></strong> điểm.</p>
                <ul className="result-review">
                  {quizResult.results.map((row) => (
                    <li key={row.id} className={`result-review__row${row.correct ? '' : ' result-review__row--wrong'}`}>
                      <strong className="word" lang="ja">{row.word}</strong>
                      <p className="meaning">{row.correct ? 'Trả lời đúng' : <>Sai — đáp án đúng: <span lang="en">{row.correctMeaning}</span></>}</p>
                    </li>
                  ))}
                </ul>
                <button type="button" className="button" onClick={() => void startQuiz()}>Làm lại</button>
              </div>
            )}
            {!quizLoading && !quizResult && currentQuestion && (
              <>
                <div className="quiz-header">
                  <p className="quiz-progress">Câu {quizIndex + 1} / {quizQuestions.length}</p>
                  <p className="quiz-progress" id="quiz-instruction">Chọn nghĩa đúng</p>
                </div>
                <progress className="quiz-meter" max={quizQuestions.length}
                  value={quizIndex + (quizSelected !== null ? 1 : 0)} aria-label="Tiến độ quiz" />
                <p className="quiz-word" lang="ja" ref={questionRef} tabIndex={-1}>{currentQuestion.word}</p>
                <div className="options" role="group" aria-labelledby="quiz-instruction">
                  {currentQuestion.options.map((option, index) => {
                    const selected = quizSelected === option
                    const correct = quizSelected !== null && option === currentQuestion.correctMeaning
                    const wrong = selected && !correct
                    return (
                      <button type="button" key={option}
                        className={`option${correct ? ' option--correct' : ''}${wrong ? ' option--wrong' : ''}`}
                        onClick={() => selectAnswer(currentQuestion, option)} disabled={quizSelected !== null}
                        aria-keyshortcuts={String(index + 1)}>
                        <kbd aria-hidden="true">{index + 1}</kbd>
                        <span lang="en">{option}</span>
                        {(correct || wrong) && (
                          <svg className="answer-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={correct ? 'M20 6 9 17l-5-5' : 'm18 6-12 12M6 6l12 12'} />
                          </svg>
                        )}
                        {correct && <span className="visually-hidden"> — Trả lời đúng</span>}
                        {wrong && <span className="visually-hidden"> — Sai</span>}
                      </button>
                    )
                  })}
                </div>
                <div className="quiz-feedback">
                  <div role="status" aria-live="polite">
                    {quizSelected !== null && (
                      <p className={quizSelected === currentQuestion.correctMeaning ? 'correct-message' : 'correction'}>
                        {quizSelected === currentQuestion.correctMeaning ? 'Trả lời đúng' : <>Đáp án đúng: <span lang="en">{currentQuestion.correctMeaning}</span></>}
                      </p>
                    )}
                  </div>
                  {quizSelected !== null && (
                    <button type="button" className="button" ref={nextRef} onClick={nextQuestion} disabled={quizSubmitting}>
                      Câu tiếp
                    </button>
                  )}
                  {quizSubmitting && <span className="visually-hidden" role="status">Đang chấm điểm...</span>}
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  )
}

export default App
