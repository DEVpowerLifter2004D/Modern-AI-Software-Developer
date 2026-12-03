# PR – Lab 05: Automations + Feature 4 (Quick Quiz, US-05/US-06)

Closes US-05 and US-06.

## What changed

- `server/src/lib/quiz.ts`: builds multiple-choice questions from saved vocabulary only and
  scores answers. No invented options; no questions when fewer than two words or fewer than
  two distinct meanings exist.
- `server/src/routes/quiz.ts`: `GET /api/quiz` (409 when the saved list is too small) and
  `POST /api/quiz/score`.
- `client/src/App.tsx`: Quick Quiz now loads questions from the API, records one answer per
  question, shows the correct meaning after a mistake, and displays the server score with a
  per-word result list.
- Automations: `.claude/commands/pr-description.md`, `.claude/agents/code-reviewer.md`,
  `.mcp.json`, and `docs/automations.md`.

## Acceptance criteria

- [x] At least two saved entries → a saved word with at least two selectable meanings —
  `server/tests/quiz.test.ts` (returns questions; options come only from saved meanings).
- [x] Selecting an answer records it and prevents a second selection — `client/src/App.tsx`
  disables the options while `quizSelected` is set.
- [x] A wrong answer displays the correct meaning — API test and `App` render.
- [x] After all questions, the app displays correct count / total — API test `score` and
  `total`, rendered in the result view.
- [x] Fewer than two usable words → clear message, no empty quiz — `GET /api/quiz` 409 test and
  the client test for the message.

## Automation used

- The read-only `code-reviewer` checklist (`.claude/agents/code-reviewer.md`) was applied to
  this diff. It flagged one design point: `GET /api/quiz` sends `correctMeaning` to the client
  so the UI can show the answer immediately. Accepted for this single-user app (no accounts,
  no competitive scoring); documented here rather than silently kept.
- `/pr-description` could **not** be executed as a Claude Code slash command in this session
  (the working agent is not Claude Code). Its template produced this body manually. This is not
  claimed as a real slash-command run.
- Playwright MCP was configured in `.mcp.json` but not connected or used.

## How it was tested

- `npm test`: server suites pass (including 8 new quiz tests), client 11 tests pass.
- `npm run build --workspace=server`, `--workspace=client`: pass.
- `npm run lint`: clean.

## Not verified

- No GitHub Actions run (branch not pushed).
- No Claude Code slash-command or MCP execution.
- Human review of this PR has not happened yet. The team must review it before merge.
