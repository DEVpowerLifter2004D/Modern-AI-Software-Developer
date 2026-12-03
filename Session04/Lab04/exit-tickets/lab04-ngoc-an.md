# Lab 04 Exit Ticket – Ngọc An

1. A test asserts only `expect(res.status).toBeDefined()` → caught by **review**, replaced with an API assertion on status and body.
2. Duplicate meanings produce duplicate quiz options → **unit** test on the option builder.
3. The E2E flow passes locally but no server is running in CI → **E2E** with `webServer` config; failure appears only in CI.
4. Jisho returns a kana-only result and the word is empty → **unit** test on `mapJishoResponse`.
