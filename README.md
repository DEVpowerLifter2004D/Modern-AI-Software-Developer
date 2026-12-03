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

## Documentation

- `docs/PRD.md` – product requirements and acceptance criteria
- `docs/lab04-testing.md` – test setup, red/green evidence and the weak-test fix
- `docs/automations.md` – agent command, subagent and MCP configuration
- `docs/lab06-ui.md` – UI options, design tokens, accessibility and MVP checkpoint
- `docs/ui/` – UI option and final-app screenshots
