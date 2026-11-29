# PLAN — Web ôn tập Audit Full Stack Tester

## 1. Mục tiêu

- Chuyển file `00_audit_full_stack_tester.md` thành một trang web dễ đọc: **mỗi mục một trang riêng** (Self Introduction, Testing Fundamentals, SQL, API, Automation, Selenium, Playwright, Situation, Experience, Quick Review, Mock Audit, Answer Key, Study Priority).
- Có công cụ hỗ trợ học: ẩn/hiện câu trả lời để tự luyện, đánh dấu câu đã thuộc, tìm kiếm nhanh.
- Deploy miễn phí bằng **GitHub Pages** tại: `https://baovr125.github.io/Testing_interview/`
- Cập nhật nội dung chỉ bằng cách **sửa 1 file Markdown rồi push** — không phải sửa HTML.

---

## 2. Giải pháp kỹ thuật

| Hạng mục | Lựa chọn | Lý do |
|---|---|---|
| Loại web | Static site: HTML + CSS + JavaScript thuần | Không cần build, không cần server, dễ hiểu và dễ sửa |
| Nội dung | Một file Markdown duy nhất: `content/audit.md` | Một nguồn nội dung, sửa một chỗ là web cập nhật |
| Hiển thị Markdown | Thư viện `marked.js` (lưu sẵn trong `assets/vendor/`) | Chuyển Markdown → HTML ngay trên trình duyệt |
| Tô màu code | `highlight.js` (SQL, Java, JavaScript, Python, JSON, XML) | Code mẫu dễ đọc |
| Chia trang | JavaScript tự tách nội dung theo tiêu đề `## N.`, điều hướng bằng địa chỉ dạng `#/sql` | Mỗi mục một trang mà chỉ cần 1 file HTML |
| Lưu tiến độ học | `localStorage` của trình duyệt | Không cần đăng nhập hay database |
| Hosting | GitHub Pages — deploy từ nhánh `main`, thư mục gốc | Miễn phí, tự cập nhật sau mỗi lần push |

Thư viện được lưu sẵn trong repo (không gọi CDN) để web không phụ thuộc dịch vụ bên ngoài.

---

## 3. Cấu trúc thư mục

```text
Testing_interview/
├── index.html              # Khung trang: thanh trên cùng + sidebar + vùng nội dung
├── assets/
│   ├── css/
│   │   └── style.css       # Giao diện, responsive, dark mode
│   ├── js/
│   │   └── app.js          # Tải Markdown, tách mục, điều hướng, tính năng học tập
│   └── vendor/             # marked.min.js, highlight.min.js, theme CSS của highlight.js
├── content/
│   └── audit.md            # Toàn bộ nội dung ôn tập
├── .nojekyll               # Tắt Jekyll để GitHub Pages phục vụ file nguyên trạng
├── README.md               # Giới thiệu, link web, cách cập nhật nội dung
└── PLAN.md                 # File này
```

---

## 4. Bố cục giao diện

```text
┌──────────────────────────────────────────────────────────────────┐
│ [☰] Audit Full Stack Tester    [ Tìm kiếm... ]  [Tự kiểm tra] [Dark] │
├────────────────────┬─────────────────────────────────────────────┤
│ 1. Self Intro      │ 2. Testing Fundamentals      Đã thuộc 12/39 │
│ 2. Testing   12/39 │ ┌─────────────────────────────────────────┐ │
│ 3. SQL        0/35 │ │ T01. Bạn hiểu Software Testing là gì? [✓]│ │
│ 4. API        0/41 │ │ [ Hiện câu trả lời ]                     │ │
│ 5. Automation 0/17 │ └─────────────────────────────────────────┘ │
│ ...                │ ┌─────────────────────────────────────────┐ │
│ 13. Study Priority │ │ T02. Mục đích của việc Testing là gì? [ ]│ │
│                    │ └─────────────────────────────────────────┘ │
│                    │                     [← Mục trước] [Mục sau →] │
└────────────────────┴─────────────────────────────────────────────┘
```

- **Máy tính:** sidebar cố định bên trái.
- **Điện thoại:** sidebar ẩn, mở bằng nút ☰; bảng rộng cuộn ngang.

---

## 5. Tính năng

### Giai đoạn 1 — MVP (đọc được, deploy được)

- Trang chủ + sidebar 13 mục; mỗi mục là một trang riêng.
- Hiển thị đúng Markdown: bảng, code, blockquote (câu trả lời mẫu được làm nổi bật).
- Mục lục nhỏ các tiểu mục (`###`) ở đầu mỗi trang.
- Nút **Mục trước / Mục sau**.
- Tô màu code; responsive trên điện thoại.
- Tải lại trang (F5) vẫn ở đúng mục đang đọc.

### Giai đoạn 2 — Tính năng học tập

- Mỗi câu hỏi (`#### T01. ...`) hiển thị thành một thẻ riêng.
- **Chế độ Tự kiểm tra:** ẩn phần trả lời, bấm để hiện từng câu.
- **Ô "Đã thuộc"** cho từng câu, lưu trong trình duyệt; hiện tiến độ theo từng mục ở sidebar.
- **Tìm kiếm** theo mã câu hỏi hoặc từ khóa (ví dụ: `T20`, `JOIN`, `401`).
- **Dark mode**, ghi nhớ lựa chọn.
- **Mock Audit:** phần Answer Key mặc định ẩn để tự luyện trước.

### Không làm (ngoài phạm vi)

- Đăng nhập, backend, database.
- Framework (React, Vue...), build tool, GitHub Actions — không cần cho web tĩnh này.

---

## 6. Các bước thực hiện

| Bước | Công việc | Cách kiểm tra |
|---|---|---|
| 1 | Tạo khung: `index.html`, `style.css`, `app.js`, `.nojekyll`, `README.md` | Mở bằng server local thấy bố cục |
| 2 | Copy nội dung vào `content/audit.md`; tải `marked.js`, `highlight.js` vào `assets/vendor/` | File có trong đúng thư mục |
| 3 | `app.js`: tải Markdown → tách theo `## ` → tạo sidebar + điều hướng `#/...` | Bấm từng mục hiển thị đúng nội dung |
| 4 | Giao diện: bảng, code, blockquote, responsive | Đọc tốt trên máy tính và điện thoại |
| 5 | Tính năng học tập (Giai đoạn 2) | Theo checklist ở Mục 8 |
| 6 | Test local: `python -m http.server 8000` → mở `http://localhost:8000` | Tất cả test case Mục 8 pass |
| 7 | Commit và push lên nhánh `main` | Code xuất hiện trên GitHub |
| 8 | Bật GitHub Pages: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save** | Sau 1–2 phút web chạy tại link |
| 9 | Test lại trên link thật (máy tính + điện thoại) | Giống bản local |

**Lưu ý:** web tải file Markdown bằng JavaScript nên **không mở trực tiếp `index.html` bằng double-click** (trình duyệt chặn `file://`). Khi test trên máy, luôn chạy server local ở bước 6.

---

## 7. Quy trình cập nhật nội dung sau này

```bash
# 1. Sửa nội dung trong content/audit.md
# 2. Đẩy lên GitHub
git add content/audit.md
git commit -m "Update audit content"
git push
# 3. Chờ 1–2 phút rồi tải lại web
```

Khuyến nghị: từ khi có web, **sửa trực tiếp `content/audit.md`** thay vì sửa file gốc rồi copy, để tránh hai bản lệch nhau.

---

## 8. Checklist kiểm thử web

| ID | Kiểm tra | Expected |
|---|---|---|
| W01 | Mở trang chủ | Sidebar đủ 13 mục, tab Console không có lỗi |
| W02 | Bấm lần lượt từng mục | Đúng nội dung, đúng số câu hỏi: T=39, SQL=35, API=41, AT+J=17, SE=31, PW=10, SI=13, EX=17 |
| W03 | Bảng, code, blockquote | Hiển thị đúng định dạng, code có màu |
| W04 | Đang ở `#/sql`, nhấn F5 | Vẫn ở mục SQL |
| W05 | Bật Tự kiểm tra | Phần trả lời bị ẩn; bấm "Hiện" chỉ mở đúng câu đó |
| W06 | Tick "Đã thuộc" rồi F5 | Trạng thái vẫn giữ; tiến độ ở sidebar đúng |
| W07 | Tìm "401" | Có kết quả API15 và các câu liên quan; bấm vào chuyển đúng câu |
| W08 | DevTools chế độ điện thoại (375px) | Có nút ☰, chữ không tràn, bảng cuộn ngang được |
| W09 | Bật Dark mode rồi F5 | Vẫn giữ Dark mode |
| W10 | Mở link GitHub Pages | Giống bản local, không lỗi 404 khi tải `content/audit.md` |

---

## 9. Lưu ý về quyền riêng tư

- Repo đang **public**, nên web GitHub Pages cũng **công khai** — ai có link đều xem được. Với tài khoản GitHub miễn phí, web GitHub Pages luôn công khai.
- **Không điền thông tin dự án/khách hàng** (domain, tên dự án, module...) vào các chỗ `[ngoặc vuông]` trong bản trên web, để tránh vi phạm NDA.
- Tên thật trong phần Self Introduction: có thể giữ `[Your Name]` trên web.
- Nội dung có nhắc tới FPT Software Nha Trang — cân nhắc trước khi công khai.

---

## 10. Cách đã triển khai (30/11/2026)

- Làm đủ **Giai đoạn 1 + 2**; web công khai qua GitHub Pages, deploy từ nhánh `main`.
- Nội dung lấy từ `00_audit_full_stack_tester.md`; từ nay sửa trực tiếp `content/audit.md`.
- Bổ sung ngoài plan: nút Copy cho code, mã câu hỏi và "Mục N" thành link, nghe đọc mẫu + bấm giờ cho phần Self Introduction, nút "Đặt lại tiến độ".
- Checklist Mục 8 (W01–W09 + kiểm tra bổ sung) chạy tự động bằng Playwright Python trên Chrome — desktop 1366px và điện thoại 375px; W10 kiểm tra trên link thật sau khi deploy.
