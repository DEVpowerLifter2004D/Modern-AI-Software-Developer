# LAB09 – Submission Guide

## 1. Lab goal (from Lab09_Deploy_and_Operate.md)

Separate configuration from code, deploy the frontend and backend with managed PostgreSQL, add
structured logging and `/health`, and document operations with a runbook and a postmortem.

## 2. Original deliverables – M3

| Deliverable | Evidence |
|---|---|
| Public frontend + backend URLs in README | README |
| `/health` endpoint and structured logs | code + log screenshot/paste |
| Runbook | `docs/runbook.md` |
| Postmortem of the drill | `docs/postmortem-drill.md` |
| All Must stories done; open bugs triaged | GitHub issues |
| Demo Day slides (max 8) | `docs/demo-day.pdf` |

## 3. What the team has done

- PostgreSQL schema + initial PostgreSQL migration (`server/prisma/postgres/`); SQLite kept for
  local development and tests.
- Fail-fast startup for `DATABASE_URL`.
- `/health` that runs `SELECT 1` and returns 503 when the database is unavailable.
- JSON request logs with method, path, status, duration and request id; error `requestId` returned
  to the client; stack traces stay on the server.
- Real log capture in `docs/structured-logs.txt` from a running build.
- `render.yaml`, `client/vercel.json`, `VITE_API_URL` support, updated `.env.example`.
- `docs/runbook.md` and `docs/postmortem-drill.md`.
- `docs/demo-day.pdf` (8 slides).

## 4. Files to upload to Google Drive (this folder)

```
LAB09/
├── lab09-submission-guide.md
├── GitHub.md
├── README.md
├── docs/runbook.md
├── docs/postmortem-drill.md
├── docs/structured-logs.txt
├── docs/demo-day.pdf
├── deploy/render.yaml
├── deploy/vercel.json
├── deploy/postgres-schema.prisma
├── deploy/postgres-migration.sql
├── tests/health.test.ts
├── pr/lab09-deploy.md
├── logs/ (5 member logs)
└── exit-tickets/ (5 files)
```

## 5. GitHub branch

`feature/session09-lab09` (local only, not pushed).

## 6. Pull request

Deployment PR: `pr/lab09-deploy.md`. No PR URL exists yet.

## 7. Real evidence

- `docs/structured-logs.txt`: five real log lines from a running server.
- `/health` returned `{"status":"ok","db":"ok"}`; 503 path covered by a unit test.
- 52 tests pass (41 server + 11 client).

## 8. Remaining checks / confirmations

- **Not deployed.** No URLs exist; README says so. The dashboard values are ready in
  `docs/runbook.md`.
- **Incident drill not run**; the postmortem is a template and says so.
- Phone check must be done by a team member after deployment.
- Demo Day slides exist but the team has not reviewed them.

## 9. Exit tickets (LMS)

Five files: each member's part in the Demo Day run-sheet and the backup plan.

## 10. PowerShell push command

```powershell
git push -u origin feature/session09-lab09
```
