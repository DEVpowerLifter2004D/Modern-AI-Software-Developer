# PR – Lab 08: Code Review & Debugging

## What & why
Adds the review-comparison study and the solved bug hunt, and fixes one real defect found while
reviewing the quiz scoring code.

## What changed
- `docs/review-comparison.md`: setup, results table, numbers, examples and 5 heuristics.
- `docs/bug-hunt.md`: five seeded bugs with reproduction, root cause, fix and regression tests.
- `bug-hunt-solved/`: fixed copy of the instructor demo plus 9 regression tests.
- `server/src/lib/quiz.ts`: duplicate answer ids are now counted once.
- `server/tests/quiz.test.ts`: regression test for the duplicate-id case.

## Real defect fixed
`scoreQuiz` mapped every submitted answer, so a client could send the same question id twice and
get 2 points / 2 total for one question. It now keeps the first answer per id; the score and total
can no longer exceed the number of questions asked.

## Bug hunt result
5/5 bugs found and fixed. The 9 new tests fail against the original source (8 failed, 1 passed)
and all 12 tests pass after the fixes.

## Review comparison status
- **AI review:** performed on the Lab 07 diff (7 files, +148/−9) — 5 comments, 4 valid, 1 not a
  defect.
- **Human review:** **not performed.** No cross-team PR was available and an agent cannot stand in
  for a human reviewer. The report marks the human columns as missing instead of inventing data.

## How it was tested
- `npm test`: server 38 tests, client 11 tests pass.
- `npx vitest run --root bug-hunt-solved`: 12 tests pass.
- Red evidence for the bug hunt is recorded in `docs/bug-hunt.md`.

## Not verified
- No human review data; the comparison is AI-only and says so.
- Per-bug stopwatch timings were not measured; only test-run durations are reported.
