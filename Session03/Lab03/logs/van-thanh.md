# AI Engineering Log – Văn Thành (Nihongo Quick; proposed Reviewer — confirm)

> Draft entry based on the actual local story diffs. It does not assert that Văn Thành performed a review. Confirm or replace personal details before submission.

## Entry

### 2026-12-03 – Draft: review US-02 and US-04 scope
- **Goal:** Proposed responsibility: inspect the two story diffs against their acceptance criteria and flag unrelated changes before any human approval.
- **Key prompt(s):** User instruction to Codex: keep one user story per branch, review the diff, and remove unrelated changes; do not create reviews or run test/build/lint commands. This is not attributed as Văn Thành's personal prompt.
- **What the agent did:** Prepared separate US-02 and US-04 commits, then integrated each into the local submission branch. US-02 changes Jisho response mapping; US-04 filters saved vocabulary. No human review was created.
- **What I checked:** Codex read the diffs and confirmed only the planned files changed for each story. No test, build, lint, or human review occurred. Văn Thành must record his own review and comments if he performs them.
- **What was wrong / what I changed:** The baseline had a Jisho field-shape mismatch and no saved-list search. Codex corrected those story gaps; Văn Thành's personal review/contribution remains unconfirmed.
- **What I learned:** Draft lesson: review one story at a time and compare each changed line to its acceptance criteria.
- **Collaboration:** Proposed pairing with Thanh Nguyên for US-04 review. No collaboration session is claimed here.

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.
