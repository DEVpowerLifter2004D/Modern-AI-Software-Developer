# Nihongo Quick – Final Report

**Course:** Modern AI Software Developer · **Team:** Tiến Duy, Thanh Nguyên, Quang Anh, Văn Thành, Ngọc An

## 1. Problem and target users

A beginner learning Japanese has to search a dictionary site, copy the word somewhere, then
invent a way to test themselves later. Nihongo Quick puts the three steps in one small web app:
look a word up, keep it in a personal vocabulary list, and review it with a quick quiz. The
intended user is a single learner on their own laptop; there is no account, sharing or sync — the
PRD explicitly treats the app as single-user. This is a three-day course project, not a product;
the user hypothesis comes from the team's own experience and has **not** been validated with
outside interviews.

## 2. Solution

Three screens:

- **Dictionary** – searches Jisho through the backend, shows the Japanese word, reading and English
  meanings, and lets the user save one result.
- **Vocabulary** – list, create, edit, delete and search the saved words.
- **Quick Quiz** – question from the saved words only, four choices, immediate score and the
  correct answer.

Main flow: search → pick a result → save → find it in the list → quiz it.

## 3. Architecture

```
React + Vite + TS (client)  →  Express + TS (server)  →  Prisma  →  SQLite (dev/test)
                                        ↓                    ↘  PostgreSQL (deploy, Neon)
                                   Jisho API (5 s timeout)
```

- Client: React 18, Vite, TypeScript, one `App.tsx` screen switcher, design tokens in
  `client/src/styles/`.
- Server: Express, zod validation, CORS limited to `CLIENT_URL`, JSON request logs, `/health`.
- Data: `server/prisma/schema.prisma` (SQLite, dev/test) and `server/prisma/postgres/schema.prisma`
  (PostgreSQL, deploy) with separate migrations.
- Tests: Vitest + Supertest + React Testing Library + Playwright.

Deliberately absent: auth, payments, Redis, queues, Docker, microservices, layered architecture.

## 4. How AI was used

Every session followed the same loop: read the lab, write a short prompt with the acceptance
criteria, let the agent change the code, then **check the result** with a command, a test or a
screenshot, and fix what was wrong. `CLAUDE.md` carries the rules the agent must follow; the
engineering logs record what each member did and what the agent got wrong.

Automations (Lab 05): `/pr-description` builds a PR body from the diff, and a read-only
`code-reviewer` subagent classifies findings. Both are used manually, not in CI.

## 5. Sessions

| Session | What was built |
|---|---|
| 01–03 | Team board, problem statement, PRD (6 Must stories), CLAUDE.md, CRUD, dictionary proxy, saved-word search |
| 04 | Vitest/Supertest/RTL/Playwright setup, separate test DB, test-first US-03, 38 server + 11 client tests, CI |
| 05 | `/pr-description` command, `code-reviewer` subagent, `.mcp.json`, Quick Quiz |
| 06 | Design tokens, card UI, two prototypes, 8 screenshots, a11y fixes, role rotation |
| 07 | CORS allow-list, zod limits, 16 kb body cap, Jisho timeout, safe error handler, 6 security tests |
| 08 | AI vs human review comparison, seeded bug hunt (5/5), 9 regression tests, duplicate-id fix |
| 09 | PostgreSQL schema + migration, fail-fast config, `/health`, JSON logs, runbook, postmortem drill template, 8-slide deck |
| 10 | Final report, reflections, demo script, release tag |

## 6. Agent mistakes and how they were handled

1. **Quiz filter bug.** The agent blamed `==` for `?done=false` returning nothing; the real cause
   was `Boolean("false") === true`. The fix parses the string, and the hypothesis is recorded in
   `docs/bug-hunt.md` as a wrong guess.
2. **Logs with the wrong path.** The first Lab 09 log capture showed `"path":"/"` for every route,
   because `req.path` was read after Express rewrote `req.url`. Paths are now captured from
   `req.originalUrl`; the second capture in `docs/structured-logs.txt` proves it.
3. **A test broken by an added field.** Adding `requestId` to error responses broke an exact
   `toEqual` assertion; the test moved to `toMatchObject` instead of dropping the check.
4. **Missing US-04 in the Lab 03 baseline.** The claim "integrated" was not true for saved-word
   search; it was implemented and tested in Lab 04 rather than hidden.

## 7. Testing and CI

- 52 unit/API tests (41 server, 11 client) and 1 Playwright E2E flow (create → see → delete).
- `npm test` runs server then client; `npm run test:e2e` starts a real server against `e2e.db`.
- CI (`.github/workflows/ci.yml`): install, lint, tests, `npm audit --omit=dev`, Playwright, Semgrep.
- Weak test found and fixed: a test asserted only that a list rendered, not that the saved word
  appeared; it now checks the word text.
- **Not verified:** the workflow has never run on GitHub (nothing is pushed), and Semgrep cannot run
  on this Windows machine (no CLI entry point, no Docker/WSL) — the CI job is prepared, not proven.

## 8. Security

Real fixes, all in `docs/security-report.md`: CORS allow-list from `CLIENT_URL`; zod max lengths
plus a 16 kb body limit; a 5-second Jisho timeout with an abort signal; a JSON error handler that
returns a message and request id but never a stack; zod upgraded to v4 for the bundled advisory;
`npm audit --omit=dev` reports 0. Authentication, password storage and ownership checks are out of
scope for a single-user app, and the report says so instead of inventing findings.

## 9. Deployment and operations

`render.yaml`, `client/vercel.json`, `.env.example`, the PostgreSQL migration, `/health` (503 when
the database is down) and JSON request logs are prepared. `docs/runbook.md` lists the exact Neon,
Render and Vercel values, the rollback path and known alerts. **Nothing is deployed:** there is no
public URL, no live health check and no phone test. The incident drill has not run, so
`docs/postmortem-drill.md` is a template with a collection procedure, not a fabricated incident.

## 10. Contributions

| Member | Main work | Evidence |
|---|---|---|
| Tiến Duy | Integration, Git and branch topology, test-first commit, release prep | commits, `logs/tien-duy.md` |
| Thanh Nguyên | PRD, acceptance criteria, scope/release checks | `docs/PRD.md`, logs |
| Quang Anh | Backend, validation, PostgreSQL schema, deploy config, runbook | `server/`, `render.yaml`, logs |
| Văn Thành | UI, tokens, review, client API base | `client/src/`, `docs/ui/`, logs |
| Ngọc An | Test suites, bug hunt, health tests, docs | `server/tests/`, `docs/bug-hunt.md`, logs |

These are drafts based on real commits and files; each member must confirm their own entry.

## 11. Lessons

- The agent is fast at scaffolding and weak at root-cause claims; a failing test is the arbiter.
- Verify with the running thing, not the summary: the log capture exposed its own bug.
- Small, boring architecture made every session cheaper — no session needed a new service.
- Test names and acceptance criteria are the best prompt: they say when the work is done.

## 12. Current limitations

- No deployment, so no public URLs and no production incident/postmortem.
- No real cross-team review, so `docs/review-comparison.md` has AI findings but no human data.
- No app-generator prototypes (v0/Bolt/Lovable were unavailable); local HTML prototypes instead.
- No real MVP feedback, no backup demo recording, no Lighthouse or Semgrep run.
- Two dev-only Vite/Vitest advisories remain; fixing them needs a major upgrade.
