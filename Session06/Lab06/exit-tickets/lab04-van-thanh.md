# Lab 04 Exit Ticket – Văn Thành

1. An input has no label, so `getByLabel` cannot find it → **E2E** (accessibility and locator failure at once).
2. The quiz scores a wrong answer as correct → **unit** test on the scoring function.
3. The dictionary result list renders an empty meaning → **component** test (client unit level).
4. Editing an entry sends a PUT to the wrong id → **API** test asserting the stored row changed.
