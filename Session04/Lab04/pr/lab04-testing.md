# PR – Lab 04: Testing with AI (Feature 3 / US-03 test-first)

Closes US-03 acceptance criteria in `docs/PRD.md`.

## What changed

- `server/src/app.ts` exports the Express app; `server/src/index.ts` only loads config and listens.
- Vitest + Supertest API tests (`server/tests/`), Vitest + React Testing Library component tests (`client/src/`), one Playwright E2E flow (`e2e/vocab.spec.ts`).
- Isolated test databases: `server/prisma/test.db` and `server/prisma/e2e.db`, never `dev.db`.
- US-03: `client/src/lib/vocab.ts` refuses a dictionary result with no English definition and names the missing value; the vocabulary screen shows the message.
- US-04: saved-vocabulary filter by word, reading or meaning (completed here because the integrated Lab 03 baseline did not include it).
- Inputs now have real labels, so keyboard users and role/label locators work.
- CI workflow at `.github/workflows/ci.yml`.

## Test-first evidence

| Step | Commit | Result |
|---|---|---|
| Acceptance tests only | `dadbf48` | Red: `Failed to load url ../src/app.js`, feature absent |
| Implementation | next commit | Green |

Test files were not modified to pass. The one post-red test edit was the weak-test fix.

## Weak test found and fixed

`PUT /api/vocab/:id` invalid-body test asserted only `res.status === 400`. It now asserts the JSON error body and reads the entry back to prove it was not changed. A status-only assertion can pass on an endpoint that returns 400 for the wrong reason or has already damaged the row.

## How it was tested

- `npm test` → server 23 passing, client 10 passing (33 total).
- `npm run test:e2e` → 1 passing (create → see in list → delete).
- `npm run lint` → clean.
- `npm run build --workspace=server` and `--workspace=client` → clean.

## Not verified

- No GitHub Actions run exists yet (branch not pushed). The required CI check still has to be enabled in GitHub → Settings → Branches.
- Human-authored test confirmation: the tests were written by the agent from the PRD criteria. The team must review them and confirm that a person owns each acceptance criterion before claiming the "human writes tests" part of the rubric.
