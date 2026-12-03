# Draft plan – US-04: Search saved vocabulary

**Status:** Proposed only. Claude Code plan mode was attempted but is unavailable until the account signs in. Do not implement until the team reviews the plan in actual plan mode and approves it.

## Baseline finding

The vocabulary view currently renders every entry and has no search input or filtered-results state. The client already loads saved entries from `/api/vocab`, so filtering can remain client-side for this single-user course project.

## Acceptance criteria and verification

1. **Given** saved entries, **when** I enter text matching a word, reading, or meaning, **then** the list shows the matching entries. **Verify:** save entries with distinct words/readings/meanings, search a substring from each field, and confirm only matching entries remain.
2. **Given** a search term that matches no saved entry, **when** I search, **then** the list shows no entries and a clear empty-result message. **Verify:** enter a unique unmatched term and inspect the list/message; clear the query and confirm all saved entries return.

## Small implementation plan

1. Change `Session03/Lab03/client/src/App.tsx` to add a vocabulary search input and derive a case-insensitive filtered list by matching `word`, `reading`, or `meaning`.
2. Reuse the existing empty-list presentation for the no-match state with a clear search-specific message; leave the full list visible when the query is empty.
3. Run the documented test, lint, and both build commands; manually verify matching, no-match, and cleared-query states; review the exact diff.

**New files:** None expected.

**Data model/API:** No changes. Search operates on the already-loaded vocabulary array; no schema or endpoint change is needed.

**Scope:** No server search endpoint, database migration, new package, or unrelated UI work.

**Approval:** Pending. No implementation has been made for this story.
