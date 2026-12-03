# Automations (Lab 05)

Two project-scope automations were added under `.claude/`, plus the official Playwright MCP
server configuration in `.mcp.json`. The files follow the Claude Code formats the lab asks
for. They were authored and reviewed in this repository; they have **not** been executed
through a logged-in Claude Code session, because the agent working here is not Claude Code.
That difference is stated wherever it matters instead of being hidden.

---

## Automation 1 – `/pr-description` slash command

### Goal
Writing the Lab 04/05 PR descriptions took a repeated pass over `git diff`, the PRD story and
the real test output every time. The command replaces that pass with one prompt.

### Design
- Type: project slash command, `.claude/commands/pr-description.md`.
- Input: an optional user-story id (`/pr-description US-05`).
- Reads: the branch diff, `docs/PRD.md`, `CLAUDE.md` test commands.
- Output: a Markdown PR body with What/why, changed files, acceptance-criteria checklist,
  real test results, and an explicit "not verified" section.
- Why a command and not a subagent: it is a fixed writing task with no investigation loop,
  so a prompt template is enough.

### How to run it
```
/pr-description US-05
```
Equivalent prompt for an agent without slash-command support: paste the command body and the
story id.

### Before vs. after
- Manual: read the diff, re-read the story, run tests, write and paste the body by hand.
- With the command: one prompt returns the draft; the author still checks every claim.
- **Time: not measured yet.** Method: run `/pr-description` on the next PR and record wall-clock
  time from invocation to accepted draft, and compare it with this Lab 04 PR body, which was
  written manually. No number is claimed until that measurement exists.

### Safety
- It may only write a description; it is told never to invent test results and to list a
  "not verified" section.
- The author must still verify the diff and the tests; the PR template's reviewer checklist
  is unchanged.

---

## Automation 2 – `code-reviewer` subagent

### Goal
A pre-PR review of the branch against the PRD and `CLAUDE.md`, so obvious issues are found
before a human reviewer spends time.

### Design
- Type: subagent, `.claude/agents/code-reviewer.md`.
- Tools: `Read, Grep, Glob, Bash` — no `Write`/`Edit`, so it cannot change the code it reviews.
- Input: the current branch diff plus `docs/PRD.md` and `CLAUDE.md`.
- Output: findings as `[HIGH|MED|LOW] file:line – problem – why – suggested fix`, then
  `Ready for PR: yes/no`.
- Why read-only: a reviewer that can edit tends to "fix" issues instead of reporting them, and
  the author loses the chance to understand the change.

### How to run it
```
Use the code-reviewer subagent on my branch.
```

### Before vs. after
- Manual self-review: open the diff, compare with the story, write findings.
- With the subagent: one request, same evidence, findings pre-sorted by severity.
- **Time: not measured yet.** Method: time one manual self-review of a 100–400 line diff and
  one subagent review of the same diff, both recorded in `docs/review-comparison.md` during
  Lab 08. That report is the measurement.

### Safety
- Read-only tool list; it is told not to edit files.
- It reports uncertainty as `[LOW] possible` instead of asserting a finding.
- Its findings are not accepted automatically: Lab 07 shows AI security review has a high
  false-positive rate, so every finding is verified in the code before a fix.

---

## MCP – Playwright server

`.mcp.json` registers the official server:
```json
{ "mcpServers": { "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] } } }
```
The equivalent Claude Code command is
`claude mcp add --scope project playwright -- npx @playwright/mcp@latest`.

**Status:** the configuration is committed, but the MCP server was **not** connected or used in
this session. The browser checks in this repository were done with the Playwright test runner
(`e2e/vocab.spec.ts`), which is a different tool. Screenshots taken for Lab 06 were captured
from the local preview, not through MCP.

## Risk of giving an agent more tools (exit-ticket answer)

Every added tool widens what a wrong instruction can do. The Playwright MCP can read pages
that contain untrusted text, and a browser tool can click real buttons. The mitigation used
here is the smallest tool set per role (a read-only reviewer), project-scope MCP only from the
official package, and human confirmation before any write or destructive action.
