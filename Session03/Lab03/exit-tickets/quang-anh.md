# Lab03 exit ticket draft — Quang Anh

**Proposed role:** Security & DevOps Lead (confirm).

**Diff line candidate** (`Session02/Lab02/server/src/index.ts`):

```ts
if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
```

**Draft explanation:** Checking upstream status and content type prevents an HTML error page from being treated as valid Jisho JSON.

- [ ] Quang Anh confirms he personally changed or rejected this exact line and will submit his own ticket to the LMS.
