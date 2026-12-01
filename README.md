# Testing Interview — Ôn tập Full Stack Tester

Web học lý thuyết cho vị trí **Fresher Full Stack Tester**: Software Testing Foundation, Java & OOP, TestNG, SQL (PostgreSQL), AI for Tester, Web Automation (Selenium & POM), API Testing (cURL, Hoppscotch, JMeter), Git, phụ lục Playwright và Quick Review.

**Xem web:** https://baovr125.github.io/Testing_interview/

## Tính năng

- Mỗi bài học là một trang riêng, có sidebar và mục lục nhanh theo từng mục `##` ở đầu trang.
- Phần **Ghi nhớ nhanh** cuối mỗi bài được đóng khung để ôn lại nhanh.
- **Đã học:** đánh dấu từng bài và xem tiến độ (lưu trên trình duyệt của bạn).
- **Tìm kiếm** trong mọi mục của các bài, kể cả trong code, không cần gõ dấu. Nhấn `/` để mở nhanh.
- Dark mode, hiển thị tốt trên điện thoại, tô màu và nút Copy cho code.

## Cập nhật nội dung

Nội dung gốc là các file Markdown trong thư mục `learning/` (nằm cạnh repo). Web chỉ đăng những bài có tên trong `content/lessons.json`.

1. Sửa bài trong `learning/`.
2. Chép sang web:

   ```bash
   python tools/sync_learning.py
   ```

   Script chỉ chép các file có trong `content/lessons.json`, nên những bài không có tên trong danh sách sẽ không bao giờ được đẩy lên.
3. Đẩy lên GitHub:

   ```bash
   git add content
   git commit -m "Update lessons"
   git push
   ```

Sau 1–2 phút web tự cập nhật.

**Thêm một bài mới:** thêm một dòng vào `content/lessons.json` (`file`, `slug`; tùy chọn `badge`, `title`, `eyebrow`) rồi chạy lại script.

Quy ước Markdown để web nhận diện đúng:

| Markdown | Web hiển thị |
|---|---|
| `# Bài 2 — Tên bài` (dòng đầu file) | Tiêu đề trang; "Bài 2" là nhãn phía trên |
| `## 1. Tên mục` | Một mục trong bài, có nút ở mục lục nhanh |
| `### Tiểu mục` | Tiểu mục, tìm kiếm được |
| `## Ghi nhớ nhanh` | Khung tóm tắt màu xanh |

## Chạy trên máy

Web tải file Markdown bằng JavaScript nên cần chạy qua server — không mở `index.html` bằng double-click:

```bash
python -m http.server 8000
```

Sau đó mở http://localhost:8000

## Cấu trúc

```text
index.html               Khung trang
assets/css/style.css     Giao diện (sáng/tối, responsive)
assets/js/app.js         Đọc bài học, điều hướng, tìm kiếm, tiến độ
assets/vendor/           marked 18.3.0 (MIT), highlight.js 11.12.0 (BSD-3-Clause)
content/lessons.json     Danh sách bài được đăng
content/lessons/         Các bài học (chép từ learning/)
tools/sync_learning.py   Chép bài từ learning/ sang content/lessons/
PLAN.md                  Kế hoạch xây dựng bản đầu (dạng hỏi – đáp)
```
