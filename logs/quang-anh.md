# AI Engineering Log – Quang Anh (Nihongo Quick; proposed Security & DevOps Lead — confirm)

> Individual. File: `logs/quang-anh.md` in the team repo. At least **one entry per week** from Session 3.
> Complete and personally confirm the entry before submission. Do not claim work or checks you did not perform.

## Entry template (copy for each entry)

### [Member: enter date] – [Member: enter task / user story]
- **Goal:** [Member: describe your own goal.]
- **Key prompt(s):** [Member: paste the prompt you actually used.]
- **What the agent did:** [Member: record the actual change and commit/diff if known.]
- **What I checked:** [Member: record only checks you personally performed.]
- **What was wrong / what I changed:** [Member: describe your own correction, or write “Nothing” if accurate.]
- **What I learned:** [Member: write your own learning.]

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.

## Session 04 entries (draft — member must confirm)

### 2026-12-03 – Test database isolation (Security & DevOps draft)
- **Goal:** keep tests away from the development database and make E2E repeatable.
- **Key prompt(s):** "Use a separate SQLite test database and reset it before the test run."
- **What the agent did:** `server/tests/global-setup.ts` recreates `prisma/test.db` with `prisma db push`; Playwright does the same for `prisma/e2e.db`; `.gitignore` already excludes `*.db`.
- **What I checked:** confirmed `server/prisma/dev.db` is not referenced by tests; checked the two setup files; ran both suites.
- **What was wrong / what I changed:** the first draft set `DATABASE_URL` inside the test file, after Prisma had been imported — moved to `setupFiles`.
- **What I learned:** Environment variables for a database must be set before the client module loads.

### 2026-12-03 – Quiz API review (Security & DevOps draft)
- **Goal:** keep quiz endpoints validated and free of fabricated data.
- **Key prompt(s):** "Validate the quiz score payload with zod and return JSON errors."
- **What the agent did:** `quizAnswersSchema`, `GET /api/quiz`, `POST /api/quiz/score`.
- **What I checked:** read the route; confirmed score ids are looked up in the database and unknown ids are ignored rather than trusted.
- **What was wrong / what I changed:** `GET /api/quiz` returns `correctMeaning` to the browser. Accepted for a single-user app but recorded as a trade-off in the PR.
- **What I learned:** Returning an answer key is a product decision, not automatically a bug.

### 2026-12-03 – Design tokens and static build (Security & DevOps draft)
- **Goal:** keep colours and spacing in one place and confirm the build still works.
- **Key prompt(s):** "Put colours, font sizes and spacing in tokens.css and use only those tokens."
- **What the agent did:** `client/src/styles/tokens.css`, `app.css`, imports in `main.tsx`; removed the inline style object.
- **What I checked:** read the CSS for hard-coded colours outside the token file; ran `npm run build --workspace=client`.
- **What was wrong / what I changed:** a few `#fff` values remained for surfaces; they are neutral surface values, documented rather than silently kept.
- **What I learned:** Tokens only help if new CSS cannot sneak in raw colours.

### 2026-12-03 – CORS and dependency fixes (Security & DevOps draft)
- **Goal:** close the CORS hole and remove the runtime advisory.
- **Key prompt(s):** "Restrict CORS to CLIENT_URL and upgrade zod if the tests stay green."
- **What the agent did:** `app.ts` CORS callback, zod 4 upgrade, `npm audit --omit=dev` step in CI.
- **What I checked:** `npm audit --workspaces` before/after (6 → 5 dev-only), `npm audit --omit=dev` (0), CORS tests for allowed and unknown origins.
- **What was wrong / what I changed:** the vitest/tinypool critical advisories cannot be fixed without Vite 6+, so they are recorded as accepted with a planned upgrade rather than silently ignored.
- **What I learned:** `npm audit` counts dev tooling too; production audit is the number that matters for exposure.

### 2026-12-03 – Ownership bug in the demo (Security & DevOps draft)
- **Goal:** prove and fix the delete-authorization bug.
- **Key prompt(s):** "Write a failing test where user 2 deletes user 1's task."
- **What the agent did:** regression test expecting 403, then added the owner check to the DELETE handler.
- **What I checked:** red output was `expected 204 to be 403`; after the fix the task still exists for the wrong user and is deleted by the owner.
- **What was wrong / what I changed:** the original PATCH already had the check, which showed the intended pattern; the DELETE handler simply omitted it.
- **What I learned:** Authorization must be checked per route, not assumed from a neighbouring handler.

### 2026-12-03 – PostgreSQL and deploy configuration (Security & DevOps draft)
- **Goal:** prepare Neon + Render + Vercel without creating paid resources.
- **Key prompt(s):** "Create a PostgreSQL migration for the current schema; do not reuse the SQLite migration."
- **What the agent did:** `server/prisma/postgres/schema.prisma`, an initial PostgreSQL migration, `render.yaml`, `client/vercel.json`, and the runbook with exact dashboard values.
- **What I checked:** the migration DDL matches the Vocabulary model; the build/dev commands are correct for npm workspaces; no connection string is committed.
- **What was wrong / what I changed:** SQLite and PostgreSQL need separate migration folders, so a sibling schema directory was used instead of editing the existing migration.
- **What I learned:** Provider-specific migrations are not interchangeable; keep them side by side.

## Final reflection – Quang Anh (draft, needs my confirmation)
- **What I learned about working with AI:** configuration and infrastructure text is where the agent
  sounds most confident and is easiest to get subtly wrong, so every command it produced was read
  before it was run.
- **Where AI helped most:** the PostgreSQL schema/migration split, the fail-fast config, and the
  runbook tables with exact dashboard values.
- **One AI mistake I caught:** it first wanted to reuse the SQLite migration for PostgreSQL, which
  would not apply; a separate `postgres/` schema and migration were created instead.
- **How I checked:** compared the migration DDL with the Prisma model, ran the built server, and
  confirmed no connection string is in Git.
- **When I trust it / when I do not:** I trust it for boilerplate I can diff; I do not trust it for
  deploy steps I cannot execute on this machine — those stay marked "not deployed".
