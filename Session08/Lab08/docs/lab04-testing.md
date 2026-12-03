# Lab 04 – Testing with AI (evidence notes)

## Setup

| Area | Tool | Where |
|---|---|---|
| Unit (server) | Vitest | `server/src/**/*.test.ts` |
| API | Vitest + Supertest | `server/tests/*.test.ts` |
| Unit/component (client) | Vitest + React Testing Library + jsdom | `client/src/**/*.test.ts(x)` |
| E2E | Playwright (Chromium) | `e2e/vocab.spec.ts` |
| CI | GitHub Actions | `.github/workflows/ci.yml` |

`server/src/app.ts` exports the Express app without calling `listen`; `server/src/index.ts`
only loads configuration and listens. Tests import the app directly.

Test database: `server/tests/global-setup.ts` recreates `server/prisma/test.db` with
`prisma db push`, and `server/tests/setup.ts` sets `DATABASE_URL=file:./test.db` before the
Prisma client is imported. `server/prisma/dev.db` is never touched. Playwright uses
`server/prisma/e2e.db` through its own global setup.

## Red → green evidence (Feature 3, US-03)

| Step | Commit | Result |
|---|---|---|
| Acceptance tests written first | `dadbf48` `test: US-03 save-from-dictionary and API acceptance tests (failing)` | Server suite failed: `Failed to load url ../src/app.js` — the feature did not exist. |
| Implementation | see the commit after `dadbf48` | `npm test` green; E2E green. |

The acceptance tests were not edited to pass. The only test change after the red run was
the weak-test fix below, in an unrelated test.

## Test inventory (meaningful tests)

Server (23):
- `server/tests/vocab.test.ts` (13): create/persist, trim, empty word, whitespace-only word,
  missing meaning, list, unknown id 404, update, update 404, invalid update keeps the entry,
  delete 204, delete 404.
- `server/tests/dictionary.test.ts` (8): empty/whitespace/non-string `q` → 400, Jisho mapping
  (kana-only fallback), upstream headers, upstream 500 → 502, HTML response → 502,
  network error → 502.
- `server/src/lib/validation.test.ts` (2): optional reading, empty required fields.

Client (10):
- `client/src/lib/vocab.test.ts` (5): draft from a result, first meaning, missing meaning
  message, missing word message, blank meanings ignored.
- `client/src/App.test.tsx` (5): navigation, list rendering from the API, empty state,
  US-03 save guard (no POST, message shown), US-04 saved-vocabulary filter.

E2E (1): create a vocabulary entry → see it in the list → delete it (role/label locators).

## Weak test found and fixed

`PUT /api/vocab/:id › rejects an invalid body with 400` originally asserted only the status
code. A handler that returned 400 for any reason — or that had already corrupted the row —
would still pass. It was replaced with an assertion on the JSON error body plus a read-back
proving the stored entry is unchanged. After the change the test still passes, and it now
covers the behaviour the acceptance criterion actually requires.

## Commands

```powershell
npm test          # server + client
npm run test:e2e  # Playwright, starts both dev servers
npm run lint
npm run build --workspace=server
npm run build --workspace=client
```

## CI status

`.github/workflows/ci.yml` runs install → lint → unit/API tests → Playwright Chromium → E2E
on every pull request and on push to `main`. It has **not** been pushed, so no GitHub Actions
run exists yet. The required status check in GitHub → Settings → Branches must be enabled by
the team after the first push.
