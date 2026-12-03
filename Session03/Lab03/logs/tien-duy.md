# AI Engineering Log – Tiến Duy (Nihongo Quick; proposed Tech Lead — confirm)

> Draft entry based on the actual local US-02 change. It does not assert that Tiến Duy personally prompted, edited, or reviewed it. Confirm or replace personal details before submission.

## Entry

### 2026-12-03 – Draft: US-02 Jisho result rendering
- **Goal:** Proposed responsibility: align the dictionary result display with Jisho's real response so the learner can read and save the Japanese form, reading, and meaning.
- **Key prompt(s):** User instruction to Codex: use the prepared US-02 plan, keep the change small, read the diff, and leave manual acceptance checks for the user. This is not attributed as Tiến Duy's personal prompt.
- **What the agent did:** Added a typed Jisho result shape and changed the UI and save-form prefill to read `word` and `reading` from `japanese[0]`; updated the server response type. Local story commit: `531e315`.
- **What I checked:** Codex reviewed the changed files with `git diff`. No test, build, lint, or manual browser check was run. Tiến Duy must add only the checks he personally performs.
- **What was wrong / what I changed:** The previous UI expected top-level `item.word` and `item.reading`, although the actual response nests those values under `japanese`. Codex corrected the mapping; Tiến Duy's personal contribution needs confirmation.
- **What I learned:** Draft lesson: inspect a real API response before writing the client type or rendering path.
- **Collaboration:** Proposed pairing with Quang Anh to compare the API response contract. No pair review is claimed here.

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.
