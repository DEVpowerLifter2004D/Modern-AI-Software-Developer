import { useEffect, useState } from 'react'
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
    const res = await fetch(API_BASE)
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
      const res = await fetch(`/api/dictionary/search?q=${encodeURIComponent(keyword)}`)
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
      await fetch(`${API_BASE}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      setEditingId(null)
    } else {
      await fetch(API_BASE, {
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
    await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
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
      const res = await fetch('/api/quiz')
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
      const res = await fetch('/api/quiz/score', {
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
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Nihongo Quick</h1>
        <div style={styles.nav}>
          <button type="button" onClick={() => setView('dict')} aria-pressed={view === 'dict'}>
            Tra từ
          </button>
          <button type="button" onClick={() => setView('vocab')} aria-pressed={view === 'vocab'}>
            Từ vựng
          </button>
          <button type="button" onClick={() => setView('quiz')} aria-pressed={view === 'quiz'}>
            Quick Quiz
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {view === 'dict' && (
          <section style={styles.card}>
            <h2>Tra từ điển (Jisho)</h2>
            <form
              style={styles.row}
              onSubmit={(e) => {
                e.preventDefault()
                searchDict()
              }}
            >
              <label htmlFor="dict-query" style={styles.label}>
                Từ khóa tra từ điển
                <input
                  id="dict-query"
                  style={styles.input}
                  value={dictQuery}
                  onChange={(e) => setDictQuery(e.target.value)}
                  placeholder="Nhập từ tiếng Nhật hoặc tiếng Anh"
                />
              </label>
              <button type="submit" disabled={dictLoading} style={styles.button}>
                {dictLoading ? 'Đang tra...' : 'Tra'}
              </button>
            </form>

            {dictError && (
              <p role="alert" style={styles.hint}>
                {dictError}
              </p>
            )}

            {saveError && (
              <p role="alert" style={styles.hint}>
                {saveError}
              </p>
            )}

            {dictLoading ? (
              <p>Đang tra cứu...</p>
            ) : dictResults.length > 0 ? (
              <ul style={styles.list}>
                {dictResults.slice(0, 8).map((item) => (
                  <li key={item.slug} style={styles.listItem}>
                    <div>
                      <strong style={styles.word}>{item.word}</strong>{' '}
                      {item.reading ? <em>({item.reading})</em> : null}
                      <p style={styles.meaning}>{item.meanings[0] ?? ''}</p>
                    </div>
                    <button type="button" onClick={() => startSavingResult(item)} style={styles.button}>
                      Lưu vào từ vựng
                    </button>
                  </li>
                ))}
              </ul>
            ) : searched ? (
              <p>Không tìm thấy từ.</p>
            ) : (
              <p>Nhập từ để tra cứu.</p>
            )}
          </section>
        )}

        {view === 'vocab' && (
          <section style={styles.card}>
            <h2>Quản lý từ vựng</h2>

            {saveError && (
              <p role="alert" style={styles.hint}>
                {saveError}
              </p>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                saveVocab()
              }}
              style={styles.form}
            >
              <label htmlFor="vocab-word" style={styles.label}>
                Từ (Kanji)
                <input
                  id="vocab-word"
                  style={styles.input}
                  value={vocabWord}
                  onChange={(e) => setVocabWord(e.target.value)}
                  placeholder="学生"
                />
              </label>
              <label htmlFor="vocab-reading" style={styles.label}>
                Phát âm (kana)
                <input
                  id="vocab-reading"
                  style={styles.input}
                  value={vocabReading}
                  onChange={(e) => setVocabReading(e.target.value)}
                  placeholder="がくせい"
                />
              </label>
              <label htmlFor="vocab-meaning" style={styles.label}>
                Nghĩa
                <input
                  id="vocab-meaning"
                  style={styles.input}
                  value={vocabMeaning}
                  onChange={(e) => setVocabMeaning(e.target.value)}
                  placeholder="student"
                />
              </label>
              <button type="submit" style={styles.button}>
                {editingId ? 'Cập nhật' : 'Thêm'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null)
                    setVocabWord('')
                    setVocabReading('')
                    setVocabMeaning('')
                  }}
                  style={styles.ghost}
                >
                  Hủy
                </button>
              )}
            </form>

            <label htmlFor="vocab-search" style={styles.label}>
              Tìm trong từ vựng đã lưu
              <input
                id="vocab-search"
                style={styles.input}
                value={vocabQuery}
                onChange={(e) => setVocabQuery(e.target.value)}
                placeholder="Từ, cách đọc hoặc nghĩa"
              />
            </label>

            <ul style={styles.list}>
              {filteredVocabs.map((v) => (
                <li key={v.id} style={styles.listItem}>
                  <div>
                    <strong>{v.word}</strong> {v.reading ? <em>({v.reading})</em> : null}
                    <p style={styles.meaning}>{v.meaning}</p>
                  </div>
                  <div style={styles.actions}>
                    <button type="button" onClick={() => editVocab(v)} style={styles.ghost}>
                      Sửa
                    </button>
                    <button type="button" onClick={() => deleteVocab(v.id)} style={styles.danger}>
                      Xóa
                    </button>
                  </div>
                </li>
              ))}
              {vocabs.length === 0 && <p style={styles.empty}>Chưa có từ vựng nào.</p>}
              {vocabs.length > 0 && filteredVocabs.length === 0 && (
                <p style={styles.empty}>Không có từ nào khớp với tìm kiếm.</p>
              )}
            </ul>
          </section>
        )}

        {view === 'quiz' && (
          <section style={styles.card}>
            <h2>Quick Quiz</h2>

            {quizError && (
              <p role="alert" style={styles.hint}>
                {quizError}
              </p>
            )}

            {quizLoading && <p>Đang tải câu hỏi...</p>}

            {!quizLoading && quizResult && (
              <>
                <p>
                  Bạn đạt {quizResult.score} / {quizResult.total} điểm.
                </p>
                <ul style={styles.list}>
                  {quizResult.results.map((row) => (
                    <li key={row.id} style={styles.listItem}>
                      <div>
                        <strong>{row.word}</strong>
                        <p style={styles.meaning}>
                          {row.correct
                            ? 'Trả lời đúng'
                            : `Sai — đáp án đúng: ${row.correctMeaning}`}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={startQuiz} style={styles.button}>
                  Làm lại
                </button>
              </>
            )}

            {!quizLoading && !quizResult && currentQuestion && (
              <>
                <p>
                  Câu {quizIndex + 1} / {quizQuestions.length}: Từ "<strong>{currentQuestion.word}</strong>" nghĩa
                  là gì?
                </p>
                <div style={styles.options}>
                  {currentQuestion.options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => selectAnswer(currentQuestion, option)}
                      disabled={quizSelected !== null}
                      style={quizSelected === option ? styles.selectedOption : styles.option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {quizSelected !== null && quizSelected !== currentQuestion.correctMeaning && (
                  <p style={styles.hint}>Đáp án đúng: {currentQuestion.correctMeaning}</p>
                )}
              </>
            )}
          </section>
        )}
      </main>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: { fontFamily: 'system-ui, sans-serif', maxWidth: 700, margin: '0 auto', padding: 16 },
  header: { display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 16, borderBottom: '1px solid #ddd' },
  title: { margin: 0, fontSize: 24 },
  nav: { display: 'flex', gap: 8, marginLeft: 'auto' },
  main: { display: 'flex', flexDirection: 'column', gap: 16 },
  card: { padding: 16, border: '1px solid #ddd', borderRadius: 8 },
  row: { display: 'flex', gap: 8, marginBottom: 12, alignItems: 'flex-end' },
  form: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12, alignItems: 'flex-end' },
  label: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14, flex: 1 },
  input: { padding: 8, fontSize: 14, border: '1px solid #ccc', borderRadius: 4 },
  button: {
    padding: '8px 14px',
    fontSize: 14,
    cursor: 'pointer',
    border: '1px solid #1a73e8',
    background: '#1a73e8',
    color: '#fff',
    borderRadius: 4,
  },
  ghost: {
    padding: '8px 14px',
    fontSize: 14,
    cursor: 'pointer',
    border: '1px solid #ccc',
    background: '#fff',
    borderRadius: 4,
    marginLeft: 6,
  },
  danger: {
    padding: '8px 14px',
    fontSize: 14,
    cursor: 'pointer',
    border: '1px solid #d93025',
    background: '#d93025',
    color: '#fff',
    borderRadius: 4,
    marginLeft: 6,
  },
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 },
  listItem: {
    padding: 10,
    border: '1px solid #eee',
    borderRadius: 6,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  word: { fontSize: 18 },
  meaning: { margin: '4px 0 0', color: '#555', fontSize: 14 },
  actions: { display: 'flex', gap: 6 },
  empty: { color: '#888' },
  options: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 },
  option: { padding: 12, fontSize: 15, cursor: 'pointer', border: '1px solid #ccc', borderRadius: 6, background: '#fff' },
  selectedOption: {
    padding: 12,
    fontSize: 15,
    cursor: 'pointer',
    border: '1px solid #1a73e8',
    borderRadius: 6,
    background: '#e8f0fe',
    color: '#1a73e8',
  },
  hint: { color: '#d93025', fontSize: 14, marginTop: 8 },
}

export default App
