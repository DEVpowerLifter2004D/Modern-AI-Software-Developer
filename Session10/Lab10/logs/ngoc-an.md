# AI Engineering Log – Ngọc An (Nihongo Quick; proposed QA/Test Lead — confirm)

> Individual. File: `logs/ngoc-an.md` in the team repo. At least **one entry per week** from Session 3.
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

### 2026-12-03 – Test suite, weak-test hunt and E2E (QA draft)
- **Goal:** reach at least 10 meaningful unit/API tests plus one E2E flow, and remove one weak test.
- **Key prompt(s):** "Propose edge cases for vocabulary CRUD and the dictionary proxy. Use role-based locators for the E2E test."
- **What the agent did:** 23 server tests, 10 client tests, the E2E spec `e2e/vocab.spec.ts`, and the Playwright config with both dev servers.
- **What I checked:** ran `npm test` (33 pass) and `npm run test:e2e` (1 pass); inspected the failing red run before implementation.
- **What was wrong / what I changed:** `PUT /api/vocab/:id` invalid-body test only checked the status code; replaced it with a JSON error assertion plus a read-back that the row is unchanged.
- **What I learned:** A status-only assertion can pass on a broken endpoint; assert the body and the stored state.

### 2026-12-03 – Quiz tests (QA draft)
- **Goal:** cover the quiz rules with unit and API tests.
- **Key prompt(s):** "Add tests for too few words, duplicate meanings, options, scoring and invalid payloads."
- **What the agent did:** `server/tests/quiz.test.ts` (8 tests) plus a client test for the 409 message.
- **What I checked:** ran `npm test` (server all pass, client 11) and confirmed the tests fail when the rule is removed by reading the assertions.
- **What was wrong / what I changed:** the option test initially asserted exact order, which would be flaky because options are shuffled; changed to set-based assertions.
- **What I learned:** Shuffled output needs membership assertions, not order assertions.

### 2026-12-03 – Regression check after the UI change (QA draft)
- **Goal:** make sure the new markup did not break the tested user flow.
- **Key prompt(s):** "Run the Lab04 E2E against the new UI; keep role and label locators."
- **What the agent did:** no test changes were needed; the E2E still passes.
- **What I checked:** `npm run test:e2e` (1 passed), `npm test` (31 server + 11 client), client build.
- **What was wrong / what I changed:** nothing in the tests; the one UI bug found was fixed in CSS, not by weakening a check.
- **What I learned:** Role-based locators are what let a redesign pass unchanged.

### 2026-12-03 – Security regression tests (QA draft)
- **Goal:** each fix has a test that fails without it.
- **Key prompt(s):** "Write regression tests for CORS, input limits and error responses."
- **What the agent did:** `server/tests/security.test.ts` with 6 tests.
- **What I checked:** ran the suite (37 pass), and reasoned that removing the CORS callback or the limits would fail the matching test.
- **What was wrong / what I changed:** the oversized-body test initially asserted 400; the body parser returns 413, so the expectation was corrected to the real status.
- **What I learned:** A regression test must assert the behaviour of the fix, including the exact status the framework produces.

### 2026-12-03 – Regression suite for the bug hunt (QA draft)
- **Goal:** one failing test per symptom, all green after the fix.
- **Key prompt(s):** "Write a failing test first for each of the five user reports."
- **What the agent did:** 9 regression tests in `bug-hunt-solved/tests/regression.test.js`.
- **What I checked:** ran them against the original source (8 failed, 1 passed) and against the fixed source (9 passed); the instructor's 3 basic tests still pass.
- **What was wrong / what I changed:** the "pages do not overlap" test passed even on the buggy code, so it was kept only as a companion to the page-1 test and noted as not sufficient alone.
- **What I learned:** A test that passes on the buggy code proves nothing about that bug.

### 2026-12-03 – Health and logging tests (QA draft)
- **Goal:** prove the health check fails correctly and errors carry a request id.
- **Key prompt(s):** "Test /health with a working and a failing database, and check X-Request-Id."
- **What the agent did:** `server/tests/health.test.ts` with 3 tests, using a mocked rejected `$queryRaw`.
- **What I checked:** 200 with `{status:'ok',db:'ok'}`, 503 with `{status:'error',db:'unavailable'}`, header matches the body `requestId`.
- **What was wrong / what I changed:** the existing security test compared the whole error body and broke when `requestId` was added; it now uses `toMatchObject`.
- **What I learned:** Adding a field to an error response is a breaking change for exact-match tests.

## Final reflection – Ngọc An (draft, needs my confirmation)
- **What I learned about working with AI:** tests are the cheapest way to keep an agent honest — a
  failing assertion is harder to argue with than a paragraph of explanation.
- **Where AI helped most:** generating the first drafts of unit tests and the regression tests for
  the five seeded bugs, which I reviewed for meaning rather than count.
- **One AI mistake I caught:** a test asserted only that the list rendered, so it passed even when
  the saved word was missing. I strengthened it to assert the word text.
- **How I checked:** ran the suite red first where the feature was missing, then green after the fix;
  never edited an acceptance test to make it pass.
- **When I trust it / when I do not:** I trust it to write a test that matches a stated criterion; I
  do not trust a green suite until I have seen at least one test fail for the right reason.
