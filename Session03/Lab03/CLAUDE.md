# CLAUDE.md

## Project
Nihongo Quick is a single-user Japanese–English dictionary, vocabulary CRUD, and quiz app. Product requirements: `docs/PRD.md` (team review pending).

## Stack
- Client: React, Vite, TypeScript (`client/`)
- Server: Node.js, Express, TypeScript (`server/`)
- Persistence: Prisma ORM with SQLite (`server/prisma/schema.prisma`)
- Validation: zod

## Commands
Run from the repository root unless noted:

```powershell
npm install
npm run dev
npm test
npm run lint
npm run build --workspace=server
npm run build --workspace=client
```

Database setup: copy `.env.example` to `server/.env`; from `server/`, create `prisma/dev.db`, then run `npx prisma migrate dev` and `npx prisma generate`.

## Project structure
- `client/src/` — React app
- `server/src/` — Express API, routes, Prisma client, validation, and unit tests
- `server/prisma/` — Prisma schema and committed migrations
- `docs/` — problem statement and PRD
- `logs/` — individual AI Engineering Logs

## Coding and workflow rules
- Keep TypeScript strict; validate request bodies with zod and return JSON errors with the correct status.
- Implement only requested requirements. Do not add unrelated features or dependencies.
- Plan before implementation and verify each acceptance criterion; review the diff after each small change.
- Use one user story per feature branch and pull request.
- Never commit directly to `main` or force-push.
- Never read, expose, or commit `.env` files, secrets, or local SQLite databases.
- Use the Prisma client default export from `server/src/lib/prisma.ts`.
- Route dictionary calls through the backend. Keep the frontend query parameter `q` aligned with the API; send Jisho `User-Agent` and `Accept` headers, check upstream status/content type, and do not parse HTML as JSON.
- Before mapping a third-party API response, inspect a real JSON sample and model its nested fields; do not assume fields such as `word` and `reading` are top-level.
- Use imports that match the project TypeScript/Vite module resolution; do not add `.tsx` to extensionless source imports.
- Report only tests, reviews, and manual checks that actually occurred.
