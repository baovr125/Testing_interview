# Bài 6 — AI for Tester

> Trọng số Audit: **7%**

## 1. GenAI và LLM

- **Generative AI**: AI tạo ra nội dung mới (văn bản, code, hình ảnh).
- **LLM** (Large Language Model): mô hình ngôn ngữ lớn, nhận **prompt** và sinh câu trả lời — ChatGPT, Claude, Gemini, GitHub Copilot.
- **Token**: đơn vị văn bản mô hình xử lý. **Context window**: lượng token tối đa đọc được trong một lần → tài liệu dài cần chia nhỏ.
- Vai trò: AI là **trợ lý** giúp làm nhanh hơn; tester chịu trách nhiệm **kiểm chứng** và quyết định.

## 2. Tester dùng AI vào việc gì

| Hoạt động | AI hỗ trợ |
|---|---|
| Phân tích requirement | Tìm điểm chưa rõ, mâu thuẫn, gợi ý câu hỏi cho BA |
| Thiết kế test | Gợi ý test case (positive/negative/boundary), test data |
| SQL | Viết hoặc giải thích câu query |
| API | Sinh test case từ API contract/Swagger, lệnh cURL, script kiểm tra Hoppscotch |
| Automation | Gợi ý locator, khung Page Object/script, giải thích stack trace, gợi ý refactor |
| Defect Analysis | Tóm tắt log, gợi ý nguyên nhân, phân loại bug, tìm bug trùng, viết lại bug report |
| Test Monitoring & Reporting | Tổng hợp kết quả nhiều lần chạy, tìm test flaky, module nhiều bug, xu hướng bug; soạn nháp Test Summary Report |

## 3. Rủi ro và nguyên tắc an toàn

| Rủi ro | Cách xử lý |
|---|---|
| **Hallucination** — trả lời tự tin nhưng sai (hàm không tồn tại, expected sai requirement) | Review, chạy thử, đối chiếu requirement và tài liệu chính thức |
| **Lộ dữ liệu / vi phạm NDA** | Chỉ dùng công cụ công ty cho phép; không đưa dữ liệu khách hàng, mã nguồn, tài liệu NDA vào AI công cộng; che dữ liệu nhạy cảm |
| Kiến thức cũ | Kiểm tra lại với tài liệu của phiên bản đang dùng |
| Thiếu bối cảnh nghiệp vụ | Cung cấp requirement, quy tắc nghiệp vụ trong prompt |
| Số liệu báo cáo sai | Đối chiếu với nguồn gốc (Jira, công cụ quản lý test) |

Code AI sinh ra xem như code của đồng nghiệp: **đọc hiểu – chạy thử – sửa theo chuẩn framework** (ví dụ AI hay dùng `Thread.sleep` hoặc absolute XPath → phải sửa).

## 4. Prompt Engineering

Kỹ năng viết yêu cầu cho AI để kết quả đúng ý và dùng được ngay. Một prompt tốt có 5 phần:

| Phần | Ví dụ |
|---|---|
| **Vai trò** | "Bạn là một QA Engineer có kinh nghiệm" |
| **Bối cảnh** | Chức năng, requirement, quy tắc nghiệp vụ |
| **Nhiệm vụ** | "Thiết kế test case cho form đăng ký" |
| **Ràng buộc** | Áp dụng EP và BVA; chỉ dùng thông tin đã cho; thiếu thông tin thì liệt kê câu hỏi |
| **Định dạng** | Bảng `ID \| Title \| Test Data \| Steps \| Expected Result` |

```text
Bạn là một QA Engineer có kinh nghiệm.
Bối cảnh: Form đăng ký gồm Email (bắt buộc, đúng định dạng, không trùng),
Password (8–16 ký tự, có chữ hoa, chữ thường và số), Phone (không bắt buộc, 10 chữ số).
Nhiệm vụ: Thiết kế test case cho form đăng ký.
Ràng buộc: Áp dụng Equivalence Partitioning và Boundary Value Analysis, có cả positive
và negative. Chỉ dùng thông tin trên; nếu requirement chưa rõ, liệt kê câu hỏi cho BA ở cuối.
Định dạng: Bảng gồm ID | Title | Test Data | Steps | Expected Result.
```

### Kỹ thuật prompt

| Kỹ thuật | Ý nghĩa | Dùng khi |
|---|---|---|
| Zero-shot | Hỏi trực tiếp, không ví dụ | Câu hỏi đơn giản |
| Few-shot | Đưa vài ví dụ mẫu để AI làm theo | Cần đúng template (test case, bug report của dự án) |
| Làm từng bước | Yêu cầu phân tích trước rồi mới kết luận | Requirement → scenario → test case |
| Chia nhỏ | Tách việc lớn thành nhiều prompt | Tài liệu dài, nhiều chức năng |
| Lặp lại (iterate) | Góp ý cụ thể để AI sửa | "Bổ sung case biên cho trường Password" |

## 5. Prompt mẫu theo từng việc

**Defect Analysis** (đã xóa thông tin nhạy cảm):

```text
Đây là stack trace khi chạy test Selenium: <dán stack trace>
Hãy cho biết nguyên nhân có khả năng nhất, dòng code liên quan,
và 2–3 cách kiểm tra để xác nhận nguyên nhân.
```

**Quality Reporting:**

```text
Dữ liệu Sprint 5: 120 test case (112 Pass, 5 Fail, 3 Blocked);
18 bug (0 Critical, 3 Major, 12 Minor, 3 Trivial), còn mở 2 bug Minor.
Hãy viết Test Summary Report ngắn gọn gồm: tổng quan, rủi ro còn lại và khuyến nghị release.
Không tự thêm số liệu ngoài dữ liệu trên.
```

**SQL:**

```text
Database PostgreSQL có bảng users(id, email, status, created_at)
và orders(id, user_id, total_amount, status).
Viết câu query tìm các user ACTIVE chưa có đơn hàng nào và giải thích từng phần.
```

**Automation:**

```text
Đây là đoạn HTML của form đăng nhập: <dán HTML>
Viết class LoginPage theo Page Object Model bằng Selenium Java:
locator dùng id hoặc CSS (không dùng absolute XPath), dùng Explicit Wait,
không dùng Thread.sleep, có method login(username, password) và getErrorMessage().
```

Sau mỗi kết quả: **chạy thử trên môi trường test, đối chiếu với dữ liệu và requirement đã biết**.

## 6. Kể trải nghiệm dùng AI (trung thực)

Ví dụ có thật để kể: dùng AI tổng hợp kiến thức thành tài liệu ôn tập, dựng trang web ôn tập, viết prompt để AI đóng vai interviewer luyện phỏng vấn. Bài học rút ra: kết quả AI luôn cần kiểm tra lại — trang web ôn tập do AI hỗ trợ viết vẫn có lỗi và chỉ được phát hiện khi chạy test. [Bổ sung nếu có: cách bạn dùng AI trong dự án theo chính sách công ty.] Không đưa thông tin dự án hay dữ liệu khách hàng vào AI công cộng.

## Ghi nhớ nhanh
- LLM: prompt → nội dung; token, context window.
- Prompt: **Vai trò – Bối cảnh – Nhiệm vụ – Ràng buộc – Định dạng**; kỹ thuật: zero-shot, few-shot, từng bước, chia nhỏ, lặp lại.
- Ứng dụng: requirement, test case, SQL, API, automation, defect analysis, reporting.
- Rủi ro: **hallucination** → review & chạy thử; **NDA** → không đưa dữ liệu thật vào AI công cộng.
