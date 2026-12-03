## What & why

**Draft PR: US-02 – Search Japanese–English vocabulary.** The backend returns live Jisho JSON, but the current UI reads top-level `word`/`reading` fields; Jisho supplies those under `japanese[0]`. This story will display the actual Japanese word, reading, and English definition.

## How it was built

- Agent used: Claude Code plan mode is required by the lab but is **not completed**. The local Claude CLI was checked and returned “Not logged in”; Codex prepared the plan in `plans/us-02-jisho-results.md`.
- Key prompt / plan summary: inspect real Jisho response shape; align the client rendering and response types with that shape; avoid model/API changes.
- Human plan approval: pending. No implementation has been made.

## How it was tested

- Story tests: not run; implementation is pending approval.
- Baseline evidence only: the live backend query `q=student` returned HTTP 200 JSON with 学生, がくせい, and “student”. The UI rendering is currently incorrect and remains unverified.
- Planned manual steps: search `student`; verify Japanese form, reading, and definition; test empty/invalid `q` for HTTP 400 JSON; test an unmatched term.

## Review checklist (reviewer)

- [ ] I read every changed line and understand it.
- [ ] Acceptance criteria in the PRD are met.
- [ ] No secrets, debug leftovers, or unrelated changes are included.
- [ ] Errors and edge cases are handled.
- [ ] Another member reviewed this PR and left one question and one suggestion.

## Notes / trade-offs / follow-ups

- No PR branch implementation or human review exists yet. Do not treat this draft as a completed feature PR.
- Required separate branch name: `feat/us-02-jisho-results`.
