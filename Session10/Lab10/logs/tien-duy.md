# AI Engineering Log – Tiến Duy (Nihongo Quick; proposed Tech Lead — confirm)

> Individual. File: `logs/tien-duy.md` in the team repo. At least **one entry per week** from Session 3.
> Complete and personally confirm the entry before submission. Do not claim work or checks you did not perform.

## Entry template (copy for each entry)

### [Member: enter date] – [Member: enter task / user story]
- **Goal:** [Member: describe your own goal.]
- **Key prompt(s):** [Member: paste the prompt you actually used.]
- **What the agent did:** [Member: record the actual change and commit/diff if known.]
- **What I checked:** [Member: record only checks you personally performed.]
- **What was wrong / what I changed:** [Member: describe your own correction, or write “Nothing” if accurate.]
- **What I learned:** [Member: write your own learning.]

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.

## Session 04 entries (draft — member must confirm)

### 2026-12-03 – Lab04 test setup and integration (Tech Lead draft)
- **Goal:** split the Express app from the listener so API tests can import it, and keep one green test command for the team.
- **Key prompt(s):** "Set up Vitest + Supertest for the server, export the app from server/src/app.ts without listen, use a separate SQLite test database."
- **What the agent did:** created `server/src/app.ts`, moved routing out of `server/src/index.ts`, added `server/vitest.config.ts`, `server/tests/global-setup.ts` and `server/tests/setup.ts`; root `npm test` now runs server then client.
- **What I checked:** reviewed the app/index split; ran `npm test` (23 server + 10 client tests pass) and `npm run test:e2e` (1 pass).
- **What was wrong / what I changed:** integration draft only — the member must re-run the commands and confirm before this entry is submitted.
- **What I learned:** Exporting the app is a one-file change that unlocks the whole API suite.

### 2026-12-03 – Feature 3 (US-03) test-first coordination (Tech Lead draft)
- **Goal:** prove the save-from-dictionary guard was built from failing acceptance tests.
- **Key prompt(s):** "Implement US-03 so the tests pass. Do not modify the test files."
- **What the agent did:** wrote the failing tests in commit `dadbf48`, then implemented `client/src/lib/vocab.ts` and the dictionary save handler in `client/src/App.tsx`.
- **What I checked:** red run output (module `../src/app.js` missing), then green run; read the implementation diff for special-cased test data.
- **What was wrong / what I changed:** the save error was not rendered on the dictionary screen; the agent fixed it after the failing client test showed it.
- **What I learned:** Red output must be captured before implementation or the TDD claim is not evidence.

### 2026-12-03 – Lab05 automations and Feature 4 (Tech Lead draft)
- **Goal:** automate the PR write-up and pre-PR review, then build Quick Quiz with them.
- **Key prompt(s):** "Create a project slash command that writes a PR description from the real diff and PRD story; create a read-only code-reviewer subagent."
- **What the agent did:** added `.claude/commands/pr-description.md`, `.claude/agents/code-reviewer.md`, `.mcp.json` and `docs/automations.md`; implemented the quiz API and client.
- **What I checked:** read both automation files for tool permissions (reviewer has no Write/Edit); ran `npm test`, builds and lint.
- **What was wrong / what I changed:** the first quiz built on the client invented options like "Đáp án 3"; replaced with questions generated only from saved meanings on the server.
- **What I learned:** An automation is only safe when its allowed tools are explicit.

### 2026-12-03 – Lab06 UI integration (Tech Lead draft)
- **Goal:** pick one of two UI directions and ship it without touching the backend.
- **Key prompt(s):** "Build both a list and a card layout, choose by PRD user flow, then integrate with the real API."
- **What the agent did:** added `ui/option-a-list.html`, `ui/option-b-cards.html`, `client/src/styles/tokens.css`, `app.css`, and rewrote the App markup with class names.
- **What I checked:** viewed all screenshots, read the diff for server changes (none), ran tests and E2E.
- **What was wrong / what I changed:** the active nav tab became invisible on hover; the agent found it in a screenshot and fixed the hover selector.
- **What I learned:** A screenshot catches styling bugs that unit tests never will.

### 2026-12-03 – Lab07 security triage (Tech Lead draft)
- **Goal:** find real security issues, not invent them, and keep the fixes small.
- **Key prompt(s):** "Review this repo for injection, access control, secrets, CORS, validation and verbose errors; do not change code yet."
- **What the agent did:** reported open CORS, unbounded zod strings, a fetch without timeout and Express' HTML stack-trace response; then fixed each at the root cause.
- **What I checked:** read every diff, confirmed the CORS callback form, ran 37 server tests including 6 new security tests.
- **What was wrong / what I changed:** `cors({ origin: allowedOrigins })` still allowed origin-less requests, so the callback form was required.
- **What I learned:** An AI security review produces candidates; only a reproduced behaviour is a finding.

### 2026-12-03 – Lab08 review and debugging (Tech Lead draft)
- **Goal:** run a real review comparison and fix the seeded bug-hunt app.
- **Key prompt(s):** "Review the Lab07 diff the way the lab prompt says; then use reproduce → isolate → hypothesise → fix → regression test on the bug-hunt demo."
- **What the agent did:** wrote `docs/review-comparison.md`, `docs/bug-hunt.md`, fixed all five bugs in `bug-hunt-solved/`, and fixed the duplicate-answer scoring bug it found in review.
- **What I checked:** red run against the original source (8/9 failed), green run (12/12), full suite (38 server + 11 client).
- **What was wrong / what I changed:** the agent's first hypothesis for bug 3 blamed the loose `==`; the real cause was `Boolean("false") === true`.
- **What I learned:** Fixing a symptom before proving the cause wastes a pass.

### 2026-12-03 – Lab09 production preparation (Tech Lead draft)
- **Goal:** make the app deployable without changing the single-user behaviour.
- **Key prompt(s):** "Switch Prisma to PostgreSQL for production while keeping SQLite for tests, add /health and JSON logs, and prepare deploy configs."
- **What the agent did:** separate `server/prisma/postgres/` schema and migration, fail-fast config, request-id logging, health check, `render.yaml`, `client/vercel.json`, `VITE_API_URL`.
- **What I checked:** ran the built server and captured five real log lines; tested health OK and 503; ran 52 tests, both builds and lint.
- **What was wrong / what I changed:** the first log capture showed `"path":"/"` for mounted routes; the path is now captured before routing from `req.originalUrl`.
- **What I learned:** Logs must be read, not just emitted; the first capture exposed their own bug.

## Final reflection – Tiến Duy (draft, needs my confirmation)
- **What I learned about working with AI:** the agent is excellent at turning a clear acceptance
  criterion into working code, and unreliable at deciding whether the result is correct. Every
  session ended with me running something — a test, a build, a real request — before believing it.
- **Where AI helped most:** scaffolding the test setup, splitting the SQLite and PostgreSQL schemas,
  and writing the long documentation drafts from the real diffs.
- **One AI mistake I caught:** it reported that the Lab 09 request logs were fine; opening the log
  file showed `"path":"/"` on every route. Capturing `req.originalUrl` before routing fixed it.
- **How I checked:** read the actual output, not the summary; reran the affected test after each fix.
- **When I trust it / when I do not:** I trust it for mechanical, verifiable work with a command that
  proves it. I do not trust its root-cause explanations or any "done" claim without evidence.
