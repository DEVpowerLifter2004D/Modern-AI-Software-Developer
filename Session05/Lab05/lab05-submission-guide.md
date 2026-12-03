# LAB05 – Submission Guide

## 1. Lab goal (from Lab05_Extending_Your_Agent.md)

Turn two repeated workflows into a slash command/skill and a read-only subagent, connect an
MCP server, write `docs/automations.md`, and build Feature 4 using an automation.

## 2. Original deliverables

| Deliverable | Evidence |
|---|---|
| 2 automations | files in `.claude/commands`, `.claude/skills`, `.claude/agents` or `.mcp.json` |
| Write-up | `docs/automations.md` |
| Feature 4 merged | PR that mentions the automation used |

## 3. What the team has done

- `/pr-description` project command (PR body from the real diff and PRD story).
- `code-reviewer` subagent with read-only tools (`Read, Grep, Glob, Bash`).
- Playwright MCP registered in `.mcp.json` (official `@playwright/mcp`).
- `docs/automations.md` with Goal / Design / How to run / Before vs. after / Safety.
- Feature 4: Quick Quiz from saved vocabulary with server-side scoring.

## 4. Files to upload to Google Drive (this folder)

```
LAB05/
├── lab05-submission-guide.md
├── GitHub.md
├── CLAUDE.md
├── .mcp.json
├── .claude/commands/pr-description.md
├── .claude/agents/code-reviewer.md
├── docs/automations.md
├── pr/lab05-quiz.md
├── logs/ (5 member logs)
├── exit-tickets/ (5 files)
├── pr/lab05-quiz.md
└── tests/quiz.test.ts
```

## 5. GitHub branch

`feature/session05-lab05` (local only, not pushed).

## 6. Pull request

Feature 4 PR is required and must mention the automation used: `pr/lab05-quiz.md`.
No PR URL exists yet.

## 7. Real evidence available

- 8 new quiz tests plus the existing suite pass locally.
- `.claude/` automation files are in the repository.
- MCP configuration file is committed.

## 8. Remaining checks / confirmations

- **MCP not connected or executed.** The Playwright MCP was not used to open the app or take a
  screenshot; browser checks used the Playwright test runner instead.
- **Slash command not executed in Claude Code.** The environment is not a logged-in Claude Code
  session; the command file is a deliverable, not proof of a run.
- Before/after times are pending; the measurement method is in `docs/automations.md`.
- Each member must confirm their log entry.

## 9. Exit tickets (LMS)

Five files in `exit-tickets/`: one risk of giving an agent more tools, and how to limit it.

## 10. PowerShell push command

```powershell
git push -u origin feature/session05-lab05
```
