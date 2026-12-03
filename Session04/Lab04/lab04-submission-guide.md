# LAB04 – Submission Guide

## 1. Lab goal (from Lab04_Testing_with_AI.md)

Add unit, API and E2E tests, build Feature 3 test-first, find a weak test, and run everything in CI.

## 2. Original deliverables

| Deliverable | Evidence required |
|---|---|
| CI on every PR and green on `main` | Actions tab + required status check |
| ≥ 10 meaningful unit/API tests + 1 E2E | test files |
| Feature 3 built test-first | failing tests committed before the implementation |
| Weak test found and fixed | PR or Engineering Log |

## 3. What the team has done

- Vitest + Supertest server suite, Vitest + React Testing Library client suite, Playwright E2E.
- Separate SQLite databases for tests and E2E; the development database is untouched.
- US-03 implemented after failing acceptance tests (`dadbf48`), US-04 filter completed with tests.
- One weak test identified and strengthened.
- CI workflow added.

## 4. Files to upload to Google Drive (this folder)

```
LAB04/
├── lab04-submission-guide.md
├── GitHub.md
├── CLAUDE.md
├── docs/lab04-testing.md
├── docs/PRD.md
├── logs/ (5 member logs)
├── exit-tickets/ (5 files)
├── pr/lab04-testing.md
├── ci/ci.yml
└── test-output.txt
```

## 5. GitHub branch

`feature/session04-lab04` (local only, not pushed).

## 6. Pull request

Required: a PR for Feature 3 (US-03) built test-first. Description: `pr/lab04-testing.md`.
No PR URL exists yet.

## 7. Real evidence available

- Test counts: 23 server + 10 client + 1 E2E, all passing locally (`test-output.txt`).
- Red commit: `dadbf48`.
- Weak-test fix described in `docs/lab04-testing.md`.

## 8. Remaining checks / confirmations

- Push the branch, open the PR, wait for CI, then enable the required status check.
- Screenshot of the GitHub Actions run — not available until the branch is pushed.
- Each member must confirm their Engineering Log draft entry.
- The team must confirm who owns the human-authored tests; the current tests were written by the agent.

## 9. Exit tickets (LMS)

Five files in `exit-tickets/` — one per member. Each member submits the LMS quiz personally.

## 10. PowerShell push command

```powershell
git push -u origin feature/session04-lab04
```
