# PR – Lab 07: Secure AI Code

## What & why
Fixes four verified security issues found by reviewing this repository: open CORS, unbounded
input, a missing upstream timeout, and stack traces in error responses. Also upgrades zod past a
published advisory.

## What changed
- `server/src/app.ts`: CORS restricted to `CLIENT_URL` (default `http://localhost:5173`), JSON body
  capped at 16 kB, JSON error handler that never returns a stack trace.
- `server/src/lib/validation.ts`: max lengths for word/reading/meaning and quiz answers.
- `server/src/lib/dictionary.ts`: 5 s `AbortSignal.timeout` on the Jisho request.
- `server/package.json`: zod 4 (fixes GHSA-mrhx-c7xc-m3w5).
- `server/tests/security.test.ts`: 6 regression tests.
- `.github/workflows/ci.yml`: Semgrep `security` job, `npm audit --omit=dev --audit-level=high`.
- `CLAUDE.md`: Security rules section.
- `docs/security-report.md`: full triage, diffs, verification.

## Findings fixed
1. **CORS accepted every origin** — any site could read/delete the user's list. Now only the
   configured frontend origin is allowed.
2. **Unbounded strings** — 101-character word, 501-character meaning and 200 kB bodies rejected.
3. **No timeout on Jisho** — a stalled upstream is aborted after 5 s and returns 502.
4. **Malformed JSON leaked an HTML stack trace** — now a JSON error with no internals.
5. **zod < 4.6.6 advisory** — upgraded; production audit is clean.

## Not applicable (documented, not "fixed")
Authentication, password storage and ownership checks: the PRD defines a single-user app with no
accounts. The report states the consequence: do not expose the API publicly without adding auth.

## Scans
- `npm audit --workspaces`: 6 → 5 findings (remaining are dev-only Vite/Vitest advisories).
- `npm audit --omit=dev`: 0 vulnerabilities.
- **Semgrep did not run locally**: no CLI entry point on this Windows host, no Docker, no WSL.
  The CI security job will run it on GitHub after the push. No Semgrep result is claimed.

## How it was tested
- `npm test` → server 37 tests (6 new security tests) pass; client 11 pass.
- `npm run build --workspace=server` passes.

## Not verified
- No GitHub Actions run, so the Semgrep job has not executed.
- The two dev-only critical advisories (vitest/tinypool) remain; the fix requires a Vite + Vitest
  upgrade and is planned, not done.
