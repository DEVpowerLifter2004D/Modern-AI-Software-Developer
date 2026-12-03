# AI Engineering Log – Văn Thành (Nihongo Quick; proposed Reviewer — confirm)

> Individual. File: `logs/van-thanh.md` in the team repo. At least **one entry per week** from Session 3.
> Complete and personally confirm the entry before submission. Do not claim work or checks you did not perform.

## Entry template (copy for each entry)

### [Member: enter date] – [Member: enter task / user story]
- **Goal:** [Member: describe your own goal.]
- **Key prompt(s):** [Member: paste the prompt you actually used.]
- **What the agent did:** [Member: record the actual change and commit/diff if known.]
- **What I checked:** [Member: record only checks you personally performed.]
- **What was wrong / what I changed:** [Member: describe your own correction, or write “Nothing” if accurate.]
- **What I learned:** [Member: write your own learning.]

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.

## Session 04 entries (draft — member must confirm)

### 2026-12-03 – UI labels and the save-from-dictionary flow (Reviewer draft)
- **Goal:** make the vocabulary and dictionary forms usable with keyboard and role-based E2E locators.
- **Key prompt(s):** "Add real labels to every input, show a clear error when a dictionary result has no English meaning, and keep the current layout."
- **What the agent did:** added `<label htmlFor>` for dictionary query, word, reading, meaning and saved-vocabulary search, plus `role="alert"` messages in `client/src/App.tsx`.
- **What I checked:** read the JSX diff; ran the Playwright flow with `getByLabel`/`getByRole` locators (passes).
- **What was wrong / what I changed:** the save error was initially rendered only in the vocabulary view; moved it into the dictionary view as well.
- **What I learned:** Accessible labels double as stable E2E locators.
