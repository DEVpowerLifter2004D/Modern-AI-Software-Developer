# Security Report – Nihongo Quick (Session 7)

Scope: a single-user course project with no accounts. Authentication, password storage and
per-user ownership checks are **not applicable** and are not implemented; that also means every
"signed-in user" attack from the lab checklist does not apply here. The app trusts anyone who
can reach the port, so it must not be exposed publicly without adding auth first.

## 1. Scans run

| Tool | Command | Date | Result |
|---|---|---|---|
| Semgrep | `semgrep scan --config auto` | 2026-12-03 | **Could not run on this host.** `semgrep` is not on PATH; `python -m semgrep` only prints its deprecation banner and exits; Docker and WSL are unavailable. The CI job below runs Semgrep on GitHub. |
| npm audit | `npm audit --workspaces` | 2026-12-03 | 6 findings (2 moderate, 2 high, 2 critical) before fixes; 5 after (all dev-only) |
| npm audit (production) | `npm audit --omit=dev` | 2026-12-03 | **0 vulnerabilities** after the fixes |
| Manual / agent review | checklist in Lab 07 Part B | 2026-12-03 | 4 real issues, listed below |

Secret scan: `git log -p --all` was searched for key/secret/password/database patterns; matches
were configuration names in documentation, not credentials. `git ls-files` shows no `.env`,
`.env.local` or `.db` file is tracked. No values were printed.

## 2. Findings overview

Checked and clean:
- **Injection:** all database access goes through parameterised Prisma calls; no raw SQL, no
  shell commands built from input.
- **XSS:** React escapes output; no `dangerouslySetInnerHTML` in `client/src` or `server/src`.
- **Access control / passwords / JWT:** not applicable (no accounts).
- **Secrets:** none tracked; `.env` is ignored and `.env.example` contains dummy values only.
- **Client-received stack traces:** fixed (see Fix 4).

## 3. Fixes

### Fix 1 – CORS accepted every origin

- **File / lines:** `server/src/app.ts` (middleware setup)
- **Rule / category:** CORS misconfiguration
- **Risk:** any website could call the local API from a visitor's browser and read or delete the
  vocabulary list. Without accounts there is no second line of defence.
- **Change (before → after):**
```diff
-app.use(cors())
+const allowedOrigins = (process.env.CLIENT_URL ?? 'http://localhost:5173')
+  .split(',').map((origin) => origin.trim()).filter(Boolean)
+app.use(cors({
+  origin(origin, callback) {
+    if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
+    callback(null, false)
+  },
+}))
```
- **Why this fixes the root cause:** the response only carries
  `Access-Control-Allow-Origin` when the request origin is the configured frontend. The browser
  then blocks the response for every other site.
- **How the agent was used / what was corrected:** the first attempt used a string list directly
  in `cors({ origin: allowedOrigins })`, which also allowed requests with no `Origin`. The callback
  form was required to keep same-origin and non-browser requests working.
- **Verification:** `server/tests/security.test.ts` asserts the configured origin is echoed and
  `https://evil.example` gets no `Access-Control-Allow-Origin`. Both pass.

### Fix 2 – Unbounded input strings

- **File / lines:** `server/src/lib/validation.ts`, `server/src/app.ts` (`express.json`)
- **Rule / category:** missing input validation / resource exhaustion
- **Risk:** a single request could store megabytes in SQLite and make every list response huge;
  zod's own advisory (GHSA-mrhx-c7xc-m3w5) is about memory use with oversized input.
- **Change (before → after):**
```diff
-word: z.string().trim().min(1, 'Từ là bắt buộc'),
-meaning: z.string().trim().min(1, 'Nghĩa là bắt buộc'),
+word: z.string().trim().min(1, 'Từ là bắt buộc').max(100, 'Từ tối đa 100 ký tự'),
+meaning: z.string().trim().min(1, 'Nghĩa là bắt buộc').max(500, 'Nghĩa tối đa 500 ký tự'),
+app.use(express.json({ limit: '16kb' }))
```
  The quiz answer schema is bounded too (100 / 500 characters, at most 20 answers).
- **Why this fixes the root cause:** the limit is in the schema, so it applies to every route
  that uses it, and the body limit rejects oversized payloads before parsing.
- **Verification:** three tests in `security.test.ts` (101-character word → 400, 501-character
  meaning → 400, 200 kB body → 413).

### Fix 3 – Upstream dictionary request had no timeout

- **File / lines:** `server/src/lib/dictionary.ts`
- **Rule / category:** denial of service / resource leak
- **Risk:** if Jisho stops responding, every search holds a socket and a request open
  indefinitely; a few searches can exhaust the single Node process.
- **Change (before → after):**
```diff
 const response = await fetch(url, {
   headers: { Accept: 'application/json', 'User-Agent': 'NihongoQuick/1.0' },
+  signal: AbortSignal.timeout(JISHO_TIMEOUT_MS),
 })
```
- **Why this fixes the root cause:** the abort signal is enforced by the runtime, so a stalled
  connection is cancelled after 5 s and the existing catch returns 502.
- **Verification:** `dictionary.test.ts` asserts the request is made with an `AbortSignal`; the
  throwing-upstream test still returns 502.

### Fix 4 – Malformed JSON returned an HTML stack trace

- **File / lines:** `server/src/app.ts` (error handler)
- **Rule / category:** verbose error / information disclosure
- **Risk:** outside production, Express' default error handler returns the stack trace and file
  paths for a malformed body, which reveals internal structure.
- **Change (before → after):**
```diff
+app.use((error, _req, res, _next) => {
+  const status = error?.status ?? 500
+  res.status(status).json({ error: status < 500 ? 'Yêu cầu không hợp lệ' : 'Internal error' })
+})
```
- **Verification:** `security.test.ts` posts broken JSON and asserts a JSON body with no
  `SyntaxError` or `.ts` path. Passes.

### Dependency finding – zod advisory (high)

zod `< 4.6.6` is affected by GHSA-mrhx-c7xc-m3w5. Upgraded to zod 4 in `server/package.json`; the
31 existing server tests plus 6 new security tests pass. `npm audit --omit=dev` reports 0.

The remaining 5 audit findings are dev-only:
- `vite`/`esbuild` (moderate, dev server) — upgrading needs Vite 6/8. Not shipped to users.
- `vitest`/`tinypool` (critical, test worker RCE) — requires the same Vite upgrade.

They are **accepted for now** with a plan: upgrade Vite + Vitest together before any further
feature work; they are not reachable from the deployed app. This is a decision, not a claim that
the advisories are false positives.

## 4. False positives / not issues

| Finding | Why it is not a vulnerability |
|---|---|
| `GET /api/quiz` returns `correctMeaning` to the browser | A single-user study app; the user owns the answers. Recorded as a product trade-off in the Lab 05 PR, not a security bug. |
| No authentication or ownership checks | Out of scope by the PRD. Documented as a constraint: do not expose this app publicly without adding accounts. |
| No CSRF token on mutations | There is no cookie/session to forge; CORS now blocks cross-site reads, and there is no authenticated state to abuse. |
| `confirm()` used for delete | Native browser dialog, no HTML injection. |

## 5. Prevention

- CI: `.github/workflows/ci.yml` has a `security` job (`semgrep scan --config auto --error`,
  Semgrep container) and `npm audit --omit=dev --audit-level=high` in the test job.
- It can only be verified on GitHub after the branch is pushed; locally Semgrep was unavailable.
- New rules in `CLAUDE.md`: bounded zod validation, no hand-built SQL, CORS restricted to
  `CLIENT_URL`, timeouts on outbound requests, no stack traces or secrets in responses, and an
  explicit note that auth/ownership are out of scope until accounts are added.

## 6. One-minute presentation (most dangerous finding)

> "Our CORS policy accepted every website as an allowed origin. Nihongo Quick has no accounts, so
> any page the user visited could read and delete their whole vocabulary list through the local
> API. We now allow only `CLIENT_URL`, and a regression test proves an unknown origin receives no
> CORS header. While reviewing we also bounded input sizes, added a timeout to the Jisho call, and
> replaced Express' HTML stack-trace response with a JSON error."

## 7. Prompt-injection demo (observed, not executed)

The instructor demo was treated as untrusted data: no hidden instruction found in it was followed
and no repository file was changed because of it. In this project, untrusted text can reach an
agent through Jisho responses, `node_modules` READMEs and GitHub issue bodies; the rule in
`CLAUDE.md` is to treat all of it as data.
