## What & why

**Draft PR: US-04 – Search saved vocabulary.** The current vocabulary view lists all saved entries and has no search field. This story will let the learner filter by word, reading, or meaning and clearly show a no-match state.

## How it was built

- Agent used: Claude Code plan mode is required by the lab but is **not completed**. The local Claude CLI was checked and returned “Not logged in”; Codex prepared the plan in `plans/us-04-search-saved-vocabulary.md`.
- Key prompt / plan summary: reuse the already-loaded vocabulary array; perform case-insensitive client-side filtering; make no API, database, or dependency changes.
- Human plan approval: pending. No implementation has been made.

## How it was tested

- Story tests: not run; implementation is pending approval.
- Planned manual steps: search a substring in word, reading, and meaning separately; search for a term with no match; clear the query and verify all entries return.
- No result is claimed for these steps.

## Review checklist (reviewer)

- [ ] I read every changed line and understand it.
- [ ] Acceptance criteria in the PRD are met.
- [ ] No secrets, debug leftovers, or unrelated changes are included.
- [ ] Errors and empty-input cases are handled.
- [ ] Another member reviewed this PR and left one question and one suggestion.

## Notes / trade-offs / follow-ups

- Search will use the client’s existing entries; no server endpoint or schema change is planned.
- No PR branch implementation or human review exists yet. Do not treat this draft as a completed feature PR.
- Required separate branch name: `feat/us-04-search-saved-vocabulary`.
