# Review Comparison Report – Nihongo Quick (Session 8)

Mini research question: **How does AI code review compare with human code review on our real
code?**

## 1. Setup

- **PR reviewed:** the Lab 07 security change set (`feature/session06-lab06..feature/session07-lab07`,
  source files only): 7 files, **+148 / −9 lines** — inside the 100–400 line target.
- **Human reviewers:** none. The lab requires a cross-team partner; no other team's PR was
  available in this session, and a human review cannot be performed by the agent. **Human data is
  missing and is not simulated.**
- **AI reviewer:** the agent, using the Lab 08 prompt on the same diff, plus the read-only
  `code-reviewer` checklist from Lab 05. Time: one pass, about 3 minutes of wall-clock.
- **Judging:** every AI comment was checked against the code by the author before being counted.

## 2. Results

| # | Comment summary | Category | Found by | Valid? | Severity |
|---|---|---|---|---|---|
| 1 | The timeout fix is only tested by asserting that a signal exists; no test proves a hung upstream aborts. | tests | AI | Y | M |
| 2 | The error handler collapses every non-413 client error into "Yêu cầu không hợp lệ", losing the distinction between a malformed body and another 4xx. | api-design | AI | Y | L |
| 3 | CORS still allows requests with no `Origin` header. | security | AI | N — intended for local CLI/non-browser use; documented | L |
| 4 | The CORS test asserts the header but not that the allowed origin still receives the body. | tests | AI | Y | L |
| 5 | (Outside this PR) `scoreQuiz` counted a duplicated answer id twice, so the total could exceed the number of questions. | correctness | AI | Y — fixed in this Lab with a regression test | M |

## 3. Summary numbers

- Human comments: **0** (not performed) — valid: n/a.
- AI comments: **5** — valid: **4**, false/not-a-defect: **1** (comment 3).
- Overlap: **not measurable** without the human review.
- Categories where humans were better: **unknown — no data**. Where AI was better: only the AI
  data exists, so no comparison claim is made.
- AI precision on this sample: 4/5 = 80%; recall: unknown (no human baseline).
- Defect severity of valid findings: 2 medium, 2 low.

## 4. Examples

- **AI finding that a human might miss (comment 5):** the duplicate-id scoring bug is in a path
  that no UI test exercises (the UI never repeats an id). It was found by reading the function
  rather than by running the app.
- **AI comment that was wrong (comment 3):** "CORS still allows requests without Origin" treats a
  deliberate allowance for local, non-browser clients as a defect. The code comment already
  explains it; the reviewer did not read it as intent.
- **Human finding that AI missed:** cannot be reported — no human review was performed.

## 5. Heuristics for trusting AI review (3–5, from this data)

1. **Trust AI for local, self-contained reasoning** (duplicate ids, off-by-one, missing ownership)
   — it found the scoring bug by reading a single function.
2. **Do not trust an AI security comment that ignores an existing comment or design note** — one
   of five findings was a deliberate behaviour misread as a defect.
3. **Treat "the fix is tested" as a claim to verify** — the AI itself flagged that the timeout
   test only proves wiring, not timeout behaviour.
4. **Keep the diff small and scoped** — the whole review was possible because 7 files were in
   scope; the snapshot folders would have buried the real changes.
5. **Human review is still required for business rules** — no AI finding here could judge whether
   "first meaning only" or a 5-question quiz limit matches the product intent.

> These heuristics come from **one diff and one reviewer**, so they are hypotheses, not a
> statistically supported result. A small RBL extension would repeat the comparison over several
> PRs and several AI reviewers.

## 6. Not done / next time

- Obtain a real cross-team PR and two human reviewers, record their minutes and comments, and
  fill the human columns.
- Keep the timing per reviewer so the "before vs. after" claims in `docs/automations.md` can be
  measured rather than described.
