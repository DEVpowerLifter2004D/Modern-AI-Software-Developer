# Draft plan – US-02: Search Japanese–English vocabulary

**Status:** Proposed only. Claude Code plan mode was attempted but is unavailable until the account signs in. Do not implement until the team reviews the plan in actual plan mode and approves it.

## Baseline finding

The backend proxy works and returns live Jisho JSON. A live `q=student` response contains `japanese[0].word = 学生`, `japanese[0].reading = がくせい`, and the English definition in `senses[0].english_definitions[0]`. The UI currently reads `item.word` and `item.reading` at the top level, so it does not render the actual response shape correctly.

## Acceptance criteria and verification

1. **Given** a non-empty keyword, **when** I submit a dictionary search, **then** the app shows matching Japanese forms, readings when provided, and English definitions returned by Jisho. **Verify:** run the app, search `student`, and confirm `学生`, `がくせい`, and `student` are rendered from the live response.
2. **Given** an empty or non-string `q`, **when** the backend receives the search request, **then** it returns HTTP 400 with a JSON `{ "error": "..." }` response. **Verify:** call the backend with no `q`, blank `q`, and repeated/non-string `q`, then inspect status and JSON body.

## Small implementation plan

1. Change `Session03/Lab03/client/src/App.tsx` to model Jisho's `japanese` array and render the first Japanese entry's word/reading while retaining the existing slug and definitions. No new files are expected.
2. Change `Session03/Lab03/server/src/index.ts` type declarations to reflect Jisho's actual response structure; continue returning upstream data without reshaping or mocking it.
3. Run the documented test, lint, and both build commands; manually verify both criteria against the live API and empty/invalid query responses; review the exact diff.

**Data model:** No Prisma/schema changes.

**Scope:** No dictionary provider changes, UI redesign, mock data, or unrelated refactoring.

**Approval:** Pending. No implementation has been made for this story.
