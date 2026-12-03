# Draft plan – US-04: Search saved vocabulary

**Status:** Implemented in local commit `a269350` and integrated into the local submission branch. The user authorized implementation from this plan. Claude Code plan mode and pair review were not performed or claimed. Manual acceptance verification is pending.

## Baseline finding

The vocabulary view currently renders every entry and has no search input or filtered-results state. The client already loads saved entries from `/api/vocab`, so filtering can remain client-side for this single-user course project.

## Acceptance criteria and verification

1. **Given** saved entries, **when** I enter text matching a word, reading, or meaning, **then** the list shows the matching entries. **Verify:** save entries with distinct words/readings/meanings, search a substring from each field, and confirm only matching entries remain.
2. **Given** a search term that matches no saved entry, **when** I search, **then** the list shows no entries and a clear empty-result message. **Verify:** enter a unique unmatched term and inspect the list/message; clear the query and confirm all saved entries return.

## Implementation plan

1. In `Session03/Lab03/client/src/App.tsx`, add a small search input above the saved vocabulary list and derive a case-insensitive filtered list from `word`, optional `reading`, and `meaning`.
2. Keep all entries visible for an empty query and show a concise no-match message when a non-empty query matches none. Do not change the API, schema, dependencies, or unrelated screens.
3. Review the diff for only this list filtering. Do not add tests or run test, build, or lint commands, as requested.

**New files:** None expected.

**Data model/API:** No changes. Search operates on the already-loaded vocabulary array; no schema or endpoint change is needed.

**Scope:** No server search endpoint, database migration, new package, or unrelated UI work.

**Manual verification for the user:** Save entries with distinct words, readings, and meanings. Search for a substring in each field and confirm matching entries remain; search an unmatched term and confirm the no-match message; clear the input and confirm all saved entries return. These checks remain pending; no result is claimed.
