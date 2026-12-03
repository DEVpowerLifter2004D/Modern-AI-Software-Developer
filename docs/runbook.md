# Runbook – Nihongo Quick

## Service overview

- Frontend URL: **not deployed yet** (Vercel project pending)
- Backend URL: **not deployed yet** (Render service pending)
- Health check: `GET /health` → `{ "status": "ok", "db": "ok" }`, HTTP 503 when the database is
  unreachable
- Hosting: Vercel (static client) + Render (Node API), free tier
- Database: Neon PostgreSQL (free tier)
- Owners: Security & DevOps lead (Quang Anh), Tech Lead (Thanh Nguyên after rotation)

## Run locally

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

- Client: http://localhost:5173
- API: http://localhost:3000
- Tests use their own databases (`prisma/test.db`, `prisma/e2e.db`); never point them at `dev.db`.

## Environment variables

| Name | Where set | Purpose | Example (not a secret) |
|---|---|---|---|
| `DATABASE_URL` | Render env; `server/.env` locally | Prisma connection string | `postgresql://user:pass@host/db?sslmode=require` |
| `PORT` | Render (auto) | Port the API listens on | `3000` |
| `CLIENT_URL` | Render env | Allowed browser origin(s), comma-separated | `https://your-app.vercel.app` |
| `VITE_API_URL` | Vercel env | Backend URL baked into the client build | `https://your-api.onrender.com` |
| `NODE_ENV` | Render env | Enables production behaviour | `production` |

The server **fails fast** at startup if `DATABASE_URL` is missing
(`server/src/config.ts` prints which variable is missing and exits 1).

Never commit real values. `.env` and `.env.local` are ignored.

## Deploy

1. **Database (Neon):** create a free project, copy the pooled PostgreSQL connection string.
   Nothing else to run: the Render build applies the migration below.
2. **Backend (Render):** New → Web Service → connect the repository.
   - Root directory: repository root (`.`)
   - Build command:
     `npm ci && npm run build --workspace=server && npx prisma generate --schema server/prisma/postgres/schema.prisma && npx prisma migrate deploy --schema server/prisma/postgres/schema.prisma`
   - Start command: `node server/dist/index.js`
   - Health check path: `/health`
   - Environment: `DATABASE_URL`, `CLIENT_URL`, `NODE_ENV=production`
   `render.yaml` contains the same configuration.
3. **Frontend (Vercel):** Import → root directory `client/` → framework Vite →
   `VITE_API_URL=https://<render-service>.onrender.com`.
4. Check the deploy: open `https://<render-service>/health` and the Vercel URL, then run
   Dictionary → Vocabulary → Quiz.
5. Update `CLIENT_URL` on Render with the final Vercel URL and redeploy if it changed.

Maintenance: `npx prisma migrate deploy --schema server/prisma/postgres/schema.prisma` runs on
every Render build; new migrations go in `server/prisma/postgres/migrations/`.

## Roll back

1. Render → the service → *Deploys* → pick the last healthy deploy → **Redeploy**.
2. Vercel → *Deployments* → previous deployment → **Promote to Production**.
3. Database: migrations are additive. If a schema change must be undone, write a new migration;
   never edit an applied migration.

## Logs and monitoring

- Render log viewer: one JSON line per request with `method`, `path`, `status`, `durationMs`,
  `requestId`; errors are `"level":50` with a server-only stack trace.
- Filter errors: search for `"level":50`.
- The client receives `{ "error": "...", "requestId": "..." }`; use that id to find the log line.
- `X-Request-Id` is also returned in the response header.

## Known issues / common alerts

| Symptom | Likely cause | First action |
|---|---|---|
| Health returns 503 | Database down, wrong `DATABASE_URL`, or Neon project paused | Open `GET /health`, check Render env, wake the Neon project |
| 500 on every API call | Migration not applied after a schema change | Check the Render build log for `prisma migrate deploy` |
| CORS error in the browser | `CLIENT_URL` does not match the Vercel origin | Update `CLIENT_URL` and redeploy |
| First request takes 30–60 s | Free tier sleeping | Open the app a few minutes before a demo |
| Dictionary search 502 | Jisho down or slow (> 5 s timeout) | Check Jisho manually; the timeout is intentional |
| Frontend calls localhost in production | `VITE_API_URL` missing at build time | Set it in Vercel and redeploy |

## Not yet verified

No public URL exists. Nothing in this runbook has been exercised against a real deployment; the
steps are prepared from the configuration in this repository.
