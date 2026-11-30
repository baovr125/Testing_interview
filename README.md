# Testing Interview — Ôn tập Audit Full Stack Tester

Web ôn tập Audit/Interview vị trí **Fresher Full Stack Tester**, sắp xếp theo phiếu Interview Evaluation: Self Introduction & English, Software Testing Foundation, Java & OOP, TestNG, SQL (PostgreSQL), AI for Tester, Web Automation (Selenium & POM), API Testing (cURL, Hoppscotch, JMeter), Git, câu hỏi tình huống, Soft Skills và Mock Audit.

**Xem web:** https://baovr125.github.io/Testing_interview/

## Tính năng

- Mỗi mục một trang riêng, có sidebar và mục lục nhỏ ở đầu trang.
- **Tự kiểm tra:** ẩn câu trả lời, bấm để hiện từng câu.
- **Đã thuộc:** đánh dấu từng câu, xem tiến độ theo từng mục (lưu trên trình duyệt của bạn).
- **Tìm kiếm** theo mã câu hỏi hoặc từ khóa, không cần gõ dấu. Nhấn `/` để mở nhanh.
- Answer Key của Mock Audit được ẩn sẵn; các mã câu hỏi (T24, SQL21…) bấm được để nhảy tới câu đó.
- Self Introduction: nghe đọc mẫu và bấm giờ khi luyện nói.
- Dark mode, hiển thị tốt trên điện thoại, nút Copy cho code.

## Cập nhật nội dung

Toàn bộ nội dung nằm trong `content/audit.md`. Sửa file này rồi đẩy lên GitHub:

```bash
git add content/audit.md
git commit -m "Update audit content"
git push
```

Sau 1–2 phút web tự cập nhật.

Quy ước Markdown để web nhận diện đúng:

| Markdown | Web hiển thị |
|---|---|
| `## 1. Tên mục` | Một trang riêng trong sidebar |
| `### 2.1. Tiểu mục` | Nút trong mục lục nhỏ đầu trang |
| `#### T01. Câu hỏi?` | Thẻ câu hỏi có ô "Đã thuộc" (mã = 1–3 chữ in hoa + 2 chữ số) |
| `**Trả lời mẫu:**` rồi `> ...` | Khung câu trả lời |
| `**Điểm cần nhớ:**` rồi danh sách | Khung màu xanh |
| `**1. Tiêu đề**` trong mục Answer Key | Đáp án ẩn, bấm để hiện |

## Chạy trên máy

Web tải file Markdown bằng JavaScript nên cần chạy qua server — không mở `index.html` bằng double-click:

```bash
python -m http.server 8000
```

Sau đó mở http://localhost:8000

## Cấu trúc

```text
index.html            Khung trang
assets/css/style.css  Giao diện (sáng/tối, responsive)
assets/js/app.js      Tách mục, điều hướng, tính năng học tập
assets/vendor/        marked 18.3.0 (MIT), highlight.js 11.12.0 (BSD-3-Clause)
content/audit.md      Nội dung ôn tập
PLAN.md               Kế hoạch xây dựng
```
