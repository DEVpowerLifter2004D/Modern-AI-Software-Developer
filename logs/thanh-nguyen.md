# AI Engineering Log – Thanh Nguyên (Nihongo Quick; proposed Product/Spec Owner — confirm)

> Individual. File: `logs/thanh-nguyen.md` in the team repo. At least **one entry per week** from Session 3.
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

### 2026-12-03 – Acceptance criteria review for US-03 and US-04 (Product draft)
- **Goal:** turn PRD acceptance criteria into tests a reviewer can trace.
- **Key prompt(s):** "For each acceptance criterion of US-03 and US-04, write one test that fails without the behaviour."
- **What the agent did:** one test per criterion in `client/src/lib/vocab.test.ts`, `client/src/App.test.tsx` and `server/tests/vocab.test.ts`.
- **What I checked:** mapped each test name back to `docs/PRD.md`; confirmed no test asserts behaviour the PRD does not require.
- **What was wrong / what I changed:** the draft still needs the Product owner to confirm the "first meaning only" rule for saved dictionary results.
- **What I learned:** A test name is a specification; vague names hide missing requirements.

### 2026-12-03 – Quiz acceptance criteria (Product draft)
- **Goal:** make US-05/US-06 testable and prevent unanswerable questions.
- **Key prompt(s):** "Write acceptance tests for a quiz that uses only saved words and always has a correct option."
- **What the agent did:** encoded the "at least two words" and "only saved meanings" rules in `server/src/lib/quiz.ts` and its tests.
- **What I checked:** compared each test to US-05/US-06 in `docs/PRD.md`; confirmed the 409 message tells the user what to do.
- **What was wrong / what I changed:** the PRD does not decide how many questions a quiz has; the implementation limits it to 5 and this is flagged for the Product owner to confirm.
- **What I learned:** Business rules such as "never invent options" belong in the domain function, not the UI.

### 2026-12-03 – Choosing the UI option (Product draft)
- **Goal:** choose between list and cards using the learner's flow, not taste.
- **Key prompt(s):** "Which layout keeps word, reading and meaning together on a 375 px phone?"
- **What the agent did:** produced both prototypes and documented the trade-offs in `docs/lab06-ui.md`.
- **What I checked:** compared both at 375 px; the list wraps the meaning away from its word, the card grid becomes one readable column.
- **What was wrong / what I changed:** density was the only argument for the list; the PRD's small personal list makes density less important, so cards were chosen.
- **What I learned:** A UI choice should cite a user flow, not a preference.

### 2026-12-03 – Scope decision for security (Product draft)
- **Goal:** state clearly what security applies to a single-user app.
- **Key prompt(s):** "Which of the lab's security checks do not apply because PRD says single-user?"
- **What the agent did:** documented authentication, password storage and ownership checks as not applicable, with the consequence of not exposing the API publicly.
- **What I checked:** matched the statement against `docs/PRD.md` section 7 (Out of scope).
- **What was wrong / what I changed:** the first draft implied the app was "secure"; softened to "no auth by design, do not expose publicly".
- **What I learned:** An out-of-scope security control still needs its risk written down.

### 2026-12-03 – Judging review findings (Product draft)
- **Goal:** decide which review comments are real defects versus design choices.
- **Key prompt(s):** "For each AI comment, is it a defect or intended behaviour?"
- **What the agent did:** marked the CORS no-Origin comment as not a defect because local CLI use needs it, and marked the quiz duplicate-id finding as a real defect.
- **What I checked:** read `app.ts` CORS comment and `scoreQuiz`; asked whether the UI could ever produce the duplicate case (it cannot).
- **What was wrong / what I changed:** the PRD does not state a maximum number of quiz questions; the 5-question limit remains an assumption for the Product owner to confirm.
- **What I learned:** Review findings need a product rule to be judged, not just code reading.

### 2026-12-03 – Release scope check (Product draft)
- **Goal:** confirm all Must stories are complete before a release candidate.
- **Key prompt(s):** "Map each of US-01..US-06 to the code and a test."
- **What the agent did:** checked CRUD (US-01), dictionary (US-02), save-from-result (US-03), saved search (US-04), quiz (US-05) and score (US-06) against routes and tests.
- **What I checked:** each story has at least one passing test; no Must story is missing.
- **What was wrong / what I changed:** US-04 was missing from the integrated Lab03 baseline and was added in Lab04; recorded rather than hidden.
- **What I learned:** A release checklist is a traceability exercise, not a demo.

## Final reflection – Thanh Nguyên (draft, needs my confirmation)
- **What I learned about working with AI:** a precise acceptance criterion is a better prompt than a
  long description; the agent follows the criterion, not the intention behind it.
- **Where AI helped most:** checking all six Must stories against routes and tests, and drafting the
  PRD sections I then edited for scope.
- **One AI mistake I caught:** an early PRD draft invented user research we never did. I removed it;
  the final report says the user hypothesis is unvalidated.
- **How I checked:** traced each story to a screen and a passing test; rejected anything without one.
- **When I trust it / when I do not:** I trust it to summarise what exists; I do not trust it to
  describe users, priorities or feedback we have not collected.
