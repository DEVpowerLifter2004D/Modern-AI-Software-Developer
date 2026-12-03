# AI Engineering Log – Ngọc An (Nihongo Quick; proposed QA/Test Lead — confirm)

> Draft entry based on the actual story plans and local diffs. It does not claim that Ngọc An ran checks. Confirm or replace personal details before submission.

## Entry

### 2026-12-03 – Draft: acceptance checks for US-02 and US-04
- **Goal:** Proposed responsibility: prepare manual checks for Jisho result rendering and saved-vocabulary search, then record only the outcomes personally observed.
- **Key prompt(s):** User instruction to Codex: keep the prepared acceptance criteria and manual verification steps with each PR, but do not run tests, builds, or lint. This is not attributed as Ngọc An's personal prompt.
- **What the agent did:** Recorded manual steps: search `student` and inspect Japanese form/reading/definition; match saved entries by word, reading, and meaning; inspect no-match and cleared-query states. Implemented both small UI changes on separate story branches.
- **What I checked:** Codex reviewed the source diff only. The app was not run and no manual acceptance check or automated test was performed in this turn. Ngọc An must add results only after personally checking them.
- **What was wrong / what I changed:** US-02 displayed top-level Jisho fields and US-04 had no search/no-match state. Codex addressed both; Ngọc An's own review and any corrections remain unconfirmed.
- **What I learned:** Draft lesson: write a reproducible manual step for every acceptance criterion and never report an unrun check as passed.
- **Collaboration:** Proposed coordination with both story owners to check the criteria; no team test session is claimed here.

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.
