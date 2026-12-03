# LAB07 – Submission Guide

## 1. Lab goal (from Lab07_Secure_AI_Code.md)

Run SAST and dependency scans, triage the findings, fix at least three real issues at the root
cause, add security checks to CI, and add security rules to `CLAUDE.md`.

## 2. Original deliverables

| Deliverable | Evidence |
|---|---|
| Security report with triage table and ≥ 3 fixes | `docs/security-report.md` |
| Fix PR(s) with tests | GitHub |
| Security scan in CI | workflow file + Actions run |
| Security rules in CLAUDE.md | `CLAUDE.md` |

## 3. What the team has done

- Triaged `npm audit` (6 before, 5 dev-only after, 0 production) and a manual review.
- Fixed four verified issues: open CORS, unbounded input, no upstream timeout, stack-trace error
  response; plus the zod advisory.
- Added 6 regression tests.
- Added a Semgrep `security` job and an `npm audit --omit=dev` step to CI.
- Added a Security rules section to `CLAUDE.md`.

## 4. Files to upload to Google Drive (this folder)

```
LAB07/
├── lab07-submission-guide.md
├── GitHub.md
├── CLAUDE.md
├── docs/security-report.md
├── ci/ci.yml
├── tests/security.test.ts
├── pr/lab07-security.md
├── logs/ (5 member logs)
└── exit-tickets/ (5 files)
```

## 5. GitHub branch

`feature/session07-lab07` (local only, not pushed).

## 6. Pull request

Security fix PR required: `pr/lab07-security.md`. No PR URL exists yet.

## 7. Real evidence

- 37 server tests pass, including 6 security regression tests.
- `npm audit --omit=dev` → 0 vulnerabilities (real output).
- Diffs and verification steps are in `docs/security-report.md`.

## 8. Remaining checks / confirmations

- **Semgrep could not run on this machine.** The package installed but there is no runnable CLI,
  no Docker and no WSL. The report says so; the CI job is the first real Semgrep run.
- No GitHub Actions run yet, so the security job is unverified.
- The two dev-only critical advisories (vitest/tinypool) are accepted for now with a planned
  Vite/Vitest upgrade; this is a decision, not a false positive.
- Prompt-injection demo: treated as untrusted data; no hidden instruction was followed.

## 9. Exit tickets (LMS)

Five files: each member's 1-minute "most dangerous finding" summary.

## 10. PowerShell push command

```powershell
git push -u origin feature/session07-lab07
```
