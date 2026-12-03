# Lab 04 Exit Ticket – Quang Anh

1. `DATABASE_URL` points tests at the development database → **unit/config** check in setup, caught by an isolated DB assertion.
2. `/health` returns 200 while the database is down → **API** test (needs a failing DB query).
3. CORS blocks the deployed frontend → **E2E** on the deployed origin, not a local unit test.
4. A request without `q` hits Jisho anyway → **API** test with a mocked fetch asserting it was never called.
