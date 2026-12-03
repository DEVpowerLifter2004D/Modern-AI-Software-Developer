# AI Engineering Log – QA/Test lead

## 2026-12-03 – Lab03: US-02 tra từ Jisho + US-03 Quick Quiz
- **Goal:** Kiểm tra hai acceptance criteria của quiz và tra từ.
- **Key prompt:** "Verify US-02, US-03 acceptance criteria, ghi kết quả kiểm tra vào mô tả PR."
- **What the agent did:** Client App.tsx với quiz trắc nghiệm và tra từ Jisho.
- **What I checked:** Thủ công flow: tra từ không tồn tại → "Không tìm thấy từ"; quiz không có từ → thông báo rỗng; trả lời quiz → tính điểm.
- **What was wrong / what I changed:** Quiz chưa có test tự động (chưa cài Vitest); tôi ghi yêu cầu thêm test vào follow-up.
- **What I learned:** Kiểm tra thủ công cần ghi lại bước rõ ràng trong mô tả PR để reviewer theo dõi.
