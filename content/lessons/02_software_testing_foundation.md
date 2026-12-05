# Bài 2 — Software Testing Foundation

> Trọng số Audit: **10%**

## 1. Software Testing là gì

**Software Testing** là quá trình kiểm tra và đánh giá phần mềm để xác định phần mềm có đáp ứng requirement không, tìm lỗi trước khi đến tay người dùng, và cung cấp thông tin chất lượng để team quyết định có release hay không.

| Hình thức | Cách làm | Ví dụ |
|---|---|---|
| **Static Testing** | Review tài liệu, không chạy phần mềm | Đọc requirement Login, phát hiện chưa quy định khi nhập sai mật khẩu nhiều lần |
| **Dynamic Testing** | Chạy phần mềm để kiểm tra | Nhập username/password và quan sát kết quả |

**Mục đích của testing:**
- Tìm defect càng sớm càng tốt.
- Xác nhận phần mềm đáp ứng requirement và nhu cầu người dùng.
- Giảm rủi ro khi release, cung cấp thông tin để ra quyết định.
- Ngăn ngừa defect (review requirement sớm giúp dev làm đúng ngay từ đầu).

Testing **không chứng minh** phần mềm hết lỗi — chỉ giảm rủi ro xuống mức chấp nhận được.

## 2. Các cặp khái niệm nền tảng

### QA và QC

| | QA (Quality Assurance) | QC (Quality Control) |
|---|---|---|
| Tập trung | **Quy trình** | **Sản phẩm** |
| Tính chất | Phòng ngừa | Phát hiện |
| Thời điểm | Xuyên suốt dự án | Khi đã có sản phẩm/build |
| Ví dụ | Quy định review test case, checklist, training | Chạy test case, log bug, verify fix |

Testing là một hoạt động thuộc **QC**.

### Verification và Validation

| | Verification | Validation |
|---|---|---|
| Câu hỏi | *Are we building the product **right**?* | *Are we building the **right** product?* |
| So với | Đặc tả: requirement, design, spec | Nhu cầu thực tế của người dùng/stakeholder |
| Ví dụ | Review tài liệu với spec (static); System Testing đối chiếu requirement (dynamic) | Cho khách hàng xem prototype (static); UAT, beta test (dynamic) |

Theo ISTQB, V&V phân biệt bằng **so với cái gì** (đặc tả hay nhu cầu), không phải bằng static hay dynamic: cả hai đều có thể review lẫn chạy phần mềm.

### Error → Defect (Bug) → Failure

```text
Error (con người làm sai) → Defect/Bug (lỗi nằm trong code/tài liệu) → Failure (kết quả sai khi chạy)
```

Ví dụ: requirement "từ 18 tuổi trở lên được đăng ký"; dev viết `age > 18` thay vì `age >= 18` (Error → Defect); người dùng 18 tuổi bị từ chối (Failure). Không phải defect nào cũng gây failure — đoạn code lỗi không bao giờ chạy tới thì không có failure.

## 3. Bảy nguyên tắc của testing (ISTQB)

| # | Nguyên tắc | Ý nghĩa thực tế |
|---|---|---|
| 1 | Testing chỉ ra sự **có mặt** của lỗi, không chứng minh hết lỗi | Test pass hết vẫn có thể còn bug |
| 2 | Không thể test toàn bộ (exhaustive testing) | Dùng kỹ thuật thiết kế test case, ưu tiên theo rủi ro |
| 3 | Test sớm tiết kiệm thời gian và chi phí | Review requirement sớm; lỗi phát hiện càng muộn càng tốn kém |
| 4 | Lỗi tập trung (defect clustering) | ~80% lỗi nằm ở ~20% module → test kỹ module hay lỗi |
| 5 | Test case cũ dần mất tác dụng (pesticide paradox) | Phải cập nhật, bổ sung test case |
| 6 | Testing phụ thuộc ngữ cảnh | App ngân hàng khác game |
| 7 | Hết lỗi chưa chắc là tốt (absence-of-defects fallacy) | Không đúng nhu cầu người dùng thì vẫn thất bại |

## 4. Năng lực của một Tester

| Nhóm | Ví dụ |
|---|---|
| Kiến thức testing | STLC, kỹ thuật thiết kế test case, Defect Life Cycle |
| Kỹ thuật | SQL, API (cURL, Hoppscotch), Git, Java + Selenium, TestNG |
| Nghiệp vụ (domain) | Hiểu luồng đặt hàng, thanh toán của hệ thống |
| Kỹ năng mềm & tư duy | Cẩn thận, tò mò, giao tiếp, làm việc nhóm, tự học, nhìn từ góc độ người dùng |

## 5. Tài liệu và đối tượng kiểm thử

### Test Plan
Kế hoạch kiểm thử cho dự án/release, thường do Test Lead viết. Gồm: **Scope** (in/out of scope), **Approach**, **Resources**, **Schedule**, **Environment**, **Tools**, **Entry/Exit criteria**, **Risks**.

- **Entry criteria** (điều kiện bắt đầu): build đã deploy lên môi trường test, smoke test pass, test case đã review.
- **Exit criteria** (điều kiện kết thúc): 100% test case đã chạy, không còn bug Critical/Major mở, bug còn lại được PO chấp nhận.

### Test Scenario và Test Case

| Test Scenario | Test Case |
|---|---|
| **Cái gì** cần test (tổng quát) | **Test như thế nào** (chi tiết) |
| "Kiểm tra chức năng Login" | "Login thất bại khi nhập sai password" |

Một scenario → nhiều test case.

**Thành phần của Test Case:** ID · Title · Requirement ID · Precondition · Test Data · Steps · Expected Result · Actual Result · Status (Pass/Fail/Blocked/Not Run) · Priority.

| ID | Title | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|
| TC_LOGIN_002 | Login thất bại khi sai password | Tài khoản `tester01` đang active | 1. Mở trang Login<br>2. Nhập username, password<br>3. Click "Login" | `tester01` / `Wrong@123` | Hiện lỗi "Invalid username or password", vẫn ở trang Login |

Test case tốt: một mục tiêu, rõ ràng để người khác chạy lại được, Expected Result cụ thể và đo được, truy vết được về requirement.

### Test Data, Test Suite, Expected/Actual, Coverage
- **Test Data**: dữ liệu đầu vào — valid, invalid, boundary, special (trống, khoảng trắng, ký tự đặc biệt, trùng). Không dùng dữ liệu thật của khách hàng nếu chưa được phép.
- **Test Suite**: nhóm test case theo module (Login Suite) hoặc mục đích (Smoke Suite, Regression Suite).
- **Expected Result**: viết **trước** khi chạy, dựa trên requirement (không dựa vào hành vi hiện tại của hệ thống). **Actual Result**: kết quả quan sát được khi chạy. Khác nhau → Fail → phân tích → log bug.
- **Test Coverage**: mức độ requirement được bao phủ bởi test case. Requirement Coverage = số requirement có test case / tổng requirement × 100%, theo dõi bằng **RTM** (Requirement Traceability Matrix). Coverage cao không có nghĩa là hết bug.

## 6. Quy trình kiểm thử

### STLC — Software Testing Life Cycle

| Giai đoạn | Tester làm gì | Output |
|---|---|---|
| 1. Requirement Analysis | Đọc user story, AC, mockup; xác định điểm cần test; ghi câu hỏi cho BA/PO | Q&A list, requirement có thể test |
| 2. Test Planning | Scope, approach, estimate, lịch trình, rủi ro | Test Plan, Estimation |
| 3. Test Case Development | Viết test case, chuẩn bị test data, review | Test Cases, Test Data, RTM |
| 4. Test Environment Setup | Chuẩn bị môi trường, tài khoản, chạy smoke | Môi trường sẵn sàng |
| 5. Test Execution | Chạy test, ghi kết quả, log bug, retest, regression | Test Results, Bug Reports |
| 6. Test Cycle Closure | Đánh giá exit criteria, tổng hợp báo cáo, rút kinh nghiệm | Test Summary Report |

STLC nằm trong SDLC. Trong **Agile/Scrum**, các giai đoạn diễn ra gọn và lặp lại trong từng sprint.

### SDLC — Software Development Life Cycle

Quy trình phát triển phần mềm: **Requirement → Design → Development → Testing → Deployment → Maintenance**. Tester tham gia **từ giai đoạn Requirement** (review, đặt câu hỏi), không đợi có code.

| Mô hình | Cách làm | Tester |
|---|---|---|
| **Waterfall** | Tuần tự, xong giai đoạn này mới sang giai đoạn sau | Test dồn về cuối → lỗi requirement phát hiện muộn, sửa tốn kém |
| **V-Model** | Mỗi giai đoạn phát triển có một mức test tương ứng: Requirement ↔ Acceptance, System design ↔ System, Architecture ↔ Integration, Module design ↔ Unit | Thiết kế test sớm, song song với giai đoạn phát triển tương ứng |
| **Agile (Scrum)** | Lặp theo sprint ngắn, mỗi sprint giao một phần chạy được | Test liên tục trong sprint, làm việc hằng ngày với dev và PO |

### Agile và Scrum

- **Agile**: phát triển lặp, giao từng phần nhỏ, đón nhận thay đổi, ưu tiên phần mềm chạy được và hợp tác với khách hàng. **Scrum** là một framework theo tinh thần Agile.
- **Vai trò**: **Product Owner** (quản lý Product Backlog, quyết định ưu tiên) · **Scrum Master** (giúp team áp dụng Scrum, gỡ trở ngại) · **Developers** (những người làm ra sản phẩm — gồm cả tester).
- **Sự kiện**: **Sprint** (≤ 1 tháng, hay gặp 2 tuần) · **Sprint Planning** · **Daily Scrum** (15 phút) · **Sprint Review** (demo cho stakeholder) · **Sprint Retrospective** (cải tiến cách làm).
- **Artifact**: **Product Backlog** · **Sprint Backlog** · **Increment**. **Definition of Done (DoD)**: tiêu chí chung để một hạng mục được coi là xong (ví dụ: code đã review, test case pass, không còn bug Critical/Major mở).
- **User story**: *As a [vai trò], I want [mục tiêu], so that [lợi ích]* + **Acceptance Criteria (AC)** — cơ sở để tester viết test case. AC hay viết dạng **Given – When – Then**:

```text
Given  tài khoản tester01 đang active
When   nhập sai mật khẩu 5 lần liên tiếp
Then   tài khoản bị khóa 15 phút và hiển thị thông báo khóa
```

| Thời điểm | Tester làm gì |
|---|---|
| Sprint Planning | Đọc story, hỏi rõ AC, ước lượng công việc test, nêu rủi ro |
| Trong sprint | Viết test case, chuẩn bị data, test story khi dev xong, log bug, retest, regression |
| Daily Scrum | Đã test gì, sẽ test gì, đang bị chặn bởi gì (môi trường, bug blocker) |
| Sprint Review | Hỗ trợ demo, báo cáo chất lượng (bug còn mở, rủi ro) |
| Retrospective | Góp ý cải tiến (requirement rõ hơn, môi trường ổn định hơn) |

### Quy trình test theo ISTQB

| ISTQB | Tương ứng trong STLC |
|---|---|
| Test Planning | Test Planning |
| Test Monitoring & Control | Xuyên suốt: báo cáo tiến độ, điều chỉnh kế hoạch |
| Test Analysis | Requirement Analysis — xác định test **cái gì** |
| Test Design | Test Case Development — test **như thế nào** |
| Test Implementation | Chuẩn bị test data, môi trường, sắp xếp test suite |
| Test Execution | Test Execution |
| Test Completion | Test Cycle Closure |

### Một số hoạt động cần nắm
- **Requirement Analysis**: câu hỏi cần cụ thể, kèm ví dụ, ghi nhận câu trả lời bằng văn bản. Ví dụ với "Reset password": link hết hạn sau bao lâu? Gửi nhiều lần thì link cũ còn dùng được không? Email không tồn tại thì hiển thị gì?
- **Test Case Design**: requirement → scenario → áp dụng kỹ thuật (EP, BVA, Decision Table, State Transition) → positive/negative/boundary → test data → review → map với requirement.
- **Test Execution**: kiểm tra môi trường và data → smoke → chạy theo priority → ghi Actual và status → log bug → retest → regression. **Blocked** = không chạy được do lỗi khác, môi trường hỏng hoặc thiếu data.
- **Test Closure**: Test Summary Report (số test case pass/fail/blocked, bug theo severity, bug còn mở, rủi ro), lessons learned, lưu trữ testware.

## 7. Quản lý lỗi

### Bug Report
Gồm: **Summary** ([Module] + vấn đề + điều kiện) · Environment (môi trường, browser, build) · Precondition · Steps to Reproduce · Test Data · Expected · Actual · Severity · Priority · Evidence (screenshot, video, log, request/response, kết quả SQL).

```text
Summary: [Login] Hệ thống cho phép đăng nhập khi password chỉ chứa khoảng trắng
Environment: QA - Chrome (Windows 11) - Build 1.4.2
Precondition: Tài khoản tester01 đang active
Steps to Reproduce:
  1. Mở trang Login
  2. Nhập Username: tester01, Password: "   " (3 khoảng trắng)
  3. Click "Login"
Expected Result: Hiển thị lỗi "Password is required", không đăng nhập được
Actual Result: Đăng nhập thành công, chuyển tới Dashboard
Severity: Critical | Priority: High
Evidence: login_whitespace.mp4
```

Nguyên tắc: reproduce trước khi log · kiểm tra bug trùng · **1 bug = 1 report** · viết khách quan, không đổ lỗi · **che token, mật khẩu, dữ liệu cá nhân** trong screenshot, cURL, file HAR trước khi đính kèm.

Lỗi API cần thêm: cURL (đã che token), status + body lỗi, request ID, timestamp kèm múi giờ, kết quả SQL — mẫu ở Bài 8 §9.

### Severity và Priority

| | Severity | Priority |
|---|---|---|
| Ý nghĩa | Mức độ **ảnh hưởng** | Mức độ **khẩn cấp** cần sửa |
| Ai đánh giá | Thường là Tester | Thường là PO/PM/Lead |
| Mức | Critical / Major / Minor / Trivial | High / Medium / Low |

| Kết hợp | Ví dụ |
|---|---|
| Severity cao – Priority cao | Không đăng nhập được; thanh toán lỗi |
| Severity cao – Priority thấp | Crash ở chức năng rất ít dùng, sắp bị loại bỏ |
| **Severity thấp – Priority cao** | Sai logo, sai tên công ty ở trang chủ |
| Severity thấp – Priority thấp | Lỗi chính tả ở trang ít người vào |

### Defect Life Cycle

```text
New → Assigned → Open / In Progress → Fixed → Ready for Retest → Retest
                                                       ├── Pass → Closed
                                                       └── Fail → Reopened → Assigned …
Trạng thái khác: Rejected (đúng thiết kế) · Duplicate · Deferred (hoãn sang release sau) · Cannot Reproduce
```

Workflow cụ thể trên Jira tùy cấu hình dự án.

## 8. Test Levels

| Level | Kiểm tra gì | Thường do ai |
|---|---|---|
| Unit Testing | Từng hàm, class | Developer |
| Integration Testing | Giao tiếp giữa các module/hệ thống (frontend ↔ API, Order ↔ Payment, hệ thống ↔ email service) | Developer/Tester |
| System Testing | Toàn bộ hệ thống, end-to-end, môi trường gần production | Tester |
| Acceptance Testing (UAT) | Đáp ứng nhu cầu business để chấp nhận release | Khách hàng/End user/PO (tester hỗ trợ data, hướng dẫn) |

**Black-box** (dựa trên input/output, không cần biết code — tester) · **White-box** (dựa trên cấu trúc code — dev, unit test) · **Grey-box** (biết một phần bên trong như API, database — đặc trưng của Full Stack Tester).

## 9. Test Types

| Loại | Định nghĩa | Ví dụ |
|---|---|---|
| **Functional** | Hệ thống **làm gì** | Search trả đúng kết quả |
| **Non-functional** | Hệ thống làm **tốt đến mức nào**: performance, security, usability, compatibility | Search trả kết quả dưới 2 giây trên Chrome/Firefox/Safari |
| **Smoke** | Rộng, nông, trên **build mới** — build có đủ ổn định để test tiếp? (Build Verification) | Login, tìm kiếm, thêm giỏ, checkout cơ bản |
| **Sanity** | Hẹp, sâu hơn, vào **phần vừa sửa/thay đổi nhỏ** | Chỉ kiểm tra mã giảm giá vừa được fix |
| **Retesting** | Chạy lại đúng các bước của bug để xác nhận **đã fix** | Áp lại mã SALE10 theo steps trong bug |
| **Regression** | Kiểm tra thay đổi **không làm hỏng chức năng cũ** (sau fix, feature mới, trước release) | Sửa phí ship → test giỏ hàng, mã giảm giá, tổng tiền, checkout |
| **Exploratory** | Vừa học, vừa thiết kế, vừa thực thi; có mục tiêu, **time-box**, ghi chép (khác ad-hoc) | 45 phút khám phá Checkout: back giữa chừng, double-click "Thanh toán" |
| **Positive / Negative** | Dữ liệu hợp lệ → xử lý đúng / không hợp lệ → báo lỗi hợp lý, không crash, không lưu sai | SĐT `0912345678` / `09123abc78`, 9 số, 11 số, trống |

Thứ tự khi có bug fix: **Retest trước, Regression sau**. Smoke và Regression rất phù hợp để automation.

### Chọn phạm vi regression

- Hỏi dev đã sửa gì (màn hình, API, bảng dữ liệu nào) và phần đó còn được dùng ở đâu.
- Phạm vi = chức năng vừa sửa + chức năng **dùng chung** code/API/dữ liệu đó + luồng nghiệp vụ chính đi qua đó + khu vực từng hay lỗi.
- Ví dụ sửa cách tính phí ship ở giỏ hàng → test lại giỏ hàng (thêm, xóa, đổi số lượng), mã giảm giá, tổng tiền, checkout, chi tiết đơn, email xác nhận; không cần test lại đăng ký hay profile.
- Thiếu thời gian → ưu tiên theo rủi ro và báo lead phần chưa test; có bộ regression automation thì chạy toàn bộ.

## 10. Kỹ thuật thiết kế test case

Mục đích: số test case **ít** nhưng **bao phủ nhiều**, tìm lỗi hiệu quả, có cơ sở rõ ràng.

### Equivalence Partitioning (EP)
Chia input thành các nhóm được xử lý giống nhau, mỗi nhóm lấy **một giá trị đại diện**; luôn có nhóm valid và invalid.

| Partition (tuổi 18–60) | Loại | Đại diện |
|---|---|---|
| < 18 | Invalid | 10 |
| 18–60 | Valid | 35 |
| > 60 | Invalid | 70 |
| Không phải số / trống | Invalid | `abc` / (trống) |

### Boundary Value Analysis (BVA)
Lỗi hay xảy ra ở biên (`>` viết nhầm thành `>=`).
- **2-value**: `min-1, min, max, max+1` → tuổi 18–60: **17, 18, 60, 61**.
- **3-value**: thêm `min+1, max-1` → 17, 18, 19, 59, 60, 61.

### Decision Table
Dùng khi kết quả phụ thuộc **tổ hợp nhiều điều kiện**; n điều kiện Đúng/Sai → tối đa **2ⁿ** rule, mỗi rule là một test case.

| | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Thành viên VIP? | Y | Y | N | N |
| Đơn ≥ 500.000đ? | Y | N | Y | N |
| **Giảm giá** | **15%** | **10%** | **5%** | **0%** |

### State Transition
Dùng khi hệ thống có **trạng thái** và kết quả phụ thuộc lịch sử thao tác. Thành phần: State, Event, Transition, Action. Test cả chuyển đổi hợp lệ và **không hợp lệ**.

```text
[Chưa sai] --sai--> [Sai 1] --sai--> [Sai 2] --sai--> [Locked]
Nhập đúng ở Sai 1/Sai 2 → đăng nhập thành công. Đã Locked mà nhập đúng → vẫn bị chặn.
```

Ví dụ khác: đơn hàng `Pending → Confirmed → Shipping → Delivered`; không được hủy khi đã Delivered.

### Áp dụng: ô "Số lượng" nhận số nguyên 1–100
Công thức: **EP → BVA → trường hợp đặc biệt**.

| Input | Expected |
|---|---|
| 50 (EP valid) | Chấp nhận |
| 0, 101 (BVA) | Báo lỗi |
| 1, 100 (BVA) | Chấp nhận |
| -5, 1.5, `abc`, trống | Báo lỗi |
| `  5  ` (khoảng trắng) | Theo requirement (tự trim hoặc báo lỗi) |

### Kỹ thuật dựa trên kinh nghiệm

- **Error Guessing**: dựa vào kinh nghiệm để đoán chỗ hay lỗi — trường trống, chỉ có khoảng trắng, ký tự đặc biệt (`'`, `<script>`), số 0/âm/rất lớn, ngày 29/02, double-click, Back/Refresh giữa chừng, mất mạng, phiên đăng nhập hết hạn.
- **Exploratory Testing** — cách làm:
  1. Viết **charter**: *Explore [đối tượng] with [tài nguyên/cách thức] to discover [thông tin cần tìm]*. Ví dụ: "Explore trang Checkout với mã giảm giá và các phương thức thanh toán để tìm lỗi tính tổng tiền".
  2. **Time-box** 45–90 phút cho một charter.
  3. **Ghi chép** trong lúc test: đã thử gì, dữ liệu nào, bug, câu hỏi, ý tưởng test tiếp.
  4. Kết thúc: log bug, bổ sung test case cho các case quan trọng, báo lead ngắn gọn.
- **Checklist-based**: kiểm tra theo danh sách chuẩn bị sẵn (checklist UI ở §11, checklist API ở Bài 8 §7).

## 11. UI testing

| Nhóm | Kiểm tra |
|---|---|
| **Bố cục & hiển thị** | Đúng mockup (vị trí, màu, font, khoảng cách); chữ không bị cắt/tràn; ảnh, icon hiển thị đủ; tiếng Việt có dấu đúng |
| **Form & field** | Label, placeholder, trường bắt buộc có dấu `*`; giới hạn độ dài; message lỗi đúng chỗ, dễ hiểu, mất đi khi sửa đúng; dữ liệu đã nhập không mất khi submit lỗi; Tab đúng thứ tự; Enter để submit |
| **Nút & trạng thái** | Disable khi chưa đủ điều kiện; loading khi đang xử lý; chống double-click; hover/focus; thông báo thành công/thất bại |
| **Điều hướng** | Link đúng trang; Back/Refresh giữa chừng; mở trong tab mới; trang 404 |
| **Dữ liệu hiển thị** | Khớp API/DB; định dạng số tiền, ngày giờ, múi giờ; danh sách rỗng có thông báo; phân trang, sắp xếp, lọc |
| **Responsive** | Desktop, tablet, mobile (DevTools → Toggle device toolbar); không có thanh cuộn ngang thừa |
| **Cross-browser** | Chrome, Edge, Firefox, Safari theo phạm vi dự án |
| **Accessibility cơ bản** | Tương phản chữ/nền đủ đọc (WCAG: ≥ 4,5:1 với chữ thường); dùng được bằng bàn phím; ảnh có `alt` |

Ví dụ form Đăng ký — ngoài chức năng, kiểm tra thêm: thứ tự Tab, ẩn/hiện mật khẩu, message từng trường, giữ dữ liệu đã nhập khi lỗi, nút "Đăng ký" bị khóa khi đang gửi, hiển thị trên mobile.

## Ghi nhớ nhanh
- QA = quy trình, phòng ngừa · QC = sản phẩm, phát hiện. Verification = so với đặc tả · Validation = so với nhu cầu (không phải static/dynamic).
- Error → Defect → Failure. 7 nguyên tắc: nhớ ý nghĩa của ít nhất 4.
- SDLC: Requirement → Design → Development → Testing → Deployment → Maintenance; Waterfall / V-Model / Agile.
- Scrum: PO, Scrum Master, Developers · Sprint, Planning, Daily (15 phút), Review, Retrospective · Product Backlog, Sprint Backlog, Increment + DoD · AC dạng Given–When–Then.
- STLC 6 giai đoạn; ISTQB tách Monitoring & Control, Analysis (cái gì) / Design (như thế nào).
- Severity = ảnh hưởng, Priority = khẩn cấp; ví dụ "sai logo" là Severity thấp – Priority cao.
- Smoke rộng–nông–build mới · Sanity hẹp–phần vừa sửa · Retest = bug đã fix chưa · Regression = có lỗi mới không; phạm vi regression = phần sửa + phần dùng chung + luồng chính.
- EP chọn đại diện nhóm · BVA test tại biên `min-1, min, max, max+1`.
- Exploratory = charter + time-box + ghi chép · Error guessing = đoán chỗ hay lỗi theo kinh nghiệm.
