# Lab03 exit ticket draft — Thanh Nguyên

**Proposed role:** Product/Spec Owner (confirm).

**Diff line candidate** (`Session02/Lab02/client/src/App.tsx`):

```ts
`/api/dictionary/search?q=${encodeURIComponent(dictQuery.trim())}`,
```

**Draft explanation:** Using the same `q` parameter as the backend keeps the dictionary search contract consistent and sends the request through the server proxy.

- [ ] Thanh Nguyên confirms she personally changed or rejected this exact line and will submit her own ticket to the LMS.
