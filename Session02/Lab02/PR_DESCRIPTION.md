## What & why

Lab02 M1 submission for Nihongo Quick: problem statement, six-story PRD draft, agent context, React/Express/Prisma/SQLite scaffold, Vocabulary CRUD, migration, and setup instructions. Adds the required `GET /api/vocab/:id` route and minimal working Vitest/ESLint commands.

## How it was built

- Agent used: Codex for this correction pass. The earlier scaffold's agent and permission mode are not reliably recorded in Git; team confirmation is needed.
- Key prompt / plan summary: read the original Lab02 requirements, inspect the existing implementation, preserve it, and fix only the missing CRUD route, documentation, tests, and lint setup.
- Human product/spec review of the PRD is still pending.

## Acceptance criteria

- Given a valid vocabulary entry, when it is created, then it is returned, listed, and persisted in SQLite.
- Given an existing ID, when it is fetched, updated, or deleted, then the corresponding entry is returned or changed/removed; an unknown ID returns HTTP 404 JSON.
- Given an empty required field, when it is submitted, then the API returns HTTP 400 JSON and creates no entry.

## How it was tested

- `npm test`: passed, 2 schema-validation tests.
- `npm ci`: completed, including the server TypeScript postinstall build.
- `npm run lint`: passed.
- `npm run build --workspace=server`: passed.
- `npm run build --workspace=client`: passed.
- `npx prisma migrate dev`: passed; database was already in sync.
- `npx prisma generate`: passed after stopping the running dev server so Windows could replace the Prisma query engine file.
- Manual API check: POST, GET list, GET by ID, PUT, DELETE passed; empty required field returned HTTP 400; GET after deletion returned HTTP 404.
- Jisho backend proxy: `q=student` returned HTTP 200 JSON with 20 results; first result was 学生 / がくせい / “student”.
- Teammate clone-and-run check: not performed; a teammate must record the actual result.

## Review checklist (reviewer)

- [ ] I read every changed line and understand it.
- [ ] Acceptance criteria in the PRD are met.
- [ ] No secrets, debug leftovers, or unrelated changes are included.
- [ ] Errors and edge cases are handled.
- [ ] Another team member completed the required review and comments.

## Notes / trade-offs / follow-ups

- The six Must stories and Problem Statement are drafts pending team confirmation; no human approval is claimed.
- Proposed team roles and criterion ownership are drafts; IDs and personal claims remain for members to confirm.
- Keep this PR open until teammate review, PRD human pass, and clone-and-run check are completed.
