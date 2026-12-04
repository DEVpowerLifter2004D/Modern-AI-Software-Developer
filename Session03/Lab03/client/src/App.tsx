import { useState, useEffect } from 'react'

type Vocab = {
  id: string
  word: string
  reading?: string | null
  meaning: string
  createdAt: string
}

type View = 'dict' | 'vocab' | 'quiz'

type JishoItem = {
  slug: string
  japanese?: Array<{
    word?: string
    reading?: string
  }>
  senses?: Array<{
    english_definitions?: string[]
  }>
}

const API_BASE = '/api/vocab'

function App() {
  const [view, setView] = useState<View>('dict')

  // Dictionary (Jisho)
  const [dictQuery, setDictQuery] = useState('')
  const [dictResults, setDictResults] = useState<JishoItem[]>([])
  const [dictLoading, setDictLoading] = useState(false)

  // Vocab CRUD
  const [vocabs, setVocabs] = useState<Vocab[]>([])
  const [vocabSearch, setVocabSearch] = useState('')
  const [vocabWord, setVocabWord] = useState('')
  const [vocabReading, setVocabReading] = useState('')
  const [vocabMeaning, setVocabMeaning] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  // Quiz
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizSelected, setQuizSelected] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)
  const [quizOptions, setQuizOptions] = useState<string[]>([])

  useEffect(() => {
    fetchVocabs()
  }, [])

  async function fetchVocabs() {
    const res = await fetch(API_BASE)
    const data = await res.json()
    setVocabs(data)
  }

  async function searchDict() {
    if (!dictQuery.trim()) {
      setDictResults([])
      return
    }
    setDictLoading(true)
    try {
      const res = await fetch(
        `/api/dictionary/search?q=${encodeURIComponent(dictQuery.trim())}`,
      )
      if (!res.ok) {
        setDictResults([])
        setDictLoading(false)
        return
      }
      const json = await res.json()
      setDictResults(json.data || [])
    } catch {
      setDictResults([])
    }
    setDictLoading(false)
  }

  async function saveVocab() {
    if (!vocabWord.trim() || !vocabMeaning.trim()) return
    const body: any = { word: vocabWord.trim(), meaning: vocabMeaning.trim() }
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
    setVocabWord('')
    setVocabReading('')
    setVocabMeaning('')
    await fetchVocabs()
  }

  async function editVocab(v: Vocab) {
    setEditingId(v.id)
    setVocabWord(v.word)
    setVocabReading(v.reading || '')
    setVocabMeaning(v.meaning)
  }

  async function deleteVocab(id: string) {
    if (!confirm('Xóa từ này?')) return
    await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
    await fetchVocabs()
  }

  // Quiz
  const normalizedVocabSearch = vocabSearch.trim().toLowerCase()
  const filteredVocabs = vocabs.filter((vocab) =>
    [vocab.word, vocab.reading || '', vocab.meaning]
      .some((value) => value.toLowerCase().includes(normalizedVocabSearch)),
  )
  const quizWords = vocabs.filter((v) => v.meaning)
  useEffect(() => {
    if (view === 'quiz' && quizWords.length > 0) startQuiz()
  }, [view, quizWords.length])

  function startQuiz() {
    setQuizIndex(0)
    setQuizScore(0)
    setQuizDone(false)
    setQuizSelected(null)
    setQuizOptions([])
    nextQuestion()
  }

  function nextQuestion() {
    if (quizIndex >= quizWords.length) {
      setQuizDone(true)
      setQuizSelected(null)
      setQuizOptions([])
      return
    }
    const current = quizWords[quizIndex]
    const others = vocabs
      .filter((v) => v.id !== current.id)
      .map((v) => v.meaning)
    const options = new Set([current.meaning, ...others])
    while (options.size < 4 && options.size < vocabs.length) {
      options.add('Đáp án ' + options.size)
    }
    setQuizOptions(Array.from(options).sort(() => Math.random() - 0.5))
    setQuizSelected(null)
  }

  function selectAnswer(answer: string) {
    setQuizSelected(answer)
    const current = quizWords[quizIndex]
    if (answer === current.meaning) setQuizScore((s) => s + 1)
    setTimeout(() => {
      setQuizIndex((i) => i + 1)
      setQuizSelected(null)
      nextQuestion()
    }, 900)
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Nihongo Quick</h1>
        <div style={styles.nav}>
          <button onClick={() => setView('dict')} className={view === 'dict' ? 'active' : ''}>
            Tra từ
          </button>
          <button onClick={() => setView('vocab')} className={view === 'vocab' ? 'active' : ''}>
            Từ vựng
          </button>
          <button onClick={() => setView('quiz')} className={view === 'quiz' ? 'active' : ''}>
            Quick Quiz
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {view === 'dict' && (
          <section style={styles.card}>
            <h2>Tra từ điển (Jisho)</h2>
            <div style={styles.row}>
              <input
                style={styles.input}
                value={dictQuery}
                onChange={(e) => setDictQuery(e.target.value)}
                placeholder="Nhập từ tiếng Nhật..."
                onKeyPress={(e) => e.key === 'Enter' && searchDict()}
              />
              <button onClick={searchDict} disabled={dictLoading} style={styles.button}>
                {dictLoading ? 'Đang tra...' : 'Tra'}
              </button>
            </div>
            {dictLoading ? (
              <p>Đang tra cứu...</p>
            ) : dictResults.length > 0 ? (
              <ul style={styles.list}>
                {dictResults.slice(0, 8).map((item) => {
                  const japanese = item.japanese?.[0]
                  const word = japanese?.word || item.slug
                  const reading = japanese?.reading
                  const meaning = item.senses?.[0]?.english_definitions?.[0] || ''

                  return (
                    <li key={item.slug} style={styles.listItem}>
                      <strong style={styles.word}>{word}</strong>{' '}
                      {reading ? ` <em>(${reading})</em>` : null}
                      <p style={styles.meaning}>{meaning}</p>
                      <button
                        onClick={() => {
                          setView('vocab')
                          setVocabWord(word)
                          setVocabReading(reading || '')
                          setVocabMeaning(meaning)
                        }}
                        style={styles.button}
                      >
                        Lưu vào từ vựng
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : dictQuery ? (
              <p>Không tìm thấy từ.</p>
            ) : (
              <p>Nhập từ tiếng Nhật để tra cứu.</p>
            )}
          </section>
        )}

        {view === 'vocab' && (
          <section style={styles.card}>
            <h2>Quản lý từ vựng</h2>
            <form onSubmit={(e) => { e.preventDefault(); saveVocab() }} style={styles.form}>
              <input
                style={styles.input}
                value={vocabWord}
                onChange={(e) => setVocabWord(e.target.value)}
                placeholder="Từ (Kanji)"
              />
              <input
                style={styles.input}
                value={vocabReading}
                onChange={(e) => setVocabReading(e.target.value)}
                placeholder="Phát âm (kana)"
              />
              <input
                style={styles.input}
                value={vocabMeaning}
                onChange={(e) => setVocabMeaning(e.target.value)}
                placeholder="Nghĩa"
              />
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
            <input
              style={styles.input}
              value={vocabSearch}
              onChange={(e) => setVocabSearch(e.target.value)}
              placeholder="Tìm theo từ, cách đọc hoặc nghĩa"
              aria-label="Tìm từ vựng đã lưu"
            />
            <ul style={styles.list}>
              {filteredVocabs.map((v) => (
                <li key={v.id} style={styles.listItem}>
                  <div>
                    <strong>{v.word}</strong>{' '}
                    {v.reading ? ` <em>(${v.reading})</em>` : null}
                    <p style={styles.meaning}>{v.meaning}</p>
                  </div>
                  <div style={styles.actions}>
                    <button onClick={() => editVocab(v)} style={styles.ghost}>Sửa</button>
                    <button onClick={() => deleteVocab(v.id)} style={styles.danger}>Xóa</button>
                  </div>
                </li>
              ))}
              {vocabs.length === 0 && <p style={styles.empty}>Chưa có từ vựng nào.</p>}
              {vocabs.length > 0 && filteredVocabs.length === 0 && (
                <p style={styles.empty}>Không tìm thấy từ vựng phù hợp.</p>
              )}
            </ul>
          </section>
        )}

        {view === 'quiz' && (
          <section style={styles.card}>
            <h2>Quick Quiz</h2>
            {quizDone ? (
              <>
                <p>Bạn đạt {quizScore} / {quizWords.length} điểm.</p>
                <button onClick={startQuiz} style={styles.button}>
                  Làm lại
                </button>
              </>
            ) : quizWords.length === 0 ? (
              <p>Thêm ít nhất 1 từ vựng để làm quiz.</p>
            ) : (
              <>
                <p>
                  Câu {quizIndex + 1} / {quizWords.length}: Từ "<strong>{quizWords[quizIndex].word}</strong>" nghĩa là gì?
                </p>
                <div style={styles.options}>
                  {quizOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => selectAnswer(opt)}
                      disabled={quizSelected !== null}
                      className={quizSelected === opt ? 'selected' : ''}
                      style={styles.option}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {quizSelected !== null && quizSelected !== quizWords[quizIndex].meaning && (
                  <p style={styles.hint}>
                    Đáp án đúng: {quizWords[quizIndex].meaning}
                  </p>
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
  active: {},
  main: { display: 'flex', flexDirection: 'column', gap: 16 },
  card: { padding: 16, border: '1px solid #ddd', borderRadius: 8 },
  row: { display: 'flex', gap: 8, marginBottom: 12 },
  input: { flex: 1, padding: 8, fontSize: 14, border: '1px solid #ccc', borderRadius: 4 },
  button: { padding: '8px 14px', fontSize: 14, cursor: 'pointer', border: '1px solid #1a73e8', background: '#1a73e8', color: '#fff', borderRadius: 4 },
  ghost: { padding: '8px 14px', fontSize: 14, cursor: 'pointer', border: '1px solid #ccc', background: '#fff', borderRadius: 4, marginLeft: 6 },
  danger: { padding: '8px 14px', fontSize: 14, cursor: 'pointer', border: '1px solid #d93025', background: '#d93025', color: '#fff', borderRadius: 4, marginLeft: 6 },
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 },
  listItem: { padding: 10, border: '1px solid #eee', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  word: { fontSize: 18 },
  meaning: { margin: '4px 0 0', color: '#555', fontSize: 14 },
  actions: { display: 'flex', gap: 6 },
  form: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 },
  empty: { color: '#888' },
  options: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 },
  option: { padding: 12, fontSize: 15, cursor: 'pointer', border: '1px solid #ccc', borderRadius: 6, background: '#fff' },
  selected: { borderColor: '#1a73e8', background: '#e8f0fe', color: '#1a73e8' },
  hint: { color: '#d93025', fontSize: 14, marginTop: 8 },
}

export default App
