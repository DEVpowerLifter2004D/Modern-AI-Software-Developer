# Washi / sumi UI handoff

## Design direction

Continuation and verification of the existing redesign, not a replacement. Nihongo Quick is a single-user Japanese–English dictionary and vocabulary practice app with Vietnamese controls. The primary workflow remains **search → confirm/save → review → quiz**.

The direction is a Japanese study notebook, adapted from Minimal Editorial Product: warm paper, sumi-like ink, thin rules, and Japanese typography as the content rather than decorative illustrations. No gradients, glass, emoji icons, fabricated Common/JLPT tags, or marketing hero sections.

## Tokens and layout

- Source of truth: `client/src/styles/tokens.css`.
- Paper `#f3eee4`, surface `#faf7f0`, ink `#1f1b16`, pine action `#24574a`, vermilion `#b83b26` for the stamp and answer/error-related feedback.
- Be Vietnam Pro for Vietnamese UI; Shippori Mincho for Japanese. Both were confirmed loaded in Chromium with representative Vietnamese/Japanese text.
- Spacing: 4/8/12/16/24/32/48/64px. Controls/cards have 4px corners; no elevation or decorative shadows.
- Sparse, consistent SVG check/cross icons; typography supplies the rest of the hierarchy.
- Functional 180ms state transitions, disabled under `prefers-reduced-motion`.
- Dictionary: numbered, ruled entries, not nested cards. Vocabulary: study cards with larger Japanese words. Quiz: one dominant word, explicit feedback and advance.
- Mobile: fixed three-action bottom navigation with content padding. Tablet/desktop: underlined header navigation and two/three-column vocabulary layouts.

## Implementation

The existing APIs, dictionary-to-form confirmation, and server-side scoring are preserved. “Đã lưu” is derived from actual persisted vocabulary, not a fabricated local success state.

The continuation fixed two browser-confirmed accessibility/navigation defects in `client/src/App.tsx`:

1. Opening a dictionary draft now focuses its form and returns to the top. Switching views focuses the new heading instead of leaving the user at the old scroll position.
2. Quiz number/arrow shortcuts operate only while focus is inside the quiz. Navigation no longer accidentally answers questions.

`e2e/ui.spec.ts` adds regression checks without changing the existing unit-test assertions. `playwright.config.ts` accepts `E2E_CLIENT_PORT` so an unrelated application on port 5173 does not have to be stopped.

## Verification

- `npm test`: **55 passed** (41 server, 14 client).
- `npm run lint`: passed. Additional ESLint check of the new E2E test and Playwright config: passed.
- `npm run build --workspace=client`: passed.
- Playwright: **7 passed**, including the existing real-API CRUD flow using the test database. The six UI checks mock API data and do not modify development vocabulary.
- Responsive coverage: 375×667, 768×1000, 1440×1000; no horizontal overflow in all three views. On mobile, the focused advance button is above the bottom navigation.
- Quiz coverage: focus-scoped shortcuts, persistent wrong/correct feedback, explicit advance, scoring failure/retry without losing answers, and restart.
- Calculated contrast: ink/paper **14.81:1**, muted/paper **5.05:1**, white/pine **8.28:1**, vermilion/pale-red **4.68:1**, control-border/surface **3.54:1**.
- Browser screenshots are generated under `test-results/ui-dictionary-vocabulary-and-quiz-fit-a-<width>px-viewport-chromium/`. Earlier screenshots in this directory are retained, not overwritten.

To reproduce on the preview port (PowerShell):

```powershell
$env:E2E_CLIENT_PORT = '5174'
npm run test:e2e
```

Keep port 3000 free before running E2E so Playwright starts the API against its isolated test database rather than reusing a development server.

## Anti-slop check and trade-offs

- **AI Slop Score: 1/10** — product-specific palette, typography, ruled dictionary, no visual effects; vocabulary cards retain a familiar grid.
- **Distinctiveness: 8/10** — coherent study-notebook identity and large Japanese word treatment; the surrounding app shell is deliberately conventional.
- **Implementation Readiness: 9/10** — concrete tokens, layouts, keyboard rules, responsive regression checks and documented limitations.

Remaining limitations:

- Full client TypeScript checking reports three unsupported `exact` options in the pre-existing `App.test.tsx` at lines 138, 152 and 181. The tests still run successfully. They were left untouched because project policy requires approval before changing tests to fix failures; approval was not received.
- The first navigation unit test emits existing React `act(...)` warnings. No warning suppression was added.
- Google Fonts require a network connection; offline fallback typography may differ. No new dependency was added.
- Verified in Chromium, not on physical iOS/Android devices or every browser. This is a basic accessibility review, not a full screen-reader audit.
