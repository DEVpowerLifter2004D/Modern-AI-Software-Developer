# PR – Lab 06: Rapid UI (M2)

## What & why
Integrates the chosen card layout into the real app and establishes a design token system, so
the main flow (Dictionary → Vocabulary → Quiz) is usable on a phone and demo-ready.

## What changed
- `client/src/styles/tokens.css`: primary/accent/neutral colours, two heading sizes, body and
  small sizes, and a 4 px spacing scale.
- `client/src/styles/app.css`: token-based styles, responsive rules for ≤600 px, visible focus
  ring, skip link.
- `client/src/App.tsx`: card layout for vocabulary and dictionary results, one-column quiz
  options on mobile, no inline style object.
- `client/src/main.tsx`: loads the two stylesheets.
- `ui/option-a-list.html`, `ui/option-b-cards.html`: the two compared options.
- `docs/lab06-ui.md`, `docs/ui/*.png`: decision, prompts, checks and screenshots.

## UI decision
Option B (cards) was chosen because word + reading + meaning stay together on a 375 px screen
and the saved list is small by design. Option A was denser but wrapped awkwardly on mobile.

## App generator
No v0/Bolt/Lovable account was available, so **no generated component was used**. Both options
are local prototypes and their screenshots are real. The two complete generator prompts are in
`docs/lab06-ui.md` for a member who has an account.

## Responsive + accessibility checklist
- [x] No horizontal scroll at 375 px (Playwright: `scrollWidth <= clientWidth` → true)
- [x] Tab order reaches skip link, three nav buttons and the first input
- [x] Visible focus: `outline: solid 3px` on every focused element
- [x] Every input has a label (5 labelled inputs; `getByLabel` used by tests)
- [x] Contrast: body 16.16:1, button 7.49:1, muted 5.31:1, alert 6.21:1
- [ ] Lighthouse accessibility ≥ 90 — not measured (Lighthouse unavailable here)
- [x] No images, so no alt text applies

## Bug found by the check
The active navigation tab turned into green text on a green background when hovered, which made
its label invisible. The hover rule now excludes the active tab.

## How it was tested
- `npm run test:e2e` → 1 passed after the markup change (role/label locators unchanged).
- `npm test` → server 31 + client 11 passing.
- `npm run build --workspace=client` → pass.
- Screenshots taken from the running app at 1280 px and 375 px.

## Not verified
- Lighthouse score not measured.
- No real MVP feedback received, so no `mvp-feedback` issue exists yet.
- Role rotation in `README.md` is a proposal awaiting team confirmation.
