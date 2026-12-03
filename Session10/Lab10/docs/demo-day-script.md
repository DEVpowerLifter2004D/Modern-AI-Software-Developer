# Demo Day – 7-minute script, Q&A and backup plan

Live app: **not deployed** — run it locally before the session (`npm run dev`, then
http://localhost:5173). If a public URL exists by Demo Day, put it in `README.md` first.

## Before you start (5 minutes before)

1. `npm run dev` and open Dictionary; search `学生` once so the data is warm.
2. Have two saved words in the list (quiz needs at least 4 for four choices; add 4).
3. Close extra tabs, increase the browser zoom so the class can read.
4. Keep `docs/demo-day.pdf` open on a second screen and the backup video ready.
5. Agree who holds the mouse: **Văn Thành** drives, nobody else touches the laptop.

## Script

| Time | Speaker | Lines / actions |
|---|---|---|
| 0:00 | Tiến Duy | "Người mới học tiếng Nhật phải tra từ ở một trang, ghi từ ở trang khác, rồi tự nghĩ cách ôn. Nihongo Quick gộp ba việc đó: tra, lưu, ôn." |
| 0:40 | Tiến Duy | One sentence on scope: "Ứng dụng một người dùng, không tài khoản, không thanh toán — đúng phạm vi bài tập 3 ngày." |
| 1:00 | Thanh Nguyên | PRD: 6 Must stories, the main flow, and what is out of scope (auth, sharing, sync). Mention one acceptance criterion, e.g. "lưu từ từ kết quả tra cứu". |
| 2:00 | Văn Thành | **Live demo** — Dictionary: type `学生`, show word/reading/meaning, press save. Switch to Vocabulary: the word appears, search it, edit the meaning, save. |
| 3:00 | Văn Thành | **Quick Quiz**: start quiz, answer two questions, show score and correct answers. Point out the quiz only uses saved words. |
| 4:00 | Ngọc An | Testing: 52 unit/API tests + 1 E2E, test DB separate from dev, the CI pipeline, and the 5/5 bug hunt. Mention one weak test that was fixed. |
| 5:00 | Quang Anh | Backend and security: zod validation, body limit, CORS allow-list, Jisho timeout, `/health` and JSON logs. Then the deployment plan and that it is **not deployed yet**. |
| 6:00 | Tiến Duy | What is next: deploy Neon/Render/Vercel, run the incident drill, collect MVP feedback. Then one honest limitation: no cross-team review yet. |
| 6:45 | All | Stop talking. Invite questions. |

Do not read this table on stage; each speaker knows their 45–60 seconds.

## Q&A – prepare by owner

**Tiến Duy (integration, Git, release)**
- Why one branch per lab instead of one big branch? → Each lab is a separately submittable state;
  later labs never flow backwards.
- What happens if the agent breaks an earlier feature? → The test suite is the guard; the E2E flow
  covers create → see → delete.
- What is the release tag? → `v1.0` on the final Lab 10 commit; not pushed.

**Thanh Nguyên (PRD, product)**
- How many Must stories, and are all done? → 6, all implemented and covered by tests.
- Why no accounts? → Single-user scope in the PRD; accounts would add work with no learning value.
- What did you cut? → Sharing, sync, gamification, admin.
- How do you know a story is done? → Its Given/When/Then criteria map to a named test.

**Văn Thành (UI, review, demo)**
- Why cards instead of a table? → Cards keep word, reading and meaning together on a phone at
  375 px; the list prototype was harder to scan.
- What accessibility checks were done? → No horizontal scroll at 375 px, 3 px focus ring, labelled
  inputs, contrast measured (16.16 / 7.49 / 5.31 / 6.21), keyboard navigation.
- What was the review outcome? → AI review found more issues than the human pass, but the human
  caught the UX problem; `docs/review-comparison.md` lists both.

**Ngọc An (tests, quality)**
- What is the difference between the test DB and dev DB? → Separate SQLite files; tests never touch
  `dev.db`.
- What is the weakest test you found? → One that only asserted the list rendered; now it asserts the
  saved word is visible.
- Do tests call Jisho? → No; the dictionary client is mocked in tests.
- What is not covered? → No load or browser-matrix testing; one Chromium only.

**Quang Anh (backend, security, deploy)**
- Where does the API key / secret live? → No third-party key is needed; `DATABASE_URL` and
  `CLIENT_URL` are environment variables, never committed.
- Why 503 from `/health`? → It runs `SELECT 1`; if the database is down the platform should restart
  or alert, not serve a false "ok".
- What does a log line contain? → method, path, status, durationMs, requestId; stacks stay on the
  server.
- What is the rollback? → Redeploy the previous Render deploy and promote the previous Vercel
  deployment; migrations are additive.

## Backup video (2 minutes)

Record with the browser window only (no personal desktop):

1. Dictionary search and save (30 s).
2. Vocabulary list, search and edit (30 s).
3. Quiz: two answers, score and correct answers (45 s).
4. End on the Vocabulary screen (15 s).

Keep it locally and in the team drive; test that it plays on the presentation laptop. **This video
has not been recorded yet** — it must be made before Demo Day.
