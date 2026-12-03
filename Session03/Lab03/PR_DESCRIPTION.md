## What & why

Lab03 submission snapshot for Nihongo Quick. This branch carries the corrected Lab02 baseline and records two proposed Must stories, US-02 (Jisho result rendering) and US-04 (search saved vocabulary), as plans. Neither story has been implemented on its feature branch yet.

## How it was built

- Agent used for this correction pass: Codex. Claude Code plan mode was required for the two stories, but the local Claude CLI was unauthenticated (`Not logged in`), so no Claude plan session or human approval is claimed.
- The saved plans describe the smallest proposed changes and manual verification steps. Teammates must review and approve each plan before implementation.
- Human review, individual contributions, and team roles remain for the named members to confirm.

## Included baseline fixes

- Prisma Client uses a default export.
- Jisho requests go through the backend using query parameter `q`, `Accept: application/json`, and `User-Agent: NihongoQuick/1.0`.
- TypeScript and build configuration fixes are included.
- Vocabulary CRUD includes `GET /api/vocab/:id` and JSON validation/not-found responses.

## Baseline verification performed

- `npm ci`: passed; postinstall server build passed.
- `npm test`: passed, 2 validation tests.
- `npm run lint`: passed.
- Client and server production builds: passed.
- Prisma migration status and `migrate dev`: passed against the local migrated SQLite database; `prisma generate` passed.
- Manual API checks: create, list, get by ID, update, invalid create (400), delete, and get after deletion (404) passed.
- Live `GET /api/dictionary/search?q=student`: HTTP 200 JSON, 20 results; first Japanese entry was `学生`.
- The current UI does not yet map Jisho's `japanese[0]` response shape correctly; this is the proposed US-02 work and remains incomplete.
- No verification result is claimed for US-02 or US-04 implementation.

## Review checklist

- [ ] A team member reviewed the Lab03 changes.
- [ ] For each story PR, another member left at least one question and one suggestion, resolved both, and approved.
- [ ] Manual acceptance criteria were checked and results recorded in the story PR descriptions.
- [ ] Every member confirmed their own AI Engineering Log entry and LMS exit ticket.

## Pending

- Complete Claude Code Plan mode and pair approval for US-02 and US-04.
- Implement each story on its own branch, verify it, and open a separate PR.
- Complete actual human reviews and merges; do not bypass required reviews.
- Complete each member's AI Engineering Log and LMS exit ticket without fabricated claims.
