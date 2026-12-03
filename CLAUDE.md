# Nihongo Quick

Japanese vocabulary learning app. Full spec: `docs/PRD.md`.

## Tech stack
- Frontend: React + Vite + TypeScript (`/client`)
- Backend: Node.js + Express + TypeScript (`/server`)
- Database: Prisma ORM, SQLite locally (`server/prisma/schema.prisma`)
- Tests: Vitest (unit), Supertest (API)

## Commands
```bash
npm install            # install all workspaces
npm run dev            # start client (5173) + server (3000)
npm test               # unit + API tests
npm run lint           # ESLint
cd server && npx prisma migrate dev  # apply DB schema changes
```

## Project structure
- `server/src/routes/` – one router per resource
- `server/src/services/` – business logic (no Express objects here)
- `client/src/pages/`, `client/src/components/`
- `docs/` – PRD, API notes, reports

## Conventions
- TypeScript strict mode; no `any` unless explained in a comment.
- Validate every request body with zod in the route.
- Return errors as `{ "error": "<message>" }` with a correct HTTP status.
- Name files in kebab-case; React components in PascalCase.

## Workflow rules for the agent
- For any change bigger than one file: **propose a plan first** and wait for approval.
- Write or update tests with every feature; run `npm test` before saying you are done.
- Never commit directly to `main`; never run `git push --force`.
- Never read, print or commit `.env` files or secrets.
- If something is unclear in the PRD, ask instead of guessing.
- Giữ thay đổi nhỏ: một user story một branch một PR; không thêm thư viện không cần thiết.
