## What & why

Implements US-04: filter the saved vocabulary list case-insensitively by word, reading, or meaning, show a no-match message, and restore the full list when the query is cleared.

## How it was built

- Agent used: Codex, following the prepared US-04 plan. The user authorized implementation. Claude Code plan mode and human pair approval are not claimed; the Claude CLI was unauthenticated.
- Key prompt / plan summary: reuse the loaded vocabulary array; add only a small client-side filter and no-match message; do not change API, schema, dependencies, or unrelated screens.
- Branch: `feat/us-04-search-saved-vocabulary`.
- Story commit: `a269350d3fe226a8cb5fa845a3d9cb9cab3da3e8`.

## How it was tested

No automated or manual verification was run for this story, per the user's instruction. Do not mark the checks below complete until they are performed.

- [ ] `npm test` passes (not run in this task).
- [ ] New/updated tests: none added, per instruction.
- [ ] Manual test steps:
  1. Save entries with distinct words, readings, and meanings.
  2. Search for a substring of a word, then a reading, then a meaning; confirm only matching entries remain.
  3. Search for an unmatched term and confirm the no-match message appears.
  4. Clear the search field and confirm all saved entries return.

## Review checklist (reviewer)

- [ ] I read every changed line and understand it.
- [ ] Acceptance criteria in the PRD are met.
- [ ] No secrets, debug leftovers, or unrelated changes are included.
- [ ] Errors and empty-input cases are handled.
- [ ] Another member reviewed the PR and left one question and one suggestion; both are resolved.

## Notes / trade-offs / follow-ups

- No human review, acceptance check, or merge is claimed. The team must review the branch and complete the manual steps before approval.
