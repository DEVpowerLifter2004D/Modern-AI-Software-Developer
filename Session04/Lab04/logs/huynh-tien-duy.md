# AI Engineering Log – Huynh Tien Duy (Product/Spec owner)

## 2026-12-03 – Lab03: US-02 tra từ Jisho + US-03 Quick Quiz
- **Goal:** Agent làm hai tính năng: tra từ qua Jisho API và quiz nhanh từ danh sách từ vựng, tính điểm.
- **Key prompt:** "Implement US-02 và US-03 từ docs/PRD.md. Follow CLAUDE.md. Lập plan từng file trước khi code."
- **What the agent did:** Tạo client/src/App.tsx có 3 view (từ điển, từ vựng, quiz). Tra Jisho qua fetch API public. Quiz chọn đáp án và tính điểm.
- **What I checked:** Đọc toàn bộ diff App.tsx, kiểm tra URL Jisho API, xem flow quiz khi chưa có từ.
- **What was wrong / what I changed:** Agent ban đầu chưa xử lý trường hợp danh sách từ rỗng trong quiz; tôi bổ sung thông báo "Thêm ít nhất 1 từ vựng". Client proxy `/api` sang server chưa chạy do chưa cài dependencies.
- **What I learned:** Luôn kiểm tra edge case rỗng trước khi agent viết logic lặp.
