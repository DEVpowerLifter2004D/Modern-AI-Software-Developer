# AI Engineering Log – Tech lead

## 2026-12-03 – Lab03: US-02 tra từ Jisho + US-03 Quick Quiz
- **Goal:** Agent thực hiện plan mode cho hai user story, review diff trước khi merge.
- **Key prompt:** "Implement US-02, US-03 từ docs/PRD.md. Follow CLAUDE.md. Lập plan từng file trước khi code."
- **What the agent did:** Scaffolding client React + Vite + TS, tích hợp Jisho search, vocab CRUD, quick quiz.
- **What I checked:** Đọc mọi dòng thay đổi trong git diff, đảm bảo không có console.log debug, không refactor liên quan không cần thiết.
- **What was wrong / what I changed:** Agent muốn thêm zustate state management không cần thiết; tôi cấm và giữ單 App.tsx state.
- **What I learned:** Giữ thay đổi nhỏ, một story một branch, không thêm thư viện không cần thiết.
