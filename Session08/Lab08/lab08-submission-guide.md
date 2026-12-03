# LAB08 – Submission Guide

## 1. Lab goal (from Lab08_Code_Review_and_Debugging.md)

Review another team's PR and compare human vs AI review with real data; debug the seeded
bug-hunt app using reproduce → isolate → hypothesise → fix → regression test.

## 2. Original deliverables

| Deliverable | Evidence |
|---|---|
| Human + AI review comments on another team's PR | GitHub PR |
| Review comparison report with table, numbers, examples, heuristics | `docs/review-comparison.md` |
| Bug-hunt notes | `docs/bug-hunt.md` |
| Review comments addressed | follow-up commits |

## 3. What the team has done

- AI review of our Lab 07 diff (7 files, +148/−9): 5 findings, 4 valid, 1 not a defect.
- One real defect fixed from that review (duplicate answer ids in quiz scoring) with a regression
  test.
- All five seeded bugs reproduced, fixed at the root cause, and covered by 9 regression tests.
- Red evidence: 8 of 9 new tests fail against the original bug-hunt source.
- Two real heuristics-worthy observations recorded, including one wrong AI comment.

## 4. Files to upload to Google Drive (this folder)

```
LAB08/
├── lab08-submission-guide.md
├── GitHub.md
├── docs/review-comparison.md
├── docs/bug-hunt.md
├── bug-hunt-solved/src/app.js
├── bug-hunt-solved/src/store.js
├── bug-hunt-solved/tests/basic.test.js
├── bug-hunt-solved/tests/regression.test.js
├── bug-hunt-solved/package.json
├── pr/lab08-review-debug.md
├── logs/ (5 member logs)
└── exit-tickets/ (5 files)
```

## 5. GitHub branch

`feature/session08-lab08` (local only, not pushed).

## 6. Pull request

Review/debug PR: `pr/lab08-review-debug.md`. No PR URL exists yet.

## 7. Real evidence

- Bug hunt: 5/5 found, 12/12 tests pass after the fixes, 8/9 red before them.
- Quiz scoring regression test added and passing.
- AI review findings are listed with validity judged per comment.

## 8. Remaining checks / confirmations

- **Human review and the cross-team PR are missing.** The comparison report has no human column;
  this must be completed with a partner team's PR before claiming the full rubric.
- Per-bug timings were not measured; only test durations are reported.
- Each member writes their own "when I trust AI review" rule from their exit ticket.

## 9. Exit tickets (LMS)

Five files: one personal rule per member for when to trust (or not) an AI review.

## 10. PowerShell push command

```powershell
git push -u origin feature/session08-lab08
```
