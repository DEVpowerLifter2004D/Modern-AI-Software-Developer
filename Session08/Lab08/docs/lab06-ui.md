# Lab 06 – Rapid UI & MVP

## 1. Two UI options

Both options use the same Vietnamese sample data (学生, 先生, 水, 食べる) and the same
navigation, so the comparison is only about layout.

| Option | Layout | Files | Screenshots |
|---|---|---|---|
| A – List | One compact row per word, meaning in a middle column | `ui/option-a-list.html` | `docs/ui/option-a-list-desktop.png`, `docs/ui/option-a-list-mobile.png` |
| B – Cards | Responsive card grid, one card per word | `ui/option-b-cards.html` | `docs/ui/option-b-cards-desktop.png`, `docs/ui/option-b-cards-mobile.png` |

### App generator status (not used)

No v0 / Bolt / Lovable account was available, so **no component came from an external app
generator**. The two prototypes above were hand-built as local HTML and the screenshots were
taken from them. The prompts below are ready for a team member who has an account; if either
prototype is replaced by a generated one, say so in the PR.

**Option A prompt**
```
Design the "Vocabulary" screen for Nihongo Quick, a web app for a single Vietnamese learner
of Japanese. Users need to: search their saved words, edit a word, delete a word.
Data shown: Japanese word, kana reading, Vietnamese/English meaning, using realistic sample
data (学生/がくせい/sinh viên, 先生/せんせい/giáo viên, 水/みず/nước, 食べる/たべる/ăn).
Style: clean, calm, mobile-first, lots of white space, one deep green accent, list layout with
one row per word and the actions on the right.
Use React + TypeScript + Tailwind. Components only, no backend, mock data in a separate file.
```

**Option B prompt**
```
Design the "Vocabulary" screen for Nihongo Quick, a web app for a single Vietnamese learner
of Japanese. Users need to: search their saved words, edit a word, delete a word.
Data shown: Japanese word, kana reading, Vietnamese/English meaning, using realistic sample
data (学生/がくせい/sinh viên, 先生/せんせい/giáo viên, 水/みず/nước, 食べる/たべる/ăn).
Style: clean, calm, mobile-first, lots of white space, one deep green accent, card grid where
each word is a card with the reading under the word and the actions at the bottom.
Use React + TypeScript + Tailwind. Components only, no backend, mock data in a separate file.
```

## 2. Decision

**Option B (cards) was integrated.** Reasons, in PRD terms:

- The learner's repeated action is scanning the saved list before a quiz; cards give each word
  more visual weight and keep word + reading + meaning together on a phone.
- At 375 px the card layout becomes a single column with no horizontal scrolling, while the
  list layout needs a wrapped row that separates the meaning from its word.
- Option A's row is denser, which is better for dozens of words, but the PRD targets a small
  personal list and a quiz of up to 5 questions.

Nothing from the prototypes was copied into the app as mock data: the same JSX was rewritten in
`client/src/App.tsx` to call the real API.

## 3. Integration

- `client/src/styles/tokens.css` defines the design system: primary `#2f5d50`, accent `#c2571f`,
  neutral greys 50–900, two heading sizes (`2rem`, `1.25rem`), body `1rem`, small `0.875rem`,
  and a 4 px spacing scale from `--space-1` to `--space-7`.
- `client/src/styles/app.css` uses only those tokens for colour and spacing. Inline styles were
  removed from `App.tsx`; no Tailwind was added.
- No server change was made for the UI.
- Unused prototype markup was not copied into the app; there are no unused components.

Screenshots of the integrated app: `docs/ui/final-vocabulary-desktop.png`,
`docs/ui/final-vocabulary-mobile.png`, `docs/ui/final-quiz-desktop.png`,
`docs/ui/final-dictionary-mobile.png`.

## 4. Responsive and accessibility check

Checked with Playwright against the running app (Chromium), viewport 375 × 812 unless noted.

| Check | Result |
|---|---|
| No horizontal scrolling at 375 px | Pass — `scrollWidth <= clientWidth` returned `true` |
| Keyboard reachability and order | Pass — Tab order: skip link → Tra từ → Từ vựng → Quick Quiz → first input |
| Visible focus | Pass — every focused element had `outline: solid 3px` |
| Every input has a label | Pass — five labelled inputs (`htmlFor` + `id`); checked in the DOM and by `getByLabel` in tests |
| Text contrast | Pass — body 16.16:1, button 7.49:1, muted 5.31:1, alert 6.21:1 |
| Images have alt text | Not applicable — the app has no images |
| Lighthouse accessibility ≥ 90 | **Not measured** — Lighthouse was not available in this environment. The manual checks above are the substitute, not a replacement. |

Bug found and fixed during the check: hovering the active navigation tab changed its text to the
same green as its background, making the label invisible. The hover rule now excludes the active
tab (`app.css`).

## 5. E2E after the UI change

`npm run test:e2e` → 1 passed (create → see in list → delete) with the card markup. The E2E
locators are role/label based, so they survived the layout change.

## 6. MVP checkpoint

### 3-minute demo script

1. **(20 s) User and problem:** "Một người mới học tiếng Nhật cần tra từ, lưu lại và ôn nhanh
   trong một chỗ, không muốn mở nhiều ứng dụng."
2. **(90 s) Main flow, live:** Tra từ "学生" → chọn "Lưu vào từ vựng" → xem thẻ từ trong Từ vựng
   → tìm lại bằng ô tìm kiếm → mở Quick Quiz và trả lời một câu.
3. **(30 s) What is next:** "Thêm nhiều từ hơn và cải thiện quiz theo phản hồi của lớp."

### Feedback form (for the observing team)

```
What worked?
What was confusing?
One must-fix?
```

### GitHub issue template for real feedback (`mvp-feedback`)

```
Title: [mvp-feedback] <one-line summary>
Label: mvp-feedback
Body:
- What happened:
- What I expected:
- Where (screen / step):
- Priority suggested by the reporter: high / medium / low
```

Only real feedback goes into issues. **No instructor or classmate feedback has been received
yet**, so no `mvp-feedback` issue exists at this point.

## 7. Role rotation (for team confirmation)

| Member | Starting role | Role after Session 06 |
|---|---|---|
| Tiến Duy | Tech Lead | QA/Test Lead |
| Thanh Nguyên | Product/Spec Owner | Tech Lead |
| Quang Anh | Security & DevOps Lead | Product/Spec Owner |
| Văn Thành | Reviewer | Security & DevOps Lead |
| Ngọc An | QA/Test Lead | Reviewer |

These are a proposal recorded in `README.md`; the team must confirm the rotation.
