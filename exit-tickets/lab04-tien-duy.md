# Lab 04 Exit Ticket – Tiến Duy

LMS quiz: match 4 bugs to the test type (unit / API / E2E) that catches each first.

1. Zod schema accepts whitespace as a word → **unit** (schema test, no HTTP or browser needed).
2. `POST /api/vocab` returns 500 instead of 400 for an empty meaning → **API** (Supertest asserts status and body).
3. Clicking "Xóa" removes the row from the database but not from the list → **E2E** (only the browser sees the stale UI).
4. The Jisho proxy crashes when upstream returns HTML → **API** (mock the upstream response; no browser involved).
