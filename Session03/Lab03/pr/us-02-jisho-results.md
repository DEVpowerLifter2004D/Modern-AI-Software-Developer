## What & why

Implements US-02: display Jisho's Japanese word and reading from `japanese[0]`, show the English definition, and prefill the existing vocabulary form from the selected result.

## How it was built

- Agent used: Codex, following the prepared US-02 plan. The user authorized implementation. Claude Code plan mode and human pair approval are not claimed; the Claude CLI was unauthenticated.
- Key prompt / plan summary: use the real nested Jisho response shape; make the smallest client/type correction; preserve the existing backend proxy and data model.
- Branch: `feat/us-02-jisho-results`.
- Story commit: `531e3155df426aa7e3cfd554163f10b99f63590e`.

## How it was tested

No automated or manual verification was run for this story, per the user's instruction. Do not mark the checks below complete until they are performed.

- [ ] `npm test` passes (not run in this task).
- [ ] New/updated tests: none added, per instruction.
- [ ] Manual test steps:
  1. Start the app and search for `student`.
  2. Confirm a result displays `学生`, its reading when supplied, and an English definition.
  3. Choose “Lưu vào từ vựng” and confirm the existing form is prefilled with the result values.
  4. Request `/api/dictionary/search` with missing `q`, blank `q`, and repeated `q`; confirm HTTP 400 JSON responses.

## Review checklist (reviewer)

- [ ] I read every changed line and understand it.
- [ ] Acceptance criteria in the PRD are met.
- [ ] No secrets, debug leftovers, or unrelated changes are included.
- [ ] Errors and edge cases are handled.
- [ ] Another member reviewed the PR and left one question and one suggestion; both are resolved.

## Notes / trade-offs / follow-ups

- No human review, acceptance check, or merge is claimed. The team must review the branch and complete the manual steps before approval.
