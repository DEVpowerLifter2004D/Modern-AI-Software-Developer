# Draft plan – US-02: Search Japanese–English vocabulary

**Status:** Implemented in local commit `531e315` and integrated into the local submission branch. The user authorized implementation from this plan. Claude Code plan mode and pair review were not performed or claimed. Manual acceptance verification is pending.

## Baseline finding

The backend proxy works and returns live Jisho JSON. A live `q=student` response contains `japanese[0].word = 学生`, `japanese[0].reading = がくせい`, and the English definition in `senses[0].english_definitions[0]`. The UI currently reads `item.word` and `item.reading` at the top level, so it does not render the actual response shape correctly.

## Acceptance criteria and verification

1. **Given** a non-empty keyword, **when** I submit a dictionary search, **then** the app shows matching Japanese forms, readings when provided, and English definitions returned by Jisho. **Verify:** run the app, search `student`, and confirm `学生`, `がくせい`, and `student` are rendered from the live response.
2. **Given** an empty or non-string `q`, **when** the backend receives the search request, **then** it returns HTTP 400 with a JSON `{ "error": "..." }` response. **Verify:** call the backend with no `q`, blank `q`, and repeated/non-string `q`, then inspect status and JSON body.

## Implementation plan

1. In `Session03/Lab03/client/src/App.tsx`, define the small Jisho result types and read `word`/`reading` from `japanese[0]`; keep showing the returned English definition and prefill the existing save form.
2. In `Session03/Lab03/server/src/index.ts`, correct the response types to match the real nested Jisho JSON. Keep the existing `q` proxy and upstream status/content-type checks unchanged.
3. Review the diff for only these response-shape changes. Do not add tests or run test, build, or lint commands, as requested.

**Data model:** No Prisma/schema changes.

**Scope:** No dictionary provider changes, UI redesign, mock data, or unrelated refactoring.

**Manual verification for the user:** Start the app; search `student`; confirm a Jisho result displays its Japanese form, reading when present, and English definition, and that “Lưu vào từ vựng” pre-fills the existing form. Call the API with missing `q`, blank `q`, and repeated `q` parameters; confirm each invalid request returns HTTP 400 JSON. These checks remain pending; no result is claimed.
