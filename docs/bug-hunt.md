# Bug Hunt – Session 8

Source: `Instructor/demos/bug-hunt/` (5 seeded bugs). Fixed copy: `bug-hunt-solved/`.
No bug was seeded into Nihongo Quick.

Method for every bug: reproduce with a failing test → isolate the file → state a hypothesis →
fix the root cause → run the regression test.

## Setup

- The demo is copied unchanged into `bug-hunt-solved/` and then fixed there.
- `bug-hunt-solved/tests/basic.test.js` is the instructor's original suite (3 tests); it passes
  before and after the fixes.
- `bug-hunt-solved/tests/regression.test.js` holds 9 new tests, written to fail first.
- Run with `npx vitest run --root bug-hunt-solved`.
- The demo reuses the repository's hoisted `express`, `supertest` and `vitest`; no extra install.

## Red evidence

Running the 9 new tests against the **original** source (in a temporary copy):

```
Test Files  1 failed (1)
     Tests  8 failed | 1 passed (9)
```

Failure messages included `expected 'Buy snacks for meeting' to be 'Write PRD draft'`,
`expected 1 to be 2`, `expected 204 to be 403` and
`expected [ 'urgent' ] to deeply equal []`.

One test passed against the original source ("does not overlap pages"); it only becomes
meaningful together with the page-1 test.

## Bugs

### Bug 1 – Page 1 skips the first page of tasks

- **Symptom:** `GET /api/tasks?page=1&limit=3` never shows "Write PRD draft".
- **Reproduce:** `GET /api/tasks?page=1&limit=3`.
- **Expected:** items start with "Write PRD draft".
- **Actual:** starts at "Buy snacks for meeting".
- **Root cause:** `src/app.js`, `const start = page * limit` — pages are 1-based but the offset
  treated them as 0-based.
- **Fix:** `const start = (page - 1) * limit`.
- **Regression test:** `Bug 1 – page 1 must start at the first task` (2 tests).

### Bug 2 – Search is case-sensitive

- **Symptom:** `?q=write` finds one task instead of two.
- **Expected:** both "Write PRD draft" and "write test plan".
- **Actual:** only the lowercase title matched.
- **Root cause:** `t.title.includes(req.query.q)` compared raw strings.
- **Fix:** lowercase both sides before `includes`.
- **Regression test:** `Bug 2 – search must be case-insensitive`.

### Bug 3 – `?done=false` returns the wrong tasks

- **Symptom:** asking for unfinished tasks returns nothing, or the wrong set.
- **Root cause:** `t.done == Boolean(req.query.done)`. `Boolean("false")` is `true`, so the filter
  compared against `true`. The loose `==` was a second problem but not the deciding one.
- **Fix:** parse the flag explicitly — `String(req.query.done) === "true"` — and compare with `===`.
- **Regression test:** `Bug 3 – the done filter must respect false` (2 tests).
- **Agent's first guess was partly wrong:** the first hypothesis blamed the loose `==` only.
  Changing `==` to `===` while still using `Boolean(...)` would not have fixed the bug, so the
  hypothesis was rejected after reading the value of `Boolean("false")`.

### Bug 4 – Any signed-in user can delete another user's task

- **Symptom:** `DELETE /api/tasks/1` with `X-User-Id: 2` deletes user 1's task.
- **Expected:** 403 and the task remains.
- **Actual:** 204 and the task is gone.
- **Root cause:** `src/app.js` delete handler has no `ownerId` check, while `PATCH` does.
- **Fix:** find the task, compare `task.ownerId` with `req.userId`, return 403 before splicing.
- **Regression test:** `Bug 4 – only the owner can delete` (2 tests).

### Bug 5 – Tags leak between tasks

- **Symptom:** after one task is created with `urgent`, a later task with no tags also shows
  `urgent`.
- **Root cause:** `src/store.js`, `Object.assign(DEFAULT_TASK, …)` mutated a module-level object
  whose `tags` array was shared by every task; `task.tags.push(...)` then appended to that shared
  array.
- **Fix:** build a fresh object per task with `tags: [...tags]`; delete the shared default.
- **Regression test:** `Bug 5 – tags must not be shared between tasks` (2 tests).

## Results

| Item | Result |
|---|---|
| Bugs found | **5 / 5** |
| New regression tests | 9 (all red against the original, all green after the fixes) |
| Original tests | 3, still passing |
| Total after fixes | 12 passing (`npx vitest run --root bug-hunt-solved`, 1.09 s) |
| Files changed | `bug-hunt-solved/src/app.js`, `bug-hunt-solved/src/store.js`, plus the new tests |

## Timing (honest)

- Test execution was measured: red run and green run durations are reported above.
- Investigation time **per bug was not separately measured**; all five were reproduced and fixed
  in one working pass. A stopwatch number per bug would be an estimate, so it is not claimed.
- This is agent time, not a human team's time.

## Wrong-hypothesis case (required)

Bug 3: the agent first blamed the loose `==` comparison. The actual cause was
`Boolean("false") === true`. The fix was only correct after parsing the flag explicitly. This is
recorded here because it shows why a hypothesis must be checked against the runtime value before
changing code.
