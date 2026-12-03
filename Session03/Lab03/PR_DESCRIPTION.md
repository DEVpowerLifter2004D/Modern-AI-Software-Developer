## What & why

Lab03 submission for Nihongo Quick, based on the existing Lab02 branch. Includes US-02 Jisho result rendering and US-04 search over saved vocabulary, each implemented in its own local story branch and commit.

## How it was built

- Agent used: Codex, following the two prepared plans and the user's authorization. Claude Code plan mode and a human pair approval are not claimed; the Claude CLI was unauthenticated.
- US-02 branch commit: `531e3155df426aa7e3cfd554163f10b99f63590e`.
- US-04 branch commit: `a269350d3fe226a8cb5fa845a3d9cb9cab3da3e8`.
- The main Lab03 branch integrates the story commits locally. The story PR drafts are in `pr/`.

## Included changes

- US-02 reads Jisho's `word` and `reading` from `japanese[0]`, keeps the English definition, and uses those values to prefill the existing vocabulary form.
- US-04 filters saved entries case-insensitively by word, reading, or meaning; it shows a no-match message and restores all entries when the query is cleared.
- Existing Lab02 runtime fixes remain in the Lab03 snapshot: Prisma default import, Jisho backend proxy with `q`, `User-Agent` and `Accept`, upstream status/content-type handling, and TypeScript fixes.

## How it was tested

- Previous Lab02 baseline checks are recorded in the Lab02 PR description.
- No tests, build, lint, or manual acceptance checks were run for these Lab03 changes, per the user's instruction.
- Each story PR draft lists the manual acceptance steps for the user and reviewer to perform. No result is claimed.

## Review checklist

- [ ] Another team member read the changed lines for each story.
- [ ] Each story PR received at least one question and one suggestion; both were resolved before approval.
- [ ] Manual acceptance criteria were checked and actual results recorded in each story PR.
- [ ] Every member confirmed their own AI Engineering Log and LMS exit ticket.

## Pending

- Team members must confirm their draft log entries, proposed responsibilities, and exit ticket candidates.
- The three pre-existing legacy logs were left unchanged; their authors should verify their claims before submission.
- Complete actual human reviews and PR merges; no review or merge is claimed here.
- Run the manual acceptance checks listed in `pr/us-02-jisho-results.md` and `pr/us-04-search-saved-vocabulary.md`.
