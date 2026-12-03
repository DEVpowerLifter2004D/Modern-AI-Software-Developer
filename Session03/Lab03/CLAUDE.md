# CLAUDE.md

## Project
Nihongo Quick is a Japanese vocabulary learning app. Product notes are in `docs/`; a reviewed PRD is still needed.

## Stack
- Client: React, Vite, TypeScript (`client/`)
- Server: Express, TypeScript (`server/`)
- Database: Prisma with SQLite (`server/prisma/schema.prisma`)
- Request validation: zod

## Commands
Run from the repository root unless noted:

```powershell
npm install
npm run dev
npm test
npm run build --workspace=server
npm run build --workspace=client
```

For database setup, copy `.env.example` to `server/.env`, then run `npx prisma migrate dev` and `npx prisma generate` from `server/`. `npm run lint` is not configured.

## Project structure
- `client/src/` — React app
- `server/src/` — Express API, routes, and Prisma client
- `server/prisma/` — schema and committed migrations
- `docs/` — project notes and specifications

## Conventions
- Keep TypeScript strict and validate request bodies with zod.
- Return API errors as JSON with an appropriate HTTP status.
- Call external dictionary APIs through the backend with explicit `User-Agent` and `Accept` headers; reject non-JSON upstream responses.
- Keep changes within the requested scope; do not add dependencies or product features without a requirement.
- Propose a plan before changes spanning multiple files.

## Git and safety
- Work on a feature branch and open a pull request; never commit directly to `main` or force-push.
- Never read or commit `.env` files, secrets, or local SQLite databases.
- Review the diff and report only checks actually performed.
- Keep one user story per branch and pull request.
