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

### 2026-12-03 – Quiz UI flow (Reviewer draft)
- **Goal:** one question at a time, immediate correction, clear final score.
- **Key prompt(s):** "Rework the quiz view to use the API, disable options after a choice, and list wrong answers at the end."
- **What the agent did:** replaced the local quiz state in `client/src/App.tsx` with API-loaded questions and a server-scored result view.
- **What I checked:** read the JSX; ran the client tests (11 pass) and the build.
- **What was wrong / what I changed:** the old version advanced to the next question before the user could read the correction; the new flow keeps the correct answer visible for 900 ms.
- **What I learned:** Feedback timing is part of the UX requirement, not a detail.

### 2026-12-03 – Accessibility and responsive review (Reviewer draft)
- **Goal:** verify the new layout at 375 px and with the keyboard only.
- **Key prompt(s):** "Check Tab order, focus visibility, labels and contrast, and fix what is broken."
- **What the agent did:** added a skip link, focus-visible outline, and a mobile media query; measured the results with Playwright.
- **What I checked:** Tab order (skip link → 3 nav buttons → input), 3 px outline on each, `scrollWidth <= clientWidth` true, contrast 16.16 / 7.49 / 5.31 / 6.21.
- **What was wrong / what I changed:** the active tab label disappeared on hover; fixed by excluding the active class from the hover rule.
- **What I learned:** Accessibility checks find real defects, not just rubric items.

### 2026-12-03 – Input limits and error responses (Reviewer draft)
- **Goal:** stop oversized input and remove internals from error bodies.
- **Key prompt(s):** "Bound every field, cap the body size, and return JSON errors without stacks."
- **What the agent did:** max lengths in `validation.ts`, `express.json({limit:'16kb'})`, a JSON error handler in `app.ts`.
- **What I checked:** the three limit tests (101 chars, 501 chars, 200 kB) and the malformed-JSON test asserting no `SyntaxError` in the body.
- **What was wrong / what I changed:** the first limit values (100 / 100) were too tight for a definition; meaning was raised to 500 with the Product owner's rule.
- **What I learned:** Error handling is part of the API contract; HTML errors break JSON clients.

### 2026-12-03 – Wrong hypothesis case (Reviewer draft)
- **Goal:** record an honest case where the agent guessed wrong.
- **Key prompt(s):** "Here is my hypothesis: the loose == causes ?done=false to fail. Check it."
- **What the agent did:** found that `Boolean("false")` is `true`, so changing `==` to `===` alone would not fix anything; the flag now parses explicitly.
- **What I checked:** the failing assertion `expected +0 to be 7` before the fix and the passing filter after it.
- **What was wrong / what I changed:** the first hypothesis was rejected after reading the runtime value, and the note went into `docs/bug-hunt.md`.
- **What I learned:** A hypothesis is only useful if you can state what evidence would disprove it.

### 2026-12-03 – Client API URL (Reviewer draft)
- **Goal:** let the same client build call a local or deployed backend.
- **Key prompt(s):** "Route every fetch through one API base URL that comes from VITE_API_URL."
- **What the agent did:** `client/src/lib/api.ts`, `vite-env.d.ts`, and replaced all fetch URLs in `App.tsx`.
- **What I checked:** client tests still match `/api/vocab` with an empty base; the build succeeds; the Vercel config sets the env var.
- **What was wrong / what I changed:** the first version appended `/api` twice; the helper now takes complete paths.
- **What I learned:** One indirection point for the backend URL prevents a class of deploy bugs.

## Final reflection – Văn Thành (draft, needs my confirmation)
- **What I learned about working with AI:** UI work needs a visual check; the agent cannot see the
  result, so a screenshot or the running app is the only proof.
- **Where AI helped most:** producing two comparable prototypes and the first version of the card UI
  and design tokens, which I then adjusted.
- **One AI mistake I caught:** the active tab was invisible after the card redesign — the agent had
  dropped the selected style. Only the screenshot showed it.
- **How I checked:** 375 px width, keyboard tab order, focus ring, contrast values, and one full
  E2E run of the create → see → delete flow.
- **When I trust it / when I do not:** I trust it for layout variants to choose from; I do not trust
  its opinion that something "looks good".
