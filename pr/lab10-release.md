# PR – Lab 10: Demo Day & v1.0 release

## What and why
Finalises the submission: final report, five reflection drafts, the 7-minute demo script with Q&A
and the backup-video plan, a README that states the real deployment status, and the `v1.0` tag on
this commit.

## What changed
- `docs/final-report.md` (≤ 6 pages) following `Final_Report_template.md`.
- `docs/demo-day-script.md`: timed 7-minute script, per-owner Q&A and the backup video shot list.
- Final reflections appended to all five engineering logs.
- `docs/demo-day.pdf` (8 slides) carried over from Lab 09.
- `Session10/Lab10/` snapshot and the Drive package.

## Verified for this release
- `npm test`: 41 server + 11 client tests pass.
- `npm run test:e2e`: the create → see → delete flow passes against `e2e.db`.
- `npm run build --workspace=server`, `--workspace=client`, `npm run lint`: pass.
- No `.env`, database file or build output is committed.

## Not verified
- **No deployment:** no public frontend/backend URL, no live `/health`, no phone test.
- The incident drill has not run; the postmortem is a template.
- No backup video has been recorded; the shot list is ready.
- No cross-team PR review and no real MVP feedback; both documents mark the gap.
- The GitHub Actions workflow has never run (nothing is pushed), and Semgrep is not runnable here.

## Release
- Tag: `v1.0` on the `feature/session10-lab10` commit (local only).
- Branch: `feature/session10-lab10`
