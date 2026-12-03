# LAB10 – Submission Guide

## 1. Lab goal (Lab10_Demo_Day.md)

Ship the final product, present it in 7 minutes, and submit the final report, slides, five
engineering logs with reflections, and the release.

## 2. Original deliverables

| Deliverable | Where |
|---|---|
| Working final product | repository root (`client/`, `server/`) |
| Final report, max 6 pages | `docs/final-report.md` |
| Demo Day slides, max 8 | `docs/demo-day.pdf` |
| Five engineering logs with final reflection | `logs/*.md` |
| Release tag `v1.0` | local Git tag on this branch |
| Public URLs | README (still pending — not deployed) |

## 3. What the team has done

- Final report written from real sessions, commits, tests and logs, with limitations stated.
- 8-slide deck generated from `ui/demo-day.html` with Playwright (rendered PDF in `docs/`).
- 7-minute script, per-owner Q&A and the backup-video shot list (`docs/demo-day-script.md`).
- Reflection drafts appended to all five logs (each member must read and confirm).
- Final verification on this commit: 41 server + 11 client tests, 1 Playwright E2E flow, both
  builds and lint pass.
- Tag `v1.0` created on the final commit (local only, not pushed).

## 4. Files to upload to Google Drive (this folder)

```
LAB10/
├── lab10-submission-guide.md
├── GitHub.md
├── links.md
├── final-report.md
├── demo-day.pdf
├── demo-day-script.md
├── logs/ (5 files with the final reflection)
├── logs/reflections-summary.md
└── exit-tickets/ (5 per-member tickets + the team run-sheet)
```

## 5. GitHub branch

`feature/session10-lab10`; release tag `v1.0` on its final commit (local only).

## 6. Pull request

`pr/lab10-release.md`. No PR URL exists because nothing has been pushed.

## 7. Real evidence

- 52 tests + 1 E2E flow pass on this commit (`npm test`, `npm run test:e2e`).
- Screenshots of the running app in `docs/ui/` (8 files).
- Real server log lines in `docs/structured-logs.txt`.

## 8. Remaining checks / confirmations

- **No deployment and no public URLs**; `links.md` is a template to fill after deploying.
- **No backup video recorded**; the shot list is ready.
- Each member must read and confirm their own reflection; the drafts are not signed by them.
- Peer evaluation is completed individually on the LMS — not done here.

## 9. Exit tickets

`exit-tickets/lab09-run-sheet.md` (team run-sheet) and the five per-member tickets in
`exit-tickets/lab09-*.md`.

## 10. PowerShell push commands

```powershell
git push -u origin feature/session10-lab10
git push origin v1.0
```
