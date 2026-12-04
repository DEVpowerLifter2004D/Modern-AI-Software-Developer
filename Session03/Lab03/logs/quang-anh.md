# AI Engineering Log – Quang Anh (Nihongo Quick; proposed Security & DevOps Lead — confirm)

> Draft entry based on the actual local US-02 change and the existing proxy. It does not assert that Quang Anh personally prompted, edited, or reviewed it. Confirm or replace personal details before submission.

## Entry

### 2026-12-03 – Draft: US-02 Jisho response contract
- **Goal:** Proposed responsibility: keep the Jisho integration using the backend proxy and make its response type match the provider's nested JSON.
- **Key prompt(s):** User instruction to Codex: inspect the prepared US-02 plan and real response shape, change only the necessary type/rendering files, and leave checks for manual review. This is not attributed as Quang Anh's personal prompt.
- **What the agent did:** Updated the server's Jisho item type to represent optional `japanese[]` entries containing `word` and `reading`. The existing proxy still uses `q`, `Accept`, `User-Agent`, and upstream status/content-type checks. The change is on `feat/us-02-jisho-results`.
- **What I checked:** Codex inspected the diff. No request to Jisho, automated test, build, lint, or manual API check was performed in this implementation turn. Quang Anh must record any personal checks separately.
- **What was wrong / what I changed:** The old type described `word` and `reading` at the top level. Codex aligned it with the nested response; Quang Anh's personal contribution needs confirmation.
- **What I learned:** Draft lesson: base provider types on the actual response contract and keep upstream failures from being parsed as valid JSON.
- **Collaboration:** Proposed pairing with Tiến Duy on the Jisho response contract. No human review or approval is claimed here.

---

## Final reflection (Session 10, ~1 page)
1. How did your way of working with the agent change from Session 1 to Session 9?
2. One situation where the agent saved you a lot of time, and one where it cost you time.
3. Which parts of the product can you explain line by line? Which parts can't you, and why?
4. Your personal rules for using coding agents from now on (3–5 rules).

> Leave this reflection blank until Session 10.
