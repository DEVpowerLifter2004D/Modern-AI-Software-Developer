# PR – Lab 09: Deploy & Operate (M3 release candidate)

## What & why
Prepares the app for a free-tier deployment: PostgreSQL schema and migration, environment
configuration with fail-fast startup, a database-aware health check, structured JSON logs, and
the operations documents.

## What changed
- `server/prisma/postgres/`: PostgreSQL schema and an initial PostgreSQL migration (the SQLite
  schema and tests are unchanged).
- `server/src/config.ts`: exits with a clear message when `DATABASE_URL` is missing.
- `server/src/app.ts`: request id + JSON request logs (`method`, `path`, `status`, `durationMs`,
  `requestId`), `/health` running `SELECT 1` and returning 503 when the DB is down, error
  responses carry `requestId` and never a stack.
- `server/src/lib/logger.ts`: minimal JSON logger, silent under `NODE_ENV=test`.
- `client/src/lib/api.ts` + `VITE_API_URL`: the built client can target the Render backend.
- `render.yaml`, `client/vercel.json`, updated `.env.example`.
- `docs/runbook.md`, `docs/postmortem-drill.md`, `docs/structured-logs.txt`, `docs/demo-day.pdf`.

## Real evidence
- `docs/structured-logs.txt` is captured from a running `node server/dist/index.js`:
  five request lines with real durations and request ids, plus the startup line.
- `GET /health` returned `{"status":"ok","db":"ok"}` in that run.
- A malformed body returned `{"error":"Yêu cầu không hợp lệ","requestId":"..."}`.

## Bug found while capturing the logs
The first capture logged `"path":"/"` for every mounted route, because Express rewrites `req.url`
during routing and the logger read `req.path` in the `finish` callback. The path is now captured
from `req.originalUrl` before routing; the second capture shows the real paths.

## How it was tested
- `npm test`: server 41 (including 3 new health/request-id tests), client 11.
- `npm run build --workspace=server`, `--workspace=client`: pass.
- `npm run lint`: pass.

## Not verified
- **Nothing is deployed.** No Neon, Render or Vercel project was created, so there is no public
  URL, no live `/health`, and no phone check. `docs/runbook.md` gives the exact dashboard values.
- The incident drill has not run; `docs/postmortem-drill.md` is a template, not an incident.
- `docs/demo-day.pdf` is generated (8 slides) but has not been reviewed by the team.
