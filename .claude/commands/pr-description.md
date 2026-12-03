---
description: Write a PR description from the current branch diff, using the PRD story and real test results
argument-hint: [user story id, e.g. US-05]
---
Write a pull-request description for the current branch.

Steps:
1. Run `git diff main...HEAD --stat` and `git diff main...HEAD` and read the changes.
2. Read `docs/PRD.md` and find the user story in the arguments (`$ARGUMENTS`). Use its acceptance criteria.
3. If a test command is documented in `CLAUDE.md`, run it and use the real result. Never invent a test result.
4. Produce this Markdown, ready to paste into the PR:

```
## What & why
Closes <story id>. One or two sentences.

## What changed
- <file or area>: <change> (only changes present in the diff)

## Acceptance criteria
- [ ] <criterion> — covered by <test name> (or "not covered")

## How it was tested
- <command>: <real result>

## Not verified / follow-ups
- <anything you could not check>
```

Rules:
- Never claim a test, review or deployment that did not happen.
- Do not list files that are not in the diff.
- If the branch contains unrelated changes, say so instead of hiding them.
