# AI Engineering Log – Thanh Nguyên (Nihongo Quick; proposed Product/Spec Owner — confirm)

> Draft entry based on the actual local US-04 change. It does not assert that Thanh Nguyên personally prompted, edited, or reviewed it. Confirm or replace personal details before submission.

## Entry

### 2026-12-03 – Draft: US-04 search saved vocabulary
- **Goal:** Proposed responsibility: let the learner find saved entries by word, reading, or meaning, with a clear no-match state.
- **Key prompt(s):** User instruction to Codex: implement US-04 from the saved plan with client-side filtering only; avoid API/schema/dependency changes and do not run test, build, or lint commands. This is not attributed as Thanh Nguyên's personal prompt.
- **What the agent did:** Added a search field and case-insensitive filtering over the existing vocabulary array, including an empty-result message. An empty query shows the full list. Local story commit: `a269350`.
- **What I checked:** Codex reviewed the changed `App.tsx` diff for scope. No test, build, lint, or manual UI check was run. Thanh Nguyên must add only the checks she personally performs.
- **What was wrong / what I changed:** The original list rendered every saved entry and had no search field. Codex added the behavior from the acceptance criteria; Thanh Nguyên's personal contribution needs confirmation.
- **What I learned:** Draft lesson: make each search field and the no-match behavior explicit in acceptance criteria.
- **Collaboration:** Proposed pairing with Văn Thành to review the acceptance criteria and the small UI diff. No pair review is claimed here.

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.
