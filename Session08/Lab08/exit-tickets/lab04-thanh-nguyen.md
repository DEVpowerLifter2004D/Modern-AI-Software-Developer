# Lab 04 Exit Ticket – Thanh Nguyên

1. A vocabulary field is trimmed but the PRD does not say so → **unit** test on the schema documents the rule.
2. The save-from-dictionary button posts an entry with an empty meaning → **API** test rejects the payload; component test proves nothing is posted.
3. The list shows another user's entry → **API** test (authorization is server-side).
4. After deleting, the row reappears on reload → **E2E** test covers persistence through the UI.
