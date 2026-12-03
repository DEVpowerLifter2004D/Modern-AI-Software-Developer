# LAB06 – Submission Guide

## 1. Lab goal (from Lab06_Rapid_UI_and_MVP.md)

Explore two UI options quickly, integrate the chosen one into the existing app without replacing
the backend, define design tokens, check responsiveness and accessibility, and present the MVP.

## 2. Original deliverables – M2

| Deliverable | Evidence |
|---|---|
| Main flow works end-to-end in the UI (real API, real DB) | live demo |
| New UI integrated, design tokens in place | PR `feat/ui-…` |
| Responsive + accessibility check done | checklist in the PR description |
| MVP feedback as issues | GitHub issues labelled `mvp-feedback` |

## 3. What the team has done

- Two options (list vs cards) built as local prototypes with real screenshots.
- Option B (cards) integrated into `client/src/App.tsx`, real API only.
- `client/src/styles/tokens.css` + `app.css`, no inline styles.
- Playwright checks: no horizontal scroll at 375 px, Tab order, 3 px focus outline, labels,
  contrast ratios.
- One real UI bug found and fixed (invisible active-tab label on hover).
- Demo script, feedback form and `mvp-feedback` issue template prepared.
- Role rotation proposed in `README.md`.

## 4. Files to upload to Google Drive (this folder)

```
LAB06/
├── lab06-submission-guide.md
├── GitHub.md
├── CLAUDE.md
├── README.md
├── docs/lab06-ui.md
├── docs/ui/ (8 screenshots: 2 options + final app)
├── ui/option-a-list.html
├── ui/option-b-cards.html
├── e2e/vocab.spec.ts
├── pr/lab06-ui.md
├── logs/ (5 member logs)
└── exit-tickets/ (5 files)
```

## 5. GitHub branch

`feature/session06-lab06` (local only, not pushed).

## 6. Pull request

UI feature PR required: `pr/lab06-ui.md`. No PR URL exists yet.

## 7. Real evidence

- Screenshots are from the running app with 4 seeded words, not mock data.
- E2E passed after the UI change.
- Contrast ratios were computed from the token values; keyboard/focus results came from a
  Playwright run.

## 8. Remaining checks / confirmations

- **App generator not used:** no v0/Bolt/Lovable account. Two complete prompts are ready; if a
  member generates a version, it must be labelled as generated.
- **Lighthouse not measured**; manual checks are documented instead.
- **M2 live demo and real feedback** have not happened. No `mvp-feedback` issue exists yet.
- Role rotation needs team confirmation.

## 9. Exit tickets (LMS)

Five files: one thing the app generator does better and one thing it does worse than the agent.

## 10. PowerShell push command

```powershell
git push -u origin feature/session06-lab06
```
