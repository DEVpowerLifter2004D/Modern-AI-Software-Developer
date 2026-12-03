# Nihongo Quick

Japanese vocabulary app with a React + Vite + TypeScript client and an Express + TypeScript API. Vocabulary is stored in SQLite through Prisma; dictionary search is proxied by the API to Jisho.

## Requirements

- Node.js 20 or later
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

The server reads `server/.env`. The example sets `DATABASE_URL="file:./dev.db"`; Prisma resolves this SQLite path relative to `server/prisma/schema.prisma`, so the local database is `server/prisma/dev.db`. The `New-Item` step creates the empty SQLite file for a clean first migration.

- Client: http://localhost:5173
- API: http://localhost:3000

## Build and test commands

```powershell
npm run build --workspace=server
npm run build --workspace=client
npm test
```

`npm test` runs the server Vitest script. No lint script is currently configured.

## Database changes

Update `server/prisma/schema.prisma`, then run `npx prisma migrate dev --name <change>` from `server/`. Commit migration SQL files; do not commit the local SQLite database.
