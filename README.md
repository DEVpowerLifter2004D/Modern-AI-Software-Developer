# Nihongo Quick

Single-user Japanese vocabulary app with Jisho dictionary search, vocabulary CRUD, and a Quick Quiz. The current source uses React, Vite, TypeScript, Express, Prisma, and SQLite.

## Requirements

- Node.js 22.13 or later
- npm

## Install and run (PowerShell)

From the project root:

```powershell
npm install
Copy-Item .env.example server/.env
Set-Location server
New-Item -ItemType File -Path prisma/dev.db -Force | Out-Null
npx prisma migrate dev
npx prisma generate
Set-Location ..
npm run dev
```

`server/.env` must contain `DATABASE_URL="file:./dev.db"`. Prisma resolves that path against `server/prisma/schema.prisma`, so the local database is `server/prisma/dev.db`. The empty file is ignored by Git. Do not put secrets in `.env.example`.

- Client: http://localhost:5173
- API: http://localhost:3000

## Build, test, and lint

```powershell
npm run build --workspace=server
npm run build --workspace=client
npm test
npm run lint
```

`npm test` runs the server Vitest tests. `npm run lint` runs ESLint over the client and server TypeScript source.

## Database changes

From `server/`, run `npx prisma migrate dev --name <change>` after editing `prisma/schema.prisma`. Keep migration SQL in Git; never commit local `.db` files.

## Manual vocabulary CRUD checklist

- [ ] Create a vocabulary entry and confirm it appears in the list.
- [ ] Reload the app and confirm the entry remains in SQLite.
- [ ] Open the entry by ID through `GET /api/vocab/:id`.
- [ ] Edit the entry and confirm the updated values appear after reload.
- [ ] Delete the entry and confirm it is absent after reload.
- [ ] Submit empty required fields and confirm HTTP 400 with `{ "error": "..." }`.

The teammate clone-and-run check required by Lab02 is still pending; record the teammate and actual result after it is performed.

## Team roles (rotation after Session 06 — for team confirmation)

| Member | Starting role | Role after Session 06 |
|---|---|---|
| Tiến Duy | Tech Lead | QA/Test Lead |
| Thanh Nguyên | Product/Spec Owner | Tech Lead |
| Quang Anh | Security & DevOps Lead | Product/Spec Owner |
| Văn Thành | Reviewer | Security & DevOps Lead |
| Ngọc An | QA/Test Lead | Reviewer |

These roles are a proposal for the team to confirm and update, not a record of confirmed agreement.

## Deployment (prepared, not deployed)

| Service | URL | Status |
|---|---|---|
| Frontend (Vercel) | _pending_ | not deployed |
| Backend (Render) | _pending_ | not deployed |
| Health check | `GET /health` | works locally; 503 when the database is down |
| Database | Neon PostgreSQL | configured in code, no project created |

The production schema is `server/prisma/postgres/schema.prisma` with its own migration; SQLite
is still used for local development and tests. Deployment steps, environment variables and the
rollback procedure are in `docs/runbook.md`. Do not add a URL here until it is verified working.

- Logs: one JSON line per request (`method`, `path`, `status`, `durationMs`, `requestId`).
- Sample log output: `docs/structured-logs.txt`.
- Demo Day slides: `docs/demo-day.pdf` (8 slides).

## Final submission

- Final report: `docs/final-report.md`
- Demo Day slides (8): `docs/demo-day.pdf`
- 7-minute demo script, Q&A and backup plan: `docs/demo-day-script.md`
- Engineering logs: `logs/` (five members, reflections are drafts until each confirms)
- Release: git tag `v1.0` on the `feature/session10-lab10` commit (local only)
- Live demo: **no public URL — the app is not deployed**

## Quality snapshot

- 52 unit/API tests (41 server, 11 client) and 1 Playwright E2E flow.
- `npm test`, `npm run test:e2e`, both builds and `npm run lint` pass on the release commit.
- Security fixes and triage: `docs/security-report.md`; seeded bug hunt: `docs/bug-hunt.md`.

## Documentation

- `docs/PRD.md` – product requirements and acceptance criteria
- `docs/lab04-testing.md` – test setup, red/green evidence and the weak-test fix
- `docs/automations.md` – agent command, subagent and MCP configuration
- `docs/lab06-ui.md` – UI options, design tokens, accessibility and MVP checkpoint
- `docs/ui/` – UI option and final-app screenshots
- `docs/security-report.md` – security triage and fixes
- `docs/review-comparison.md` – human vs AI review study
- `docs/bug-hunt.md` – seeded bug-hunt fixes
- `docs/runbook.md` – operations runbook
- `docs/postmortem-drill.md` – incident-drill template (drill not run)
