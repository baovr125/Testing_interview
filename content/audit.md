# TÀI LIỆU ÔN TẬP AUDIT — FULL STACK TESTER (FRESHER)

## Mục lục

1. [Self Introduction — English](#1-self-introduction--english)
2. [Software Testing Foundation](#2-software-testing-foundation)
3. [Java cơ bản & OOP](#3-java-cơ-bản--oop)
4. [Unit Test — TestNG](#4-unit-test--testng)
5. [Database SQL — PostgreSQL](#5-database-sql--postgresql)
6. [AI for Tester](#6-ai-for-tester)
7. [Web Automation — Selenium & POM](#7-web-automation--selenium--pom)
8. [API Testing — cURL, Hoppscotch, JMeter](#8-api-testing--curl-hoppscotch-jmeter)
9. [Git](#9-git)
10. [Situation-Based Questions](#10-situation-based-questions)
11. [Experience, Working Mindset & Soft Skills](#11-experience-working-mindset--soft-skills)
12. [Phụ lục — Playwright (Nice to know)](#12-phụ-lục--playwright-nice-to-know)
13. [Quick Review](#13-quick-review)
14. [Mock Audit](#14-mock-audit)
15. [Mock Audit Answer Key](#15-mock-audit-answer-key)
16. [Study Priority](#16-study-priority)

---

## 1. Self Introduction — English

### Bản đầy đủ (~45–60 giây)

> Good morning. My name is [Your Name]. I'm a Fresher Full Stack Tester at FPT Software in Nha Trang. My major is Computer Science. I joined FPT Software as an intern, and then I became a Fresher. I have four months of experience working on a real project.
>
> In my daily work, I analyze requirements, design test cases, and execute them. When I find a bug, I report it in Jira with clear steps to reproduce, expected and actual results, and evidence. Besides testing on the UI, I test APIs with Postman and use basic SQL to check data in the database. I'm working in an Agile Scrum team.
>
> Right now, I'm learning Selenium WebDriver with Java to improve my automation skills. My goal is to become a full stack tester who is good at both manual and automation testing. Thank you.

### Bản ngắn (~30 giây)

> Hello, my name is [Your Name]. I'm a Fresher Full Stack Tester at FPT Software in Nha Trang, and my major is Computer Science. I have four months of experience on a real project. My main tasks are analyzing requirements, designing and executing test cases, and reporting bugs in Jira. I also test APIs with Postman and check data with SQL. Now I'm learning Selenium with Java, and I want to grow in automation testing. Thank you.

### Mẹo và lưu ý

- Nhớ từ khóa theo thứ tự, không học thuộc từng chữ: *intern → fresher → 4 months real project → requirements → test cases → Jira → Postman → SQL → Agile → Selenium Java → goal*.
- Nói chậm, rõ; ngắt nghỉ ngắn sau mỗi đoạn. Bản đầy đủ khoảng 140 từ ≈ 55–60 giây.
- Dùng từ **"learning"** cho Selenium — không nói là đã có kinh nghiệm Automation trong dự án.
- Phát âm: *requirement* /rɪˈkwaɪərmənt/ · *Selenium* /səˈliːniəm/ · *Jira* /ˈdʒɪərə/ · *API* đọc A-P-I · *SQL* đọc S-Q-L hoặc "sequel".
- Sau phần giới thiệu thường bị hỏi tiếp về công việc hằng ngày, Postman, SQL, Automation → xem EX01–EX09.

| Tình huống | Câu nói |
|---|---|
| Chưa nghe rõ | *Sorry, could you please repeat the question?* |
| Nói quá nhanh | *Could you please speak a little more slowly?* |
| Cần thời gian suy nghĩ | *That's a good question. Let me think for a moment.* |
| Muốn giải thích bằng tiếng Việt (nếu được phép) | *If it's okay, may I explain this part in Vietnamese?* |
| Chưa có kinh nghiệm thực tế | *I don't have real project experience with this yet, but I understand that...* |

### Trả lời bằng tiếng Anh

#### EN01. Can you tell me about your current project?

**Trả lời mẫu:**
> I'm working on a [web application] project for [domain, if I'm allowed to share]. I have been on the project for about four months, and I mainly test the [module name] features. I read the requirements, write test cases, execute them, and report bugs in Jira. I also test APIs with Postman and check data in the database with SQL.

**Điểm cần nhớ:**
- Không nêu tên khách hàng hay thông tin bảo mật (NDA) — chỉ điền phần được phép chia sẻ.

#### EN02. What do you do every day at work?

**Trả lời mẫu:**
> Every morning, I check my tasks and bugs in Jira [and join the daily meeting]. Then I read the requirements and write or update test cases. I run the tests on the test environment. When I find a bug, I report it in Jira with clear steps and evidence, and I retest the bugs that developers have fixed. At the end of the day, I update the status of my tasks.

**Điểm cần nhớ:**
- Khung: **Morning → During the day → End of the day**.

#### EN03. What are your strengths and weaknesses?

**Trả lời mẫu:**
> My strength is that I am careful. My bug reports are clear, so developers can reproduce bugs quickly. I can also check a feature at three levels: the UI, the API, and the database. My weakness is that I don't have much automation experience in real projects yet. To improve, I'm learning Selenium with Java and TestNG, and I practice writing test scripts regularly.

**Điểm cần nhớ:**
- Điểm yếu thật + cách cải thiện cụ thể.

#### EN04. Why do you want to learn automation testing? What is your goal?

**Trả lời mẫu:**
> Regression testing takes a lot of time because we repeat it in every sprint. Automation can run these tests faster and more often. My major is Computer Science, so I enjoy writing code. My goal in the next two to three years is to become a full stack tester who is good at both manual and automation testing.

**Điểm cần nhớ:**
- Lý do từ công việc thật + nền tảng phù hợp + mục tiêu rõ ràng.

#### EN05. Hãy viết một bug report bằng tiếng Anh.

**Trả lời mẫu:**

```text
Title: [Login] User can log in with a password that contains only spaces
Environment: QA - Chrome (Windows 11) - Build 1.4.2
Precondition: Account "tester01" is active
Steps to Reproduce:
  1. Open the Login page
  2. Enter Username: tester01
  3. Enter Password: "   " (3 spaces)
  4. Click "Login"
Expected Result: The error message "Password is required" is displayed. The user cannot log in.
Actual Result: The user logs in successfully and the Dashboard page is displayed.
Severity: Critical | Priority: High
Attachments: login_whitespace.mp4
```

**Giải thích:** Cụm từ hay dùng: *is displayed / is not displayed*, *cannot*, *should*, *successfully*, *unexpectedly*, *returns status code 500*. Viết Expected và Actual ở thì hiện tại đơn.

**Điểm cần nhớ:**
- Title: **[Module] + vấn đề + điều kiện**. Expected/Actual: câu ngắn, thì hiện tại đơn.

---

## 2. Software Testing Foundation

### 2.1. Software Testing Fundamentals

#### T01. Bạn hiểu Software Testing là gì?

**Trả lời mẫu:**
> Software Testing là quá trình kiểm tra và đánh giá phần mềm để xác định phần mềm có hoạt động đúng theo requirement hay không, đồng thời tìm ra lỗi trước khi sản phẩm đến tay người dùng. Testing gồm hai dạng: review tài liệu mà không chạy phần mềm (Static Testing) và chạy phần mềm để kiểm tra (Dynamic Testing). Kết quả testing cung cấp thông tin về chất lượng để team quyết định có release hay không.

**Giải thích:** Nhiều người nghĩ Testing chỉ là "tìm bug". Thực tế Testing còn xác nhận phần mềm đáp ứng nhu cầu, giảm rủi ro và cung cấp thông tin chất lượng cho team. Static Testing (review requirement, review test case) giúp phát hiện lỗi sớm, chi phí sửa thấp.

**Ví dụ:** Với chức năng Login: tester đọc requirement và phát hiện chưa có quy định khi nhập sai mật khẩu nhiều lần (Static Testing). Sau khi có build, tester nhập username/password để kiểm tra kết quả thực tế (Dynamic Testing).

**Điểm cần nhớ:**
- Testing = kiểm tra + đánh giá chất lượng, không chỉ tìm bug.
- Gồm Static Testing (review) và Dynamic Testing (chạy phần mềm).

#### T02. Mục đích của việc Testing là gì?

**Trả lời mẫu:**
> Mục đích chính của Testing là tìm defect càng sớm càng tốt, xác nhận phần mềm đáp ứng đúng requirement và nhu cầu người dùng, giảm rủi ro khi release và cung cấp thông tin để team ra quyết định. Ngoài ra, testing sớm như review requirement còn giúp ngăn ngừa defect ngay từ đầu.

**Giải thích:** Testing không chứng minh được phần mềm "không còn lỗi" — chỉ chứng minh được lỗi có tồn tại. Vì vậy mục tiêu thực tế là giảm rủi ro xuống mức chấp nhận được.

**Ví dụ:** Khi review user story "Reset password", tester hỏi BA: *"Link reset hết hạn sau bao lâu?"*. Câu hỏi này giúp dev code đúng ngay từ đầu, tránh được một defect.

**Điểm cần nhớ:**
- Tìm defect sớm, xác nhận requirement, giảm rủi ro, cung cấp thông tin chất lượng, ngăn ngừa defect.

#### T03. QA và QC khác nhau như thế nào?

**Trả lời mẫu:**
> QA (Quality Assurance) tập trung vào **quy trình**, mang tính **phòng ngừa** — đảm bảo quy trình làm phần mềm đúng để hạn chế lỗi phát sinh. QC (Quality Control) tập trung vào **sản phẩm**, mang tính **phát hiện** — kiểm tra sản phẩm để tìm lỗi. Testing là một hoạt động thuộc QC.

**Giải thích:**

| Tiêu chí | QA | QC |
|---|---|---|
| Tập trung vào | Quy trình (Process) | Sản phẩm (Product) |
| Tính chất | Phòng ngừa (Preventive) | Phát hiện (Detective) |
| Thời điểm | Xuyên suốt dự án | Khi đã có sản phẩm/build |
| Ví dụ hoạt động | Xây dựng quy trình review, checklist, training, audit quy trình | Thực thi test case, tìm bug, verify bug fix |

**Ví dụ:** Quy định "mọi test case phải được review trước khi thực thi" là hoạt động QA. Việc chạy test case trên chức năng Register và log bug là hoạt động QC.

**Điểm cần nhớ:**
- QA = Process + Prevention. QC = Product + Detection.
- Testing thuộc QC.

#### T04. Verification và Validation khác nhau như thế nào?

**Trả lời mẫu:**
> Verification trả lời câu hỏi *"Are we building the product right?"* — kiểm tra sản phẩm có làm đúng theo tài liệu, đặc tả hay không, thường thông qua review, walkthrough, không cần chạy code. Validation trả lời câu hỏi *"Are we building the right product?"* — kiểm tra sản phẩm có đúng với nhu cầu thực tế của người dùng hay không, thông qua việc chạy phần mềm như System Testing, UAT.

**Giải thích:**

| Tiêu chí | Verification | Validation |
|---|---|---|
| Câu hỏi | Làm **đúng cách** chưa? | Làm **đúng thứ** chưa? |
| So sánh với | Requirement, design, spec | Nhu cầu thực tế của người dùng |
| Cách thực hiện | Review, walkthrough, inspection (Static) | Chạy phần mềm (Dynamic) |
| Ví dụ | Review spec, review test case | System Testing, UAT |

**Ví dụ:** Verification: review tài liệu thấy design có thông báo lỗi khi password dưới 8 ký tự đúng theo spec. Validation: người dùng thực sự đăng ký được tài khoản và thấy quy trình dễ dùng.

**Điểm cần nhớ:**
- Verification = "build the product **right**" (đúng spec).
- Validation = "build the **right** product" (đúng nhu cầu).

#### T05. Error, Defect, Bug và Failure khác nhau như thế nào?

**Trả lời mẫu:**
> Error là sai sót do con người gây ra, ví dụ dev hiểu sai requirement. Error dẫn tới Defect — là lỗi nằm trong code hoặc tài liệu. Bug là cách gọi thông dụng của Defect. Khi phần mềm chạy vào đoạn code có defect và cho ra kết quả khác với mong đợi thì gọi là Failure — đây là thứ người dùng nhìn thấy.

**Giải thích:** Chuỗi quan hệ: **Error (con người) → Defect/Bug (trong sản phẩm) → Failure (khi chạy)**. Không phải defect nào cũng gây failure — nếu đoạn code lỗi không bao giờ được chạy tới thì failure không xảy ra.

**Ví dụ:** Requirement: người dùng từ **18 tuổi trở lên** được đăng ký. Dev viết `if (age > 18)` thay vì `if (age >= 18)` → đây là Error dẫn đến Defect trong code. Khi người dùng 18 tuổi đăng ký bị từ chối → Failure.

**Điểm cần nhớ:**
- Error → Defect (= Bug) → Failure.
- Failure là biểu hiện người dùng thấy được khi chạy phần mềm.

#### T06. Test Case là gì? Một Test Case gồm những thành phần nào?

**Trả lời mẫu:**
> Test Case là tập hợp các điều kiện, dữ liệu đầu vào, các bước thực hiện và kết quả mong đợi dùng để kiểm tra một chức năng hoặc một yêu cầu cụ thể. Một test case thường gồm: Test Case ID, Title, Precondition, Test Data, Test Steps, Expected Result, Actual Result và Status. Test case tốt phải rõ ràng để người khác đọc cũng có thể thực hiện lại được.

**Giải thích:**

| Thành phần | Ý nghĩa |
|---|---|
| Test Case ID | Mã định danh, ví dụ `TC_LOGIN_001` |
| Title | Mô tả ngắn mục tiêu kiểm tra |
| Requirement ID | Liên kết tới requirement/user story (traceability) |
| Precondition | Điều kiện cần có trước khi test |
| Test Data | Dữ liệu dùng để test |
| Test Steps | Các bước thực hiện |
| Expected Result | Kết quả mong đợi theo requirement |
| Actual Result | Kết quả thực tế khi chạy |
| Status | Pass / Fail / Blocked / Not Run |
| Priority | Mức độ ưu tiên thực thi |

**Ví dụ:**

| ID | Title | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|
| TC_LOGIN_002 | Login thất bại khi nhập sai password | Tài khoản `tester01` đã tồn tại và đang active | 1. Mở trang Login<br>2. Nhập username, password<br>3. Click "Login" | username: `tester01`<br>password: `Wrong@123` | Hiển thị lỗi "Invalid username or password", vẫn ở trang Login |

**Điểm cần nhớ:**
- Mỗi test case nên kiểm tra **một mục tiêu**.
- Expected Result phải cụ thể, đo được (không viết chung chung như "hệ thống hoạt động bình thường").

#### T07. Test Scenario là gì? Khác Test Case thế nào?

**Trả lời mẫu:**
> Test Scenario mô tả **cái gì cần test** ở mức tổng quát — một tình huống hoặc một luồng chức năng. Test Case mô tả **test như thế nào** một cách chi tiết với steps, data và expected result. Một Test Scenario thường được chia thành nhiều Test Case.

**Giải thích:** Scenario giúp nhìn tổng quan phạm vi cần test, tránh bỏ sót; Test Case giúp thực thi chính xác và lặp lại được.

**Ví dụ:** Scenario: *"Kiểm tra chức năng Login"* → các test case:
- TC1: Login thành công với tài khoản hợp lệ.
- TC2: Login thất bại khi sai password.
- TC3: Login thất bại khi để trống username.
- TC4: Tài khoản bị khóa sau 3 lần nhập sai password.

**Điểm cần nhớ:**
- Scenario = "What to test" (tổng quát). Test Case = "How to test" (chi tiết).
- 1 Scenario → nhiều Test Case.

#### T08. Test Plan là gì?

**Trả lời mẫu:**
> Test Plan là tài liệu mô tả kế hoạch kiểm thử cho một dự án hoặc một release, bao gồm: phạm vi test (in scope, out of scope), cách tiếp cận, nguồn lực, lịch trình, môi trường, công cụ, tiêu chí bắt đầu và kết thúc (entry/exit criteria) và các rủi ro. Test Plan thường do Test Lead viết; ở vị trí Fresher, em cần đọc hiểu Test Plan để biết phạm vi và kế hoạch mình phải làm.

**Giải thích:** Test Plan trả lời các câu hỏi: Test cái gì? Không test cái gì? Test như thế nào? Ai test? Khi nào? Ở môi trường nào? Khi nào được coi là test xong?

**Ví dụ:** Test Plan Sprint 5: In scope: Login, Register, Profile. Out of scope: Payment. Môi trường: QA. Công cụ: Jira, Postman. Exit criteria: 100% test case được thực thi, không còn bug Critical/Major ở trạng thái open.

**Điểm cần nhớ:**
- Nội dung chính: Scope, Approach, Resources, Schedule, Environment, Entry/Exit Criteria, Risks.

#### T09. Test Data là gì? Bạn chuẩn bị Test Data như thế nào?

**Trả lời mẫu:**
> Test Data là dữ liệu đầu vào dùng để thực hiện test case, ví dụ tài khoản đăng nhập, email, số điện thoại, file upload hoặc các bản ghi trong database. Em chuẩn bị test data gồm nhiều loại: dữ liệu hợp lệ, không hợp lệ, giá trị biên và các trường hợp đặc biệt như để trống, ký tự đặc biệt. Test data nên được chuẩn bị trước khi thực thi để quá trình test không bị gián đoạn.

**Giải thích:** Test data tốt giúp phát hiện được nhiều lỗi hơn. Không dùng dữ liệu thật của khách hàng (dữ liệu cá nhân) trên môi trường test nếu chưa được phép.

**Ví dụ:** Test data cho trường Email:

| Loại | Giá trị |
|---|---|
| Valid | `tester01@gmail.com` |
| Invalid | `tester01gmail.com`, `tester01@`, `@gmail.com` |
| Special | Để trống, chỉ có khoảng trắng, email có chữ in hoa `Tester01@Gmail.com` |
| Duplicate | Email đã được đăng ký trước đó |

**Điểm cần nhớ:**
- Test data gồm: valid, invalid, boundary, special.
- Có thể tạo qua UI, API hoặc SQL (khi được phép trên môi trường test).

#### T10. Test Suite là gì?

**Trả lời mẫu:**
> Test Suite là tập hợp các test case được nhóm lại theo một mục đích chung, ví dụ theo module như Login Suite, hoặc theo loại test như Smoke Suite, Regression Suite. Test Suite giúp quản lý và thực thi test case có tổ chức hơn.

**Giải thích:** Trong công cụ quản lý test, suite là một nhóm test case. Trong Postman, một Collection cũng có thể xem như một test suite cho API. Trong TestNG, file `testng.xml` dùng để định nghĩa test suite cho automation.

**Ví dụ:** *Smoke Suite* gồm 15 test case quan trọng nhất (login, xem sản phẩm, thêm giỏ hàng, checkout) được chạy mỗi khi có build mới.

**Điểm cần nhớ:**
- Test Suite = nhóm test case theo module hoặc theo mục đích (Smoke, Regression).

#### T11. Expected Result và Actual Result là gì?

**Trả lời mẫu:**
> Expected Result là kết quả mong đợi, được xác định dựa trên requirement và viết **trước khi** thực thi test. Actual Result là kết quả thực tế quan sát được khi thực thi test. Nếu Actual khớp Expected thì test case Pass; nếu khác thì test case Fail và em sẽ phân tích, log bug.

**Giải thích:** Expected Result phải dựa trên **requirement**, không dựa trên hành vi hiện tại của hệ thống. Nếu viết expected theo những gì hệ thống đang hiển thị thì sẽ bỏ sót bug.

**Ví dụ:**
- Expected: Hiển thị thông báo *"Email is invalid"* và không cho submit form.
- Actual: Form được submit thành công với email `abc@`.
→ Fail → log bug.

**Điểm cần nhớ:**
- Expected viết trước, dựa trên requirement. Actual ghi nhận khi chạy.
- Expected ≠ Actual → Fail → phân tích → log bug.

#### T12. Test Coverage là gì?

**Trả lời mẫu:**
> Test Coverage là mức độ mà các requirement hoặc chức năng của phần mềm được bao phủ bởi test case. Ví dụ, Requirement Coverage được tính bằng số requirement đã có test case chia cho tổng số requirement. Coverage giúp em biết còn requirement nào chưa được test để bổ sung, tránh bỏ sót.

**Giải thích:** Để theo dõi coverage, team thường dùng **RTM (Requirement Traceability Matrix)** — bảng ánh xạ giữa requirement và test case. Coverage cao không có nghĩa là không còn bug, nhưng coverage thấp chắc chắn là có rủi ro.

**Ví dụ:**

| Requirement | Test Case | Covered? |
|---|---|---|
| REQ-01 Login | TC_LOGIN_001 → 006 | Có |
| REQ-02 Register | TC_REG_001 → 008 | Có |
| REQ-03 Forgot Password | — | **Chưa** |

→ Coverage = 2/3 ≈ 67%. Cần bổ sung test case cho REQ-03.

**Điểm cần nhớ:**
- Requirement Coverage = (Số requirement có test case / Tổng số requirement) × 100%.
- Công cụ theo dõi: RTM.

#### T13. Bạn biết những nguyên tắc cơ bản nào của Software Testing?

**Trả lời mẫu:**
> Theo ISTQB có 7 nguyên tắc: (1) Testing chỉ chứng minh có lỗi, không chứng minh hết lỗi; (2) Không thể test toàn bộ mọi trường hợp; (3) Test càng sớm càng tiết kiệm chi phí; (4) Lỗi thường tập trung ở một số module; (5) Test case cũ chạy mãi sẽ kém hiệu quả nên cần cập nhật — còn gọi là Pesticide Paradox; (6) Testing phụ thuộc vào ngữ cảnh; (7) Không có lỗi chưa chắc là sản phẩm tốt nếu không đáp ứng nhu cầu người dùng.

**Giải thích:**

| # | Nguyên tắc | Ý nghĩa thực tế |
|---|---|---|
| 1 | Testing shows the presence of defects, not their absence | Test pass hết không có nghĩa là phần mềm không còn lỗi |
| 2 | Exhaustive testing is impossible | Phải dùng test design techniques và ưu tiên theo rủi ro |
| 3 | Early testing saves time and money | Review requirement sớm, lỗi phát hiện càng muộn chi phí sửa càng cao |
| 4 | Defects cluster together | Khoảng 80% lỗi nằm ở 20% module → tập trung test kỹ các module này |
| 5 | Tests wear out (Pesticide Paradox) | Lặp lại cùng một bộ test sẽ khó tìm thêm lỗi mới → cần cập nhật, bổ sung test case |
| 6 | Testing is context dependent | Test app ngân hàng khác test game (bảo mật, độ chính xác...) |
| 7 | Absence-of-defects fallacy | Hết bug nhưng sai nhu cầu người dùng thì sản phẩm vẫn thất bại |

**Ví dụ:** Module Payment từng có nhiều bug ở sprint trước → sprint này em ưu tiên test kỹ hơn (nguyên tắc 4).

**Điểm cần nhớ:**
- Nắm ý nghĩa + ví dụ của ít nhất 4 nguyên tắc: chỉ chứng minh có lỗi, không thể test hết, test sớm, lỗi tập trung.

#### T40. Theo bạn, một Tester cần có những năng lực gì?

**Trả lời mẫu:**
> Em nghĩ một tester cần bốn nhóm năng lực. Thứ nhất là kiến thức testing: quy trình, kỹ thuật thiết kế test case, viết bug report. Thứ hai là kỹ năng kỹ thuật: SQL, API testing, Git và automation. Thứ ba là hiểu nghiệp vụ của dự án để biết người dùng thực sự cần gì. Thứ tư là kỹ năng mềm và tư duy: cẩn thận, tò mò, giao tiếp rõ ràng với dev và BA, và luôn nhìn sản phẩm từ góc độ người dùng.

**Giải thích:**

| Nhóm năng lực | Ví dụ |
|---|---|
| Kiến thức testing | STLC, kỹ thuật thiết kế test case, Defect Life Cycle |
| Kỹ thuật | SQL, API (cURL, Hoppscotch), Git, Java + Selenium, TestNG |
| Nghiệp vụ (domain) | Hiểu luồng đặt hàng, thanh toán của hệ thống đang test |
| Kỹ năng mềm & tư duy | Cẩn thận, tò mò, giao tiếp, làm việc nhóm, tự học |

**Điểm cần nhớ:**
- 4 nhóm: **Testing – Kỹ thuật – Nghiệp vụ – Kỹ năng mềm & tư duy**.

### 2.2. Testing Process

#### T14. STLC là gì? Gồm những giai đoạn nào?

**Trả lời mẫu:**
> STLC là vòng đời kiểm thử phần mềm, gồm các giai đoạn: Requirement Analysis — phân tích yêu cầu; Test Planning — lập kế hoạch; Test Case Development — thiết kế test case và chuẩn bị test data; Test Environment Setup — chuẩn bị môi trường; Test Execution — thực thi test và log bug; và Test Cycle Closure — tổng kết. Mỗi giai đoạn có tiêu chí bắt đầu và kết thúc riêng (entry/exit criteria).

**Giải thích:**

| Giai đoạn | Tester làm gì | Output |
|---|---|---|
| 1. Requirement Analysis | Đọc hiểu requirement, xác định điểm cần test, đặt câu hỏi | Q&A list, danh sách requirement có thể test |
| 2. Test Planning | Xác định scope, approach, effort, lịch trình, rủi ro | Test Plan, Estimation |
| 3. Test Case Development | Viết test case, chuẩn bị test data, review test case | Test Cases, Test Data, RTM |
| 4. Test Environment Setup | Chuẩn bị môi trường, tài khoản, kiểm tra build | Môi trường sẵn sàng, kết quả Smoke Test |
| 5. Test Execution | Chạy test, ghi kết quả, log bug, retest, regression | Test Results, Bug Reports |
| 6. Test Cycle Closure | Đánh giá exit criteria, tổng hợp báo cáo, rút kinh nghiệm | Test Summary Report |

- **STLC nằm trong SDLC** (Software Development Life Cycle).
- Trong **Agile/Scrum**, các giai đoạn STLC diễn ra gọn hơn và lặp lại trong từng sprint.

**Ví dụ:** Trong một sprint: đầu sprint đọc user story và hỏi BA → viết test case → khi dev deploy lên môi trường QA thì chạy smoke → thực thi test case, log bug → retest → cuối sprint tổng hợp kết quả.

**Điểm cần nhớ:**
- 6 giai đoạn: **Requirement Analysis → Test Planning → Test Case Development → Environment Setup → Test Execution → Test Closure**.
- Entry criteria = điều kiện để bắt đầu; Exit criteria = điều kiện để kết thúc.

#### T15. Trong giai đoạn Requirement Analysis, Tester làm những gì?

**Trả lời mẫu:**
> Em đọc kỹ tài liệu như user story, acceptance criteria, mockup để hiểu chức năng và nghiệp vụ. Em xác định những điểm có thể test được, tìm các chỗ chưa rõ, thiếu hoặc mâu thuẫn và ghi lại thành câu hỏi để hỏi BA hoặc PO. Em cũng xác định cần test ở những tầng nào: UI, API hay Database.

**Giải thích:** Đây là giai đoạn rẻ nhất để phát hiện lỗi (lỗi ở requirement). Câu hỏi nên cụ thể, có ví dụ, và câu trả lời cần được ghi nhận bằng văn bản (Q&A log, comment trên Jira).

**Ví dụ:** User story: *"Là người dùng, tôi muốn reset password qua email."* Câu hỏi:
- Link reset hết hạn sau bao lâu?
- Gửi yêu cầu reset nhiều lần thì link cũ còn dùng được không?
- Password mới có được trùng password cũ không?
- Email không tồn tại thì hệ thống hiển thị gì?

**Điểm cần nhớ:**
- Đọc hiểu → xác định điểm cần test → đặt câu hỏi → ghi nhận câu trả lời.

#### T16. Test Planning là gì? Fresher tham gia vào giai đoạn này như thế nào?

**Trả lời mẫu:**
> Test Planning là giai đoạn lập kế hoạch kiểm thử: xác định phạm vi, cách tiếp cận, ước lượng effort, phân công, lịch trình, môi trường, công cụ và rủi ro. Giai đoạn này chủ yếu do Test Lead thực hiện. Ở vị trí Fresher, em tham gia bằng cách nắm rõ phạm vi được giao, ước lượng thời gian cho task của mình và báo sớm nếu thấy rủi ro.

**Giải thích:** Entry/Exit criteria là phần quan trọng trong Test Plan.

**Ví dụ:**
- Entry criteria: Build đã deploy lên môi trường QA, Smoke Test pass, test case đã được review.
- Exit criteria: 100% test case đã thực thi, không còn bug Critical/Major open, các bug còn lại đã được PO chấp nhận.

**Điểm cần nhớ:**
- Output: Test Plan, Estimation.
- Fresher: hiểu scope, estimate task của mình, báo rủi ro sớm.

#### T17. Bạn thiết kế Test Case theo những bước nào?

**Trả lời mẫu:**
> Em đọc requirement và acceptance criteria, sau đó liệt kê các test scenario. Với từng scenario, em áp dụng các kỹ thuật như Equivalence Partitioning, Boundary Value Analysis, Decision Table để chọn dữ liệu test. Em viết test case bao gồm cả trường hợp positive, negative và boundary, chuẩn bị test data, rồi nhờ lead hoặc đồng nghiệp review. Cuối cùng em map test case với requirement để đảm bảo không bỏ sót.

**Giải thích:** Một test case tốt cần: rõ ràng, độc lập, có expected result cụ thể, có thể lặp lại và truy vết được về requirement.

**Ví dụ:** Requirement: *"Password dài 8–16 ký tự."* → Scenario: kiểm tra độ dài password → Test case theo BVA: 7, 8, 16, 17 ký tự + để trống.

**Điểm cần nhớ:**
- Requirement → Scenario → Kỹ thuật thiết kế → Test Case → Test Data → Review → Map requirement.

#### T18. Bạn thực hiện Test Execution như thế nào?

**Trả lời mẫu:**
> Trước khi thực thi, em kiểm tra môi trường và test data đã sẵn sàng, sau đó chạy smoke test để chắc chắn build ổn định. Em thực thi test case theo thứ tự ưu tiên, ghi lại actual result và cập nhật trạng thái Pass, Fail hoặc Blocked. Khi test case fail, em reproduce lại và log bug. Khi dev fix xong, em retest bug và chạy regression cho các phần liên quan.

**Giải thích:**

| Status | Ý nghĩa |
|---|---|
| Pass | Actual khớp Expected |
| Fail | Actual khác Expected |
| Blocked | Không thể thực thi do lỗi khác, môi trường hỏng, thiếu data |
| Not Run | Chưa thực thi |

**Ví dụ:** Test case "Checkout" bị **Blocked** vì chức năng "Add to cart" đang lỗi — không thể đi tới bước checkout.

**Điểm cần nhớ:**
- Smoke trước → chạy theo priority → ghi kết quả → log bug → retest → regression.

#### T19. Một Bug Report gồm những thông tin gì?

**Trả lời mẫu:**
> Một bug report tốt gồm: Summary ngắn gọn mô tả lỗi, Environment như môi trường, browser, build version, Precondition, Steps to Reproduce rõ ràng từng bước, Test Data, Expected Result, Actual Result, Severity, Priority và Evidence như screenshot, video, log hoặc request/response. Mục tiêu là để developer đọc xong có thể reproduce được lỗi ngay mà không cần hỏi lại.

**Giải thích:**
- **Summary** nên theo công thức: **[Module] + Vấn đề + Điều kiện**.
- Mỗi bug report chỉ mô tả **một lỗi**.
- Trước khi log: reproduce lại ít nhất 1–2 lần và tìm trên Jira xem đã có bug trùng chưa.
- Viết khách quan, mô tả sự việc, không đổ lỗi.

**Ví dụ:**

```text
Summary: [Login] Hệ thống cho phép đăng nhập khi password chỉ chứa khoảng trắng
Environment: QA - Chrome (Windows 11) - Build 1.4.2
Precondition: Tài khoản tester01 đang active
Steps to Reproduce:
  1. Mở trang Login
  2. Nhập Username: tester01
  3. Nhập Password: "   " (3 khoảng trắng)
  4. Click "Login"
Expected Result: Hiển thị lỗi "Password is required", không đăng nhập được
Actual Result: Đăng nhập thành công, chuyển tới trang Dashboard
Severity: Critical | Priority: High
Evidence: login_whitespace.mp4, screenshot_dashboard.png
```

**Điểm cần nhớ:**
- Steps rõ ràng + Expected + Actual + Evidence = dev reproduce được ngay.
- 1 bug = 1 report. Kiểm tra trùng trước khi log.

#### T20. Severity và Priority khác nhau như thế nào? Cho ví dụ.

**Trả lời mẫu:**
> Severity là mức độ **ảnh hưởng** của bug tới hệ thống, thường do tester đánh giá. Priority là mức độ **cần sửa gấp** của bug, thường do PO, PM hoặc Lead quyết định dựa trên yếu tố business. Ví dụ, logo công ty bị sai ở trang chủ có Severity thấp vì không ảnh hưởng chức năng, nhưng Priority cao vì ảnh hưởng hình ảnh thương hiệu và cần sửa ngay.

**Giải thích:**

| | Severity | Priority |
|---|---|---|
| Ý nghĩa | Mức độ nghiêm trọng về mặt kỹ thuật | Mức độ khẩn cấp cần sửa |
| Ai đánh giá | Thường là Tester | Thường là PO/PM/Lead |
| Mức độ ví dụ | Critical / Major / Minor / Trivial | High / Medium / Low |

| Kết hợp | Ví dụ |
|---|---|
| Severity cao – Priority cao | Không thể đăng nhập; thanh toán bị lỗi |
| Severity cao – Priority thấp | Ứng dụng bị crash ở một chức năng rất ít người dùng, sắp bị loại bỏ |
| Severity thấp – Priority cao | Sai logo, sai tên công ty ở trang chủ |
| Severity thấp – Priority thấp | Lỗi chính tả ở trang ít người truy cập |

**Điểm cần nhớ:**
- Severity = **Impact** (ảnh hưởng). Priority = **Urgency** (khẩn cấp).
- Nhớ sẵn ví dụ "Severity thấp – Priority cao" vì interviewer rất hay hỏi.

#### T21. Defect Life Cycle gồm những trạng thái nào?

**Trả lời mẫu:**
> Một bug thường đi qua các trạng thái: New khi tester vừa log, Assigned khi được giao cho dev, Open hoặc In Progress khi dev đang xử lý, Fixed khi dev sửa xong, sau đó tester Retest. Nếu đã hết lỗi thì chuyển Closed; nếu vẫn còn lỗi thì Reopen. Ngoài ra có các trạng thái như Rejected, Duplicate, Deferred. Workflow cụ thể trên Jira sẽ tùy theo cấu hình của từng dự án.

**Giải thích:**

```text
New → Assigned → Open / In Progress → Fixed → Ready for Retest → Retest
                                                          ├── Pass → Closed
                                                          └── Fail → Reopened → Assigned ...

Các trạng thái khác:
- Rejected     : Dev/PO xác định không phải bug (đúng theo thiết kế)
- Duplicate    : Trùng với bug đã có
- Deferred     : Là bug thật nhưng hoãn sửa sang release sau
- Cannot Reproduce : Dev không reproduce được
```

**Ví dụ:** Em log bug → dev fix → em retest trên build mới thấy vẫn lỗi → Reopen, comment rõ build version và đính kèm evidence mới.

**Điểm cần nhớ:**
- New → Assigned → Open → Fixed → Retest → Closed / Reopened.
- Workflow thực tế tùy dự án.

#### T22. Giai đoạn Test Closure gồm những hoạt động gì?

**Trả lời mẫu:**
> Ở giai đoạn Test Closure, team kiểm tra exit criteria đã đạt chưa, tổng hợp kết quả test thành Test Summary Report gồm số test case pass/fail/blocked, số bug theo severity, các bug còn open và rủi ro còn lại. Team cũng rút kinh nghiệm cho các lần sau và lưu trữ tài liệu test như test case, test data để tái sử dụng.

**Giải thích:** Trong Agile/Scrum, test closure thường gắn với cuối sprint: tổng hợp kết quả test, tham gia Sprint Review/Retrospective.

**Ví dụ:** Test Summary: 120 test case — 112 Pass, 5 Fail, 3 Blocked; 18 bug (0 Critical open, 2 Minor deferred sang sprint sau).

**Điểm cần nhớ:**
- Kiểm tra exit criteria → Test Summary Report → Lessons learned → Lưu trữ testware.

#### T41. Quy trình test cơ bản theo ISTQB gồm những hoạt động nào? Khác STLC thế nào?

**Trả lời mẫu:**
> Theo ISTQB, quy trình test gồm 7 nhóm hoạt động: Test Planning — lập kế hoạch; Test Monitoring and Control — theo dõi tiến độ và điều chỉnh; Test Analysis — phân tích requirement để xác định cần test gì; Test Design — thiết kế test case; Test Implementation — chuẩn bị test data, môi trường và sắp xếp test suite; Test Execution — chạy test, log bug; và Test Completion — tổng kết. Về bản chất giống STLC, chỉ khác cách chia: ISTQB tách riêng việc theo dõi, điều chỉnh, và tách phân tích với thiết kế.

**Giải thích:**

| ISTQB | Tương ứng trong STLC |
|---|---|
| Test Planning | Test Planning |
| Test Monitoring & Control | Diễn ra xuyên suốt (báo cáo tiến độ, điều chỉnh kế hoạch) |
| Test Analysis | Requirement Analysis |
| Test Design | Test Case Development |
| Test Implementation | Test Case Development + Test Environment Setup |
| Test Execution | Test Execution |
| Test Completion | Test Cycle Closure |

**Điểm cần nhớ:**
- Test Analysis = test **cái gì**; Test Design = test **như thế nào**.
- Monitoring & Control diễn ra **suốt** quá trình test.

### 2.3. Testing Types

#### T23. Functional Testing và Non-functional Testing khác nhau như thế nào?

**Trả lời mẫu:**
> Functional Testing kiểm tra **hệ thống làm gì** — các chức năng có hoạt động đúng theo requirement không, ví dụ login, tìm kiếm, thanh toán. Non-functional Testing kiểm tra **hệ thống làm tốt đến mức nào** — như hiệu năng, bảo mật, khả năng sử dụng, tương thích trên các trình duyệt.

**Giải thích:**

| Functional | Non-functional |
|---|---|
| "What the system does" | "How well the system does it" |
| Login, Register, Search, Checkout | Performance, Security, Usability, Compatibility, Reliability |
| Dựa trên functional requirement | Dựa trên non-functional requirement (thời gian phản hồi, số user đồng thời...) |

**Ví dụ:** Tìm kiếm "phone" trả về đúng danh sách sản phẩm → Functional. Kết quả trả về trong dưới 2 giây và hiển thị đúng trên Chrome, Firefox, Safari → Non-functional.

**Điểm cần nhớ:**
- Functional = **What**. Non-functional = **How well**.

#### T24. Smoke Testing là gì?

**Trả lời mẫu:**
> Smoke Testing là kiểm tra nhanh các chức năng chính, quan trọng nhất trên một build mới để xác định build đó có đủ ổn định để tiếp tục test chi tiết hay không. Smoke Test có phạm vi rộng nhưng không đi sâu. Nếu Smoke Test fail, build sẽ bị trả lại cho dev, tránh lãng phí thời gian test trên một build lỗi.

**Giải thích:** Smoke Testing còn gọi là **Build Verification Testing**. Đây là bộ test rất phù hợp để automation vì được chạy mỗi khi có build mới.

**Ví dụ:** Build mới của trang thương mại điện tử: mở trang chủ → đăng nhập → tìm kiếm sản phẩm → thêm vào giỏ hàng → vào trang checkout. Nếu không đăng nhập được → reject build.

**Điểm cần nhớ:**
- Build mới → rộng, nông → quyết định build có "testable" không.

#### T25. Sanity Testing là gì? Khác Smoke Testing thế nào?

**Trả lời mẫu:**
> Sanity Testing là kiểm tra nhanh, tập trung vào một phần cụ thể vừa được sửa hoặc thay đổi nhỏ, để xác nhận phần đó hoạt động hợp lý trước khi test sâu hơn. Smoke Testing kiểm tra **rộng và nông** trên toàn bộ build mới, còn Sanity Testing kiểm tra **hẹp và sâu** vào phần vừa thay đổi.

**Giải thích:**

| Tiêu chí | Smoke Testing | Sanity Testing |
|---|---|---|
| Mục đích | Build có ổn định để test tiếp không? | Phần vừa sửa/thay đổi có hoạt động hợp lý không? |
| Phạm vi | Rộng, nông — các chức năng chính | Hẹp, sâu hơn — một vài chức năng liên quan |
| Thời điểm | Khi nhận build mới | Sau khi fix bug hoặc thay đổi nhỏ |
| Tài liệu | Thường có bộ test case Smoke cố định | Thường không có tài liệu chi tiết |

**Ví dụ:** Dev sửa lỗi tính sai tổng tiền khi áp mã giảm giá → Sanity: kiểm tra nhanh áp mã giảm giá với vài loại mã và vài đơn hàng.

**Điểm cần nhớ:**
- Smoke = rộng, nông, build mới. Sanity = hẹp, sâu, phần vừa thay đổi.
- Một số team dùng hai khái niệm khá gần nhau — quan trọng là giải thích được mục đích.

#### T26. Regression Testing là gì? Khi nào cần thực hiện?

**Trả lời mẫu:**
> Regression Testing là kiểm tra lại các chức năng đã hoạt động trước đó để đảm bảo những thay đổi mới như fix bug, thêm tính năng hay thay đổi cấu hình không làm hỏng các chức năng cũ. Regression được thực hiện sau khi fix bug, sau khi thêm tính năng mới và trước mỗi lần release. Vì lặp lại nhiều lần nên Regression rất phù hợp để automation.

**Giải thích:** Khi chọn phạm vi regression, tester cần xác định những chức năng có liên quan đến phần thay đổi (impact analysis) và các luồng nghiệp vụ quan trọng.

**Ví dụ:** Dev thay đổi cách tính phí vận chuyển → regression: giỏ hàng, áp mã giảm giá, tổng tiền, checkout, email xác nhận đơn hàng, lịch sử đơn hàng.

**Điểm cần nhớ:**
- Mục đích: thay đổi mới không làm hỏng chức năng cũ.
- Thời điểm: sau fix bug, thêm feature, trước release.

#### T27. Retesting là gì? Khác Regression Testing thế nào?

**Trả lời mẫu:**
> Retesting là chạy lại đúng test case hoặc đúng các bước đã gây ra bug để xác nhận bug đó đã được sửa. Regression Testing là kiểm tra các chức năng khác, các phần liên quan có bị ảnh hưởng bởi thay đổi hay không. Retest tập trung vào **bug đã fix**, còn Regression tập trung vào **những chức năng xung quanh**. Thông thường em retest trước, sau đó mới regression.

**Giải thích:**

| Tiêu chí | Retesting | Regression Testing |
|---|---|---|
| Mục đích | Xác nhận bug đã được fix | Xác nhận thay đổi không gây lỗi mới ở chức năng cũ |
| Phạm vi | Các test case đã fail | Các test case đã pass trước đó, các vùng liên quan |
| Có kế hoạch chính xác | Có — dựa trên bug cụ thể | Dựa trên phân tích ảnh hưởng |
| Thứ tự | Trước | Sau |

**Ví dụ:** Bug "Không áp được mã giảm giá SALE10" được fix → Retest: áp lại mã SALE10 với đúng steps trong bug. Regression: kiểm tra các mã giảm giá khác, tổng tiền, checkout.

**Điểm cần nhớ:**
- Retest = bug **đã fix** chưa? Regression = có **lỗi mới** phát sinh không?

#### T28. Integration Testing là gì?

**Trả lời mẫu:**
> Integration Testing là kiểm tra sự tương tác giữa các module, các thành phần hoặc các hệ thống khi được kết hợp với nhau — xem dữ liệu được truyền qua lại có đúng không và các phần có làm việc được với nhau không. Ví dụ kiểm tra frontend gọi API backend, hoặc module Order gọi sang module Payment.

**Giải thích:** Các cấp độ test (Test Levels) theo thứ tự:

| Level | Kiểm tra gì | Thường do ai thực hiện |
|---|---|---|
| Unit Testing | Từng hàm, từng class riêng lẻ | Developer |
| Integration Testing | Sự kết hợp giữa các module/hệ thống | Developer/Tester |
| System Testing | Toàn bộ hệ thống hoàn chỉnh | Tester |
| Acceptance Testing (UAT) | Đáp ứng nhu cầu business | Khách hàng/End user/PO |

**Ví dụ:** Sau khi đặt hàng thành công, module Order gọi Email Service để gửi email xác nhận → kiểm tra email được gửi với đúng mã đơn hàng, đúng tổng tiền.

**Điểm cần nhớ:**
- Integration = kiểm tra **giao tiếp giữa các thành phần**.
- Thứ tự level: Unit → Integration → System → Acceptance.

#### T29. System Testing là gì?

**Trả lời mẫu:**
> System Testing là kiểm tra toàn bộ hệ thống đã được tích hợp hoàn chỉnh, trên môi trường gần giống production, để xác nhận hệ thống đáp ứng đầy đủ requirement cả về functional và non-functional. Đây thường là giai đoạn mà team tester thực hiện chính, bao gồm cả kiểm tra các luồng end-to-end.

**Giải thích:** System Testing nhìn hệ thống như một khối thống nhất, kiểm tra từ góc nhìn người dùng, thường dùng kỹ thuật black-box.

**Ví dụ:** Luồng end-to-end: Đăng ký → Đăng nhập → Tìm sản phẩm → Thêm vào giỏ → Thanh toán → Nhận email xác nhận → Xem lịch sử đơn hàng.

**Điểm cần nhớ:**
- Toàn bộ hệ thống, end-to-end, môi trường gần production, do tester thực hiện.

#### T30. UAT là gì? Tester có vai trò gì trong UAT?

**Trả lời mẫu:**
> UAT là giai đoạn kiểm thử do khách hàng, người dùng cuối hoặc PO thực hiện để xác nhận hệ thống đáp ứng nhu cầu business và có thể chấp nhận để release. UAT thường thực hiện trên môi trường UAT với dữ liệu gần thực tế. Tester hỗ trợ bằng cách chuẩn bị test data, hướng dẫn, ghi nhận và xác minh các vấn đề mà người dùng phản hồi.

**Giải thích:** System Testing kiểm tra "đúng requirement chưa", UAT kiểm tra "đúng nhu cầu business chưa" — đây là hoạt động **Validation**.

**Ví dụ:** Phòng kế toán của khách hàng dùng thử chức năng xuất báo cáo doanh thu tháng trên môi trường UAT trước khi đồng ý go-live.

**Điểm cần nhớ:**
- UAT do khách hàng/end user/PO thực hiện; là bước cuối trước khi release.

#### T31. Exploratory Testing là gì?

**Trả lời mẫu:**
> Exploratory Testing là cách test mà tester vừa tìm hiểu hệ thống, vừa thiết kế và thực thi test cùng lúc, không theo test case viết sẵn, dựa trên kinh nghiệm và sự tò mò. Thường được giới hạn thời gian và có mục tiêu rõ ràng. Cách test này rất hữu ích để tìm những lỗi mà test case viết sẵn bỏ sót.

**Giải thích:** Khác với Ad-hoc Testing (test ngẫu nhiên, không có mục tiêu), Exploratory Testing có **mục tiêu** (charter), **giới hạn thời gian** (time-box) và **ghi chép** lại những gì đã test, đã phát hiện.

**Ví dụ:** Time-box 45 phút khám phá trang Checkout: bấm nút Back của trình duyệt giữa chừng, double-click nút "Thanh toán", đổi số lượng sản phẩm sau khi đã áp mã giảm giá, mở 2 tab cùng thanh toán.

**Điểm cần nhớ:**
- Học + thiết kế + thực thi cùng lúc; có mục tiêu, time-box và ghi chép.

#### T32. Positive Testing và Negative Testing là gì?

**Trả lời mẫu:**
> Positive Testing là kiểm tra với dữ liệu và thao tác hợp lệ để xác nhận hệ thống xử lý đúng. Negative Testing là kiểm tra với dữ liệu không hợp lệ hoặc thao tác bất thường để xác nhận hệ thống xử lý lỗi hợp lý — hiển thị thông báo rõ ràng, không bị crash và không lưu dữ liệu sai.

**Giải thích:** Người dùng thực tế thường nhập sai, vì vậy Negative Testing quan trọng không kém Positive Testing. Một bộ test case tốt luôn có cả hai.

**Ví dụ:** Trường số điện thoại yêu cầu 10 chữ số:
- Positive: `0912345678`.
- Negative: chứa chữ cái `09123abc78`, 9 số, 11 số, ký tự đặc biệt `0912-345-678`, để trống.

**Điểm cần nhớ:**
- Positive = dữ liệu hợp lệ → xử lý đúng.
- Negative = dữ liệu không hợp lệ → báo lỗi hợp lý, không crash, không lưu sai.

#### T33. Black-box Testing và White-box Testing khác nhau thế nào?

**Trả lời mẫu:**
> Black-box Testing là kiểm tra dựa trên requirement, input và output mà không cần biết code bên trong — đây là cách tester thường làm. White-box Testing là kiểm tra dựa trên cấu trúc code bên trong, thường do developer thực hiện qua unit test. Ngoài ra có Grey-box Testing là kết hợp: tester biết một phần bên trong như database, API để thiết kế test tốt hơn.

**Giải thích:** Full Stack Tester thường làm việc theo hướng **Grey-box**: test trên UI (black-box) nhưng có thêm kiểm tra API và query database để verify dữ liệu.

**Ví dụ:** Đăng ký tài khoản trên UI (black-box), sau đó query bảng `users` để kiểm tra dữ liệu đã lưu đúng (grey-box).

**Điểm cần nhớ:**
- Black-box: không cần biết code. White-box: dựa trên code. Grey-box: biết một phần bên trong.

### 2.4. Test Design Techniques

#### T34. Vì sao cần sử dụng các kỹ thuật thiết kế Test Case?

**Trả lời mẫu:**
> Vì không thể test tất cả các trường hợp, nên cần kỹ thuật thiết kế test case để chọn ra một bộ test case vừa đủ: số lượng ít nhưng bao phủ được nhiều trường hợp và có khả năng tìm ra lỗi cao. Các kỹ thuật cơ bản em thường dùng là Equivalence Partitioning, Boundary Value Analysis, Decision Table và State Transition.

**Giải thích:** Kỹ thuật giúp test case có cơ sở rõ ràng (không chỉ dựa vào cảm tính), dễ giải thích với team khi được hỏi "vì sao chọn giá trị này".

**Ví dụ:** Ô tuổi chấp nhận 18–60: không thể test mọi số từ 0 đến 1000, nhưng chỉ cần khoảng 6–8 giá trị theo EP + BVA là đủ bao phủ.

**Điểm cần nhớ:**
- Mục đích: ít test case — bao phủ nhiều — tìm lỗi hiệu quả.

#### T35. Equivalence Partitioning là gì? Cho ví dụ.

**Trả lời mẫu:**
> Equivalence Partitioning là kỹ thuật chia dữ liệu đầu vào thành các nhóm (partition) mà hệ thống xử lý giống nhau, sau đó chỉ cần chọn một giá trị đại diện cho mỗi nhóm. Có nhóm hợp lệ và nhóm không hợp lệ. Ví dụ ô tuổi chấp nhận từ 18 đến 60, em chia thành 3 nhóm: dưới 18, từ 18 đến 60, và trên 60, rồi chọn mỗi nhóm một giá trị như 10, 35 và 70.

**Giải thích:** Logic: nếu một giá trị trong nhóm cho kết quả đúng thì các giá trị khác trong nhóm đó cũng sẽ cho kết quả tương tự. Ngoài các nhóm số, cần nghĩ thêm các nhóm không hợp lệ khác: chữ, ký tự đặc biệt, để trống.

**Ví dụ:** Ô tuổi 18–60 (số nguyên):

| Partition | Loại | Giá trị đại diện | Expected |
|---|---|---|---|
| < 18 | Invalid | 10 | Báo lỗi |
| 18 – 60 | Valid | 35 | Chấp nhận |
| > 60 | Invalid | 70 | Báo lỗi |
| Không phải số | Invalid | `abc` | Báo lỗi |
| Để trống | Invalid | (trống) | Báo lỗi "Required" |

**Điểm cần nhớ:**
- Chia nhóm xử lý giống nhau → mỗi nhóm 1 giá trị đại diện.
- Luôn có cả nhóm **valid** và **invalid**.

#### T36. Boundary Value Analysis là gì? Cho ví dụ.

**Trả lời mẫu:**
> Boundary Value Analysis là kỹ thuật tập trung test tại các giá trị biên và ngay sát biên, vì lỗi thường xảy ra ở đây — ví dụ dev viết nhầm dấu `>` thành `>=`. Với ô tuổi từ 18 đến 60, em sẽ test các giá trị 17, 18, 60 và 61. Nếu muốn kỹ hơn có thể thêm 19 và 59. BVA thường được dùng kết hợp với Equivalence Partitioning.

**Giải thích:**
- **2-value BVA:** giá trị biên và giá trị ngay ngoài biên → `min-1, min, max, max+1`.
- **3-value BVA:** thêm giá trị ngay trong biên → `min-1, min, min+1, max-1, max, max+1`.

**Ví dụ:** Password dài 8–16 ký tự:

| Giá trị | Độ dài | Expected |
|---|---|---|
| min-1 | 7 ký tự | Báo lỗi |
| min | 8 ký tự | Chấp nhận |
| max | 16 ký tự | Chấp nhận |
| max+1 | 17 ký tự | Báo lỗi |

**Điểm cần nhớ:**
- Test **tại biên** và **sát biên**: `min-1, min, max, max+1`.
- EP chọn đại diện cho nhóm, BVA chọn giá trị ở ranh giới giữa các nhóm.

#### T37. Decision Table Testing là gì? Khi nào sử dụng?

**Trả lời mẫu:**
> Decision Table là kỹ thuật dùng khi kết quả phụ thuộc vào **sự kết hợp của nhiều điều kiện**, thường là các business rule. Em liệt kê các điều kiện, tất cả tổ hợp có thể xảy ra và kết quả tương ứng vào một bảng, mỗi cột là một rule và trở thành một test case. Kỹ thuật này giúp không bỏ sót tổ hợp nào.

**Giải thích:** Với n điều kiện dạng Đúng/Sai, số tổ hợp tối đa là **2ⁿ**. Ví dụ 2 điều kiện → 4 rule, 3 điều kiện → 8 rule. Có thể gộp các rule cho cùng kết quả để giảm số test case.

**Ví dụ:** Chính sách giảm giá:

| Điều kiện / Kết quả | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Là thành viên VIP? | Y | Y | N | N |
| Đơn hàng ≥ 500.000đ? | Y | N | Y | N |
| **Mức giảm giá** | **15%** | **10%** | **5%** | **0%** |

→ 4 test case, mỗi rule là 1 test case.

**Điểm cần nhớ:**
- Dùng khi có **nhiều điều kiện kết hợp** → nhiều kết quả khác nhau.
- Số tổ hợp tối đa = 2ⁿ.

#### T38. State Transition Testing là gì? Cho ví dụ.

**Trả lời mẫu:**
> State Transition là kỹ thuật dùng khi hệ thống có nhiều trạng thái và chuyển từ trạng thái này sang trạng thái khác dựa trên các sự kiện; kết quả phụ thuộc vào những gì đã xảy ra trước đó. Em vẽ sơ đồ trạng thái rồi thiết kế test case cho các chuyển đổi hợp lệ và cả chuyển đổi không hợp lệ. Ví dụ tài khoản bị khóa sau 3 lần nhập sai mật khẩu.

**Giải thích:** Thành phần: **State** (trạng thái), **Event** (sự kiện), **Transition** (chuyển trạng thái), **Action** (hành động kết quả).

**Ví dụ:** Rule: nhập sai password 3 lần liên tiếp → khóa tài khoản.

```text
[Chưa sai] --sai--> [Sai 1 lần] --sai--> [Sai 2 lần] --sai--> [Locked]
     ^                  |                    |
     |------ đúng ------+------- đúng -------+   (đăng nhập thành công, reset số lần sai)
```

| TC | Hành động | Expected |
|---|---|---|
| 1 | Sai 1 lần, sau đó nhập đúng | Đăng nhập thành công |
| 2 | Sai 2 lần, sau đó nhập đúng | Đăng nhập thành công |
| 3 | Sai 3 lần liên tiếp | Tài khoản bị khóa |
| 4 | Tài khoản đã Locked, nhập đúng password | Vẫn không đăng nhập được (chuyển đổi không hợp lệ) |

*(Việc reset số lần sai sau khi đăng nhập đúng cần xác nhận lại theo requirement.)*

Ví dụ khác: trạng thái đơn hàng `Pending → Confirmed → Shipping → Delivered`; kiểm tra không thể hủy đơn khi đã `Delivered`.

**Điểm cần nhớ:**
- Dùng khi có **trạng thái** và **lịch sử thao tác** ảnh hưởng kết quả.
- Test cả chuyển đổi **hợp lệ** và **không hợp lệ**.

#### T39. Ô "Số lượng" chỉ nhận số nguyên từ 1 đến 100. Bạn thiết kế test case như thế nào?

**Trả lời mẫu:**
> Em kết hợp Equivalence Partitioning và Boundary Value Analysis. Với EP, em chia thành nhóm hợp lệ từ 1 đến 100, nhóm nhỏ hơn 1, nhóm lớn hơn 100 và nhóm không phải số nguyên. Với BVA, em test 0, 1, 100, 101. Sau đó em bổ sung các trường hợp đặc biệt như để trống, số thập phân, số âm, chữ cái, ký tự đặc biệt và khoảng trắng.

**Giải thích:** Công thức trả lời khi được hỏi *"Test ô input này thế nào?"*: **EP → BVA → trường hợp đặc biệt** (trống, khoảng trắng, ký tự đặc biệt, số âm, số thập phân, copy-paste chuỗi dài).

**Ví dụ:**

| # | Kỹ thuật | Input | Expected |
|---|---|---|---|
| 1 | EP – Valid | 50 | Chấp nhận |
| 2 | BVA | 0 | Báo lỗi |
| 3 | BVA | 1 | Chấp nhận |
| 4 | BVA | 100 | Chấp nhận |
| 5 | BVA | 101 | Báo lỗi |
| 6 | Special | -5 | Báo lỗi |
| 7 | Special | 1.5 | Báo lỗi |
| 8 | Special | `abc` | Báo lỗi / không cho nhập |
| 9 | Special | (trống) | Báo lỗi "Required" |
| 10 | Special | `  5  ` (có khoảng trắng) | Theo requirement (tự trim hoặc báo lỗi) |

**Điểm cần nhớ:**
- Công thức: **EP → BVA → Special cases**.

---

## 3. Java cơ bản & OOP

### 3.1. Java cơ bản

#### J01. JDK, JRE và JVM khác nhau như thế nào?

**Trả lời mẫu:**
> JVM (Java Virtual Machine) là máy ảo chạy bytecode Java, giúp chương trình Java chạy được trên nhiều hệ điều hành. JRE (Java Runtime Environment) gồm JVM và các thư viện cần để **chạy** chương trình Java. JDK (Java Development Kit) gồm JRE cùng các công cụ để **phát triển** như trình biên dịch `javac`. Để viết và chạy code Selenium, em cần cài JDK.

**Ví dụ:**

```text
LoginTest.java --(javac, có trong JDK)--> LoginTest.class (bytecode) --(JVM)--> chạy trên Windows/macOS/Linux
```

**Điểm cần nhớ:**
- **JDK ⊃ JRE ⊃ JVM**. Viết code automation cần **JDK**.

#### J02. Java có những kiểu dữ liệu nào? Kiểu nguyên thủy và kiểu tham chiếu khác nhau thế nào?

**Trả lời mẫu:**
> Java có 8 kiểu nguyên thủy: byte, short, int, long, float, double, char, boolean — biến lưu trực tiếp giá trị. Kiểu tham chiếu gồm String, mảng, class, interface — biến lưu tham chiếu tới object. Mỗi kiểu nguyên thủy có lớp bao (wrapper) tương ứng như Integer, Double, Boolean, dùng khi làm việc với Collection, ví dụ `List<Integer>`.

**Ví dụ:**

```java
int quantity = 2;                       // kiểu nguyên thủy
double price = 19.99;
boolean isActive = true;
char grade = 'A';
String name = "tester01";               // kiểu tham chiếu
List<Integer> ids = new ArrayList<>();  // Collection dùng wrapper Integer, không dùng int
ids.add(quantity);                      // tự chuyển int → Integer (autoboxing)
```

**Điểm cần nhớ:**
- 8 kiểu nguyên thủy; **String không phải kiểu nguyên thủy**.
- Collection dùng wrapper: `List<Integer>`, không phải `List<int>`.

#### J03. Bạn dùng các câu lệnh điều kiện và vòng lặp nào trong Java?

**Trả lời mẫu:**
> Câu lệnh điều kiện gồm if/else và switch. Vòng lặp gồm for khi biết trước số lần lặp, while khi lặp đến lúc điều kiện sai, do-while chạy ít nhất một lần, và for-each để duyệt mảng hay Collection. break dùng để thoát vòng lặp, continue để bỏ qua lần lặp hiện tại. Trong automation em hay dùng switch để chọn trình duyệt và for-each để duyệt danh sách WebElement.

**Ví dụ:**

```java
String browser = "chrome";
switch (browser) {
    case "chrome":
        driver = new ChromeDriver();
        break;
    case "firefox":
        driver = new FirefoxDriver();
        break;
    default:
        throw new IllegalArgumentException("Browser không hỗ trợ: " + browser);
}

for (WebElement item : driver.findElements(By.cssSelector(".product-name"))) {
    if (item.getText().isEmpty()) {
        continue;                       // bỏ qua sản phẩm không có tên
    }
    System.out.println(item.getText());
}
```

**Điểm cần nhớ:**
- for (biết số lần) · while (theo điều kiện) · do-while (ít nhất 1 lần) · for-each (duyệt Collection).
- `break` thoát vòng lặp, `continue` bỏ qua lần hiện tại.

#### J04. Mảng (Array) và ArrayList khác nhau thế nào?

**Trả lời mẫu:**
> Mảng có kích thước cố định khi khởi tạo, chứa được kiểu nguyên thủy, lấy độ dài bằng `length`. ArrayList là Collection có kích thước tự thay đổi, chỉ chứa object, có sẵn các method như add, remove, contains, và lấy số phần tử bằng `size()`. Khi không biết trước số lượng phần tử, ví dụ danh sách kết quả tìm kiếm, em dùng ArrayList.

**Ví dụ:**

```java
String[] browsers = {"chrome", "firefox", "edge"};   // mảng: cố định 3 phần tử
System.out.println(browsers.length);                 // 3

List<String> names = new ArrayList<>();              // ArrayList: tự mở rộng
names.add("Phone X");
names.add("Laptop Pro 14");
System.out.println(names.size());                    // 2
System.out.println(names.contains("Phone X"));       // true
```

| | Array | ArrayList |
|---|---|---|
| Kích thước | Cố định | Tự thay đổi |
| Phần tử | Kiểu nguyên thủy hoặc object | Chỉ object (dùng wrapper) |
| Số phần tử | `length` | `size()` |

**Điểm cần nhớ:**
- Biết trước số lượng → Array; không biết trước → **ArrayList**.

#### J05. `==` và `equals()` khác nhau thế nào khi so sánh String? String có đặc điểm gì?

**Trả lời mẫu:**
> `==` so sánh hai biến có trỏ tới cùng một object hay không, còn `equals()` so sánh nội dung chuỗi. Khi so sánh text trên giao diện với kết quả mong đợi, em luôn dùng `equals()` hoặc assertion của TestNG. String trong Java là bất biến: các method như `trim()`, `replace()` không sửa chuỗi cũ mà trả về chuỗi mới; khi cần nối chuỗi nhiều lần trong vòng lặp thì dùng StringBuilder.

**Ví dụ:**

```java
String expected = "Dashboard";
String actual = new String("Dashboard");      // giả lập text lấy từ giao diện
System.out.println(actual == expected);       // false: khác object
System.out.println(actual.equals(expected));  // true: cùng nội dung

String text = "  Welcome, Tester01  ";
text.trim();                                  // text KHÔNG đổi (String bất biến)
String cleaned = text.trim();                 // "Welcome, Tester01"
System.out.println(cleaned.toLowerCase().contains("tester01"));      // true
System.out.println(cleaned.equalsIgnoreCase("welcome, tester01"));   // true
System.out.println(cleaned.split(", ")[1]);                          // "Tester01"
```

**Điểm cần nhớ:**
- So sánh nội dung: **`equals()`**; `==` so sánh tham chiếu.
- String **bất biến** → luôn gán lại kết quả: `s = s.trim();`.

#### J06. Từ khóa `static` và `final` dùng để làm gì?

**Trả lời mẫu:**
> `static` nghĩa là thuộc về class chứ không thuộc từng object, nên gọi trực tiếp qua tên class mà không cần tạo object — ví dụ hàm tiện ích hay hằng số dùng chung. `final` nghĩa là không thay đổi được: biến final không gán lại được, method final không override được, class final không kế thừa được. Trong automation em dùng `static final` cho hằng số như timeout, URL mặc định.

**Ví dụ:**

```java
public class Constants {
    public static final int TIMEOUT = 10;
    public static final String BASE_URL = "https://qa.example.com";
}

public class DataUtils {
    public static String randomEmail() {       // gọi không cần tạo object
        return "auto_" + System.currentTimeMillis() + "@test.com";
    }
}

driver.get(Constants.BASE_URL + "/register");
String email = DataUtils.randomEmail();
```

**Điểm cần nhớ:**
- `static`: thuộc **class**, gọi qua tên class. `final`: **không thay đổi** được.

#### J07. Checked exception và Unchecked exception khác nhau thế nào? `throw` và `throws` khác nhau thế nào?

**Trả lời mẫu:**
> Checked exception được kiểm tra lúc biên dịch, bắt buộc phải xử lý bằng try-catch hoặc khai báo throws, ví dụ IOException khi đọc file. Unchecked exception là các lỗi kế thừa RuntimeException, chỉ xảy ra lúc chạy và không bắt buộc xử lý, ví dụ NullPointerException, hay các exception của Selenium như NoSuchElementException. `throw` dùng để ném ra một exception cụ thể; `throws` đặt ở khai báo method để báo method này có thể ném exception.

**Ví dụ:**

```java
// throws: method đọc file cấu hình có thể ném IOException (checked)
public static Properties loadConfig(String path) throws IOException {
    Properties prop = new Properties();
    try (FileInputStream input = new FileInputStream(path)) {
        prop.load(input);
    }
    return prop;
}

// throw: chủ động ném exception khi dữ liệu không hợp lệ
if (browser == null) {
    throw new IllegalArgumentException("Chưa cấu hình browser");
}
```

| | Checked | Unchecked |
|---|---|---|
| Phát hiện | Lúc biên dịch | Lúc chạy |
| Bắt buộc xử lý | Có | Không |
| Ví dụ | IOException, FileNotFoundException | NullPointerException, ArrayIndexOutOfBoundsException, NoSuchElementException |

**Điểm cần nhớ:**
- Exception của Selenium là **unchecked**.
- `throw` = ném exception; `throws` = khai báo method có thể ném.

#### J08. Bài tập code cơ bản: đảo ngược chuỗi, đếm ký tự và tìm số lớn nhất.

**Trả lời mẫu:**
> Với bài đảo chuỗi, em duyệt chuỗi từ cuối về đầu và nối từng ký tự, hoặc dùng `new StringBuilder(s).reverse()`. Với bài đếm số lần xuất hiện của mỗi ký tự, em dùng HashMap với key là ký tự và value là số lần. Với bài tìm số lớn nhất, em gán max bằng phần tử đầu tiên rồi duyệt mảng, gặp số lớn hơn thì cập nhật max.

**Ví dụ:**

```java
// 1. Đảo ngược chuỗi
String input = "tester";
String reversed = "";
for (int i = input.length() - 1; i >= 0; i--) {
    reversed += input.charAt(i);
}
System.out.println(reversed);                              // "retset"
System.out.println(new StringBuilder(input).reverse());   // cách ngắn gọn

// 2. Đếm số lần xuất hiện của mỗi ký tự
Map<Character, Integer> counts = new HashMap<>();
for (char c : input.toCharArray()) {
    counts.put(c, counts.getOrDefault(c, 0) + 1);
}
System.out.println(counts);   // t=2, e=2, s=1, r=1 (HashMap không đảm bảo thứ tự)

// 3. Tìm số lớn nhất trong mảng
int[] numbers = {5, 12, 3, 9};
int max = numbers[0];
for (int n : numbers) {
    if (n > max) {
        max = n;
    }
}
System.out.println(max);                                   // 12
```

**Điểm cần nhớ:**
- Nói được **ý tưởng** trước khi viết code; nhớ `StringBuilder.reverse()`, `HashMap.getOrDefault()`.

### 3.2. OOP

#### OOP01. OOP có 4 tính chất nào? Cho ví dụ trong automation framework.

**Trả lời mẫu:**
> 4 tính chất của OOP là: Encapsulation — đóng gói, ẩn dữ liệu bằng private và chỉ cho truy cập qua method public; Inheritance — kế thừa, class con dùng lại code của class cha; Polymorphism — đa hình, cùng một kiểu hoặc một hành động nhưng có nhiều cách thực hiện; Abstraction — trừu tượng, chỉ đưa ra những gì cần dùng và ẩn chi tiết bên trong. Trong framework Selenium: locator private trong Page Object là Encapsulation, LoginTest kế thừa BaseTest là Inheritance, `WebDriver driver = new ChromeDriver()` là Polymorphism, còn interface WebDriver hay abstract class BasePage là Abstraction.

**Giải thích:**

| Tính chất | Ý nghĩa | Ví dụ trong framework |
|---|---|---|
| Encapsulation | Ẩn dữ liệu, truy cập qua method | Locator `private` trong `LoginPage`, test gọi `login()` |
| Inheritance | Class con dùng lại code class cha | `LoginTest extends BaseTest`, `LoginPage extends BasePage` |
| Polymorphism | Một kiểu, nhiều hình thái | `WebDriver driver = new ChromeDriver()` / `new FirefoxDriver()` |
| Abstraction | Ẩn chi tiết, chỉ đưa ra cái cần dùng | Interface `WebDriver`, abstract class `BasePage` |

**Điểm cần nhớ:**
- Nhớ 4 tính chất **kèm một ví dụ framework** cho mỗi tính chất.

#### OOP02. Overloading và Overriding khác nhau như thế nào?

**Trả lời mẫu:**
> Overloading là trong cùng một class có nhiều method cùng tên nhưng khác danh sách tham số — đa hình lúc biên dịch. Overriding là class con viết lại method đã có ở class cha với cùng tên và cùng tham số — đa hình lúc chạy, nên đánh dấu bằng `@Override`. Ví dụ trong framework: `click(By locator)` và `click(By locator, int timeoutSeconds)` trong BasePage là overloading; LoginPage viết lại method `isLoaded()` của BasePage để kiểm tra trang riêng của mình là overriding.

**Ví dụ:**

```java
public class BasePage {
    protected WebDriver driver;

    // Overloading: cùng tên click, khác tham số
    protected void click(By locator) {
        click(locator, 10);
    }

    protected void click(By locator, int timeoutSeconds) {
        new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds))
                .until(ExpectedConditions.elementToBeClickable(locator)).click();
    }

    public boolean isLoaded() {
        return true;
    }
}

public class LoginPage extends BasePage {
    // Overriding: viết lại method của class cha
    @Override
    public boolean isLoaded() {
        return driver.getCurrentUrl().contains("/login");
    }
}
```

| | Overloading | Overriding |
|---|---|---|
| Ở đâu | Cùng một class | Class cha – class con |
| Tham số | Khác nhau | Giống hệt |
| Quyết định lúc | Biên dịch | Chạy chương trình |

**Điểm cần nhớ:**
- Overloading: **cùng tên, khác tham số**. Overriding: **class con viết lại**, cùng tham số, `@Override`.

#### OOP03. Abstract class và Interface khác nhau như thế nào? Khi nào dùng cái nào?

**Trả lời mẫu:**
> Cả hai đều không tạo object trực tiếp được. Abstract class có thể chứa cả method đã cài đặt và method abstract chưa cài đặt, có biến thường và constructor; một class chỉ kế thừa được một abstract class. Interface là bản hợp đồng gồm các method mà class phải cài đặt, biến trong interface mặc định là hằng số, và một class có thể implement nhiều interface. Em dùng abstract class khi các class con có chung code, ví dụ BasePage chứa hàm click, type dùng chung; dùng interface khi chỉ cần định nghĩa khả năng, ví dụ WebDriver hay TakesScreenshot.

**Ví dụ:**

```java
public abstract class BasePage {
    protected WebDriver driver;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
    }

    protected void type(By locator, String text) {    // code dùng chung
        driver.findElement(locator).clear();
        driver.findElement(locator).sendKeys(text);
    }

    public abstract boolean isLoaded();                // mỗi trang tự cài đặt
}

// ChromeDriver implement nhiều interface: WebDriver, TakesScreenshot, JavascriptExecutor...
File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
```

| | Abstract class | Interface |
|---|---|---|
| Method | Có thể có code và method abstract | Chủ yếu là method abstract (từ Java 8 có thêm `default`, `static`) |
| Biến | Mọi loại biến | Chỉ hằng số (`public static final`) |
| Constructor | Có | Không |
| Kế thừa | `extends` một class | `implements` nhiều interface |

**Điểm cần nhớ:**
- Có **code chung** → abstract class. Chỉ cần **hợp đồng/khả năng** → interface.

#### OOP04. `this` và `super` dùng để làm gì?

**Trả lời mẫu:**
> `this` tham chiếu tới object hiện tại — hay dùng trong constructor để phân biệt thuộc tính với tham số cùng tên, ví dụ `this.driver = driver`. `super` tham chiếu tới class cha — dùng để gọi constructor của class cha, ví dụ `super(driver)` trong một Page kế thừa BasePage, hoặc gọi method của class cha đã bị override.

**Ví dụ:**

```java
public class LoginPage extends BasePage {
    private final By usernameInput = By.id("username");

    public LoginPage(WebDriver driver) {
        super(driver);                  // gọi constructor của BasePage
    }

    @Override
    public boolean isLoaded() {
        return driver.findElement(usernameInput).isDisplayed();
    }
}

// Trong BasePage
protected BasePage(WebDriver driver) {
    this.driver = driver;               // this.driver: thuộc tính; driver: tham số
}
```

**Điểm cần nhớ:**
- `this` = object hiện tại; `super` = class cha.

### 3.3. Java & OOP trong Selenium

#### J09. Class và Object là gì? Trong Selenium, bạn thấy chúng ở đâu?

**Trả lời mẫu:**
> Class là bản thiết kế, định nghĩa các thuộc tính và phương thức của một đối tượng. Object là một thực thể cụ thể được tạo ra từ class bằng từ khóa `new`. Trong Selenium, ví dụ `ChromeDriver` là một class, khi viết `new ChromeDriver()` là tạo ra một object để điều khiển trình duyệt Chrome. Trong mô hình Page Object, mỗi trang như `LoginPage` là một class, và trong test em tạo object `loginPage` để sử dụng.

**Ví dụ:**

```java
public class LoginPage {          // Class: bản thiết kế cho trang Login
    // thuộc tính (fields) và phương thức (methods)
}

LoginPage loginPage = new LoginPage(driver);   // Object: thực thể cụ thể
WebDriver driver = new ChromeDriver();         // Object của class ChromeDriver
```

**Điểm cần nhớ:**
- Class = bản thiết kế. Object = thực thể tạo bằng `new`.

#### J10. Method và Constructor là gì? Khác nhau thế nào?

**Trả lời mẫu:**
> Method là một khối code thực hiện một hành động cụ thể, có thể nhận tham số và trả về giá trị, ví dụ method `login(username, password)`. Constructor là một method đặc biệt, có cùng tên với class, không có kiểu trả về và tự động chạy khi tạo object, dùng để khởi tạo giá trị ban đầu. Trong Page Object, constructor thường nhận `driver` để page sử dụng.

**Ví dụ:**

```java
public class LoginPage {
    private WebDriver driver;

    // Constructor: cùng tên class, không có kiểu trả về
    public LoginPage(WebDriver driver) {
        this.driver = driver;   // this.driver: thuộc tính của class; driver: tham số truyền vào
    }

    // Method không trả về giá trị (void)
    public void login(String username, String password) {
        driver.findElement(By.id("username")).sendKeys(username);
        driver.findElement(By.id("password")).sendKeys(password);
        driver.findElement(By.id("login-btn")).click();
    }

    // Method trả về giá trị String
    public String getErrorMessage() {
        return driver.findElement(By.id("error-message")).getText();
    }
}
```

**Điểm cần nhớ:**
- Method = hành động. Constructor = khởi tạo object, **cùng tên class, không có kiểu trả về**.

#### J11. Inheritance là gì? Được dùng trong Selenium như thế nào?

**Trả lời mẫu:**
> Inheritance là cơ chế cho phép class con kế thừa thuộc tính và phương thức của class cha bằng từ khóa `extends`, giúp tái sử dụng code. Trong Selenium, em thường tạo class `BaseTest` chứa phần mở và đóng trình duyệt, sau đó các class test như `LoginTest` kế thừa `BaseTest` để không phải viết lại phần đó. Tương tự, `BasePage` chứa các hàm dùng chung và các page kế thừa lại.

**Ví dụ:**

```java
public class BaseTest {
    protected WebDriver driver;   // protected: class con truy cập được

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }

    @AfterMethod
    public void tearDown() {
        driver.quit();
    }
}

public class LoginTest extends BaseTest {   // Kế thừa setUp() và tearDown()
    @Test
    public void loginSuccess() {
        driver.get("https://qa.example.com/login");   // dùng driver từ BaseTest
        // ...
    }
}
```

**Điểm cần nhớ:**
- `extends` = kế thừa → **tái sử dụng code** (BaseTest, BasePage).

#### J12. Encapsulation là gì? Áp dụng trong Page Object Model như thế nào?

**Trả lời mẫu:**
> Encapsulation là việc ẩn dữ liệu bên trong class bằng `private` và chỉ cho bên ngoài truy cập thông qua các method `public`. Trong Page Object Model, các locator được khai báo `private` trong class Page, còn class Test chỉ gọi các method public như `login()`. Nhờ vậy khi locator thay đổi, em chỉ sửa ở một chỗ trong Page mà không ảnh hưởng tới các test.

**Ví dụ:**

```java
public class LoginPage {
    private By usernameInput = By.id("username");   // ẩn bên trong
    private By loginButton   = By.id("login-btn");

    public void enterUsername(String username) {    // public: bên ngoài gọi được
        driver.findElement(usernameInput).sendKeys(username);
    }
}
```

| Access modifier | Phạm vi truy cập |
|---|---|
| `private` | Chỉ trong class đó |
| (default — không ghi) | Trong cùng package |
| `protected` | Cùng package + class con |
| `public` | Mọi nơi |

**Điểm cần nhớ:**
- Encapsulation = `private` dữ liệu + `public` method.
- POM: locator `private`, action `public`.

#### J13. Interface là gì? Vì sao viết `WebDriver driver = new ChromeDriver();`?

**Trả lời mẫu:**
> Interface giống như một bản hợp đồng, định nghĩa những method mà class triển khai phải có. Trong Selenium, `WebDriver` là một interface, còn `ChromeDriver`, `FirefoxDriver`, `EdgeDriver` là các class triển khai nó. Khi viết `WebDriver driver = new ChromeDriver();`, biến driver có kiểu là interface, nên nếu muốn đổi sang Firefox, em chỉ cần đổi phần `new FirefoxDriver()`, còn toàn bộ code phía sau vẫn giữ nguyên.

**Giải thích:** Đây là ví dụ của **Polymorphism** (đa hình): cùng một kiểu `WebDriver` nhưng có thể là nhiều trình duyệt khác nhau. `WebElement` cũng là một interface.

**Ví dụ:**

```java
WebDriver driver = new ChromeDriver();     // Chạy trên Chrome
// WebDriver driver = new FirefoxDriver(); // Đổi sang Firefox: chỉ sửa 1 dòng

driver.get("https://qa.example.com");      // Các lệnh dưới đây giữ nguyên
driver.findElement(By.id("username")).sendKeys("tester01");
```

**Điểm cần nhớ:**
- `WebDriver` là **interface**; `ChromeDriver` là **class** triển khai.
- Khai báo theo interface → **dễ đổi trình duyệt**.

#### J14. Exception là gì? Bạn xử lý Exception trong Selenium như thế nào? Kể một vài Exception thường gặp.

**Trả lời mẫu:**
> Exception là lỗi xảy ra trong lúc chương trình đang chạy. Java dùng khối `try-catch` để bắt và xử lý exception, `finally` để chạy đoạn code luôn cần thực hiện. Trong Selenium, các exception thường gặp là NoSuchElementException khi không tìm thấy element, TimeoutException khi chờ quá thời gian, StaleElementReferenceException khi element không còn gắn với trang, và ElementClickInterceptedException khi element bị che không click được. Em chỉ dùng try-catch khi thực sự cần xử lý, không dùng để che lỗi làm test pass sai.

**Ví dụ:**

```java
import org.openqa.selenium.NoSuchElementException;   // dùng exception của Selenium

public boolean isErrorDisplayed() {
    try {
        return driver.findElement(By.id("error-message")).isDisplayed();
    } catch (NoSuchElementException e) {
        return false;   // không tìm thấy element → coi như không hiển thị
    }
}
```

| Exception | Nguyên nhân thường gặp |
|---|---|
| `NoSuchElementException` | Locator sai, element chưa xuất hiện, element nằm trong iframe |
| `TimeoutException` | Explicit Wait hết thời gian mà điều kiện chưa đạt |
| `StaleElementReferenceException` | Trang/element đã được tải lại sau khi tìm |
| `ElementNotInteractableException` | Element có trong DOM nhưng bị ẩn, không tương tác được |
| `ElementClickInterceptedException` | Element bị phần tử khác (popup, loading) che |
| `NoSuchFrameException` / `NoSuchWindowException` | Chuyển sang frame/window không tồn tại |

**Điểm cần nhớ:**
- `try-catch-finally`. Biết tên và nguyên nhân 4–5 exception phổ biến.
- Import đúng `org.openqa.selenium.NoSuchElementException` (không phải `java.util`).

#### J15. Bạn dùng Collections nào khi làm việc với Selenium?

**Trả lời mẫu:**
> Em dùng List, Set và Map. `List` là danh sách có thứ tự, cho phép trùng, ví dụ `findElements` trả về `List<WebElement>`. `Set` là tập hợp không trùng lặp, ví dụ `getWindowHandles()` trả về `Set<String>` chứa id các cửa sổ. `Map` lưu dữ liệu dạng key–value, có thể dùng để lưu test data hoặc cấu hình.

**Ví dụ:**

```java
// List: kiểm tra mọi kết quả tìm kiếm đều chứa từ khóa "phone"
List<WebElement> results = driver.findElements(By.cssSelector(".product-name"));
for (WebElement item : results) {
    Assert.assertTrue(item.getText().toLowerCase().contains("phone"));
}

// Set: danh sách các cửa sổ/tab đang mở
Set<String> handles = driver.getWindowHandles();

// Map: lưu test data
Map<String, String> account = new HashMap<>();
account.put("username", "tester01");
account.put("password", "Abc@1234");
loginPage.login(account.get("username"), account.get("password"));
```

| Collection | Đặc điểm | Dùng trong Selenium |
|---|---|---|
| `List` (`ArrayList`) | Có thứ tự, cho phép trùng | `findElements()`, `Select.getOptions()` |
| `Set` (`HashSet`) | Không trùng lặp | `getWindowHandles()` |
| `Map` (`HashMap`) | Key – Value | Test data, config |

**Điểm cần nhớ:**
- `findElements` → **List**; `getWindowHandles` → **Set**; test data → **Map**.

#### J16. Java được sử dụng như thế nào trong Selenium Automation?

**Trả lời mẫu:**
> Selenium cung cấp thư viện cho Java, nên tester viết code Java để gọi các lệnh điều khiển trình duyệt như mở trang, tìm element, click, nhập liệu. Project thường dùng Maven để quản lý thư viện thông qua file pom.xml, dùng TestNG hoặc JUnit để tổ chức test và assertion. Các khái niệm OOP như class, kế thừa, đóng gói được áp dụng để xây dựng Page Object Model, giúp code dễ bảo trì và tái sử dụng.

**Giải thích:** Kiến thức Java cần cho Selenium ở mức cơ bản:

| Nhóm | Nội dung |
|---|---|
| Cú pháp cơ bản | Biến, kiểu dữ liệu, `if/else`, vòng lặp `for`, `for-each` |
| String | `equals()`, `contains()`, `trim()`, `toLowerCase()`, `isEmpty()` |
| OOP | Class, Object, Method, Constructor, Inheritance, Encapsulation, Interface |
| Exception | `try-catch-finally` |
| Collections | `List`, `Set`, `Map` |
| Công cụ | Maven (`pom.xml`), TestNG/JUnit |

**Ví dụ (lỗi thường gặp):** So sánh chuỗi phải dùng `equals()`:

```java
String actual = driver.getTitle();
if (actual.equals("Dashboard")) { ... }   // ĐÚNG: so sánh nội dung
if (actual == "Dashboard") { ... }        // SAI: so sánh địa chỉ object
```

**Điểm cần nhớ:**
- Java + thư viện Selenium + Maven + TestNG/JUnit + OOP (POM).

---

## 4. Unit Test — TestNG

### 4.1. Annotation, testng.xml & Assertion

#### TNG01. TestNG là gì? Vì sao dùng TestNG trong automation?

**Trả lời mẫu:**
> TestNG là testing framework cho Java, dùng để tổ chức và chạy test: đánh dấu method test bằng annotation, chạy code chuẩn bị và dọn dẹp trước sau mỗi test, kiểm tra kết quả bằng assertion và tạo report. TestNG có sẵn nhiều tính năng hữu ích cho automation: data-driven với DataProvider, nhóm test bằng groups, truyền tham số từ file testng.xml, chạy song song, chạy lại test lỗi, và cấu hình bộ test bằng file XML.

**Điểm cần nhớ:**
- TestNG = **tổ chức test + setup/teardown + assertion + report**.
- Điểm mạnh: DataProvider, groups, parameters, parallel, retry, testng.xml.

#### TNG02. TestNG có những annotation nào? Thứ tự chạy ra sao?

**Trả lời mẫu:**
> Các annotation thường dùng là @BeforeSuite, @BeforeTest, @BeforeClass, @BeforeMethod, @Test, @AfterMethod, @AfterClass, @AfterTest và @AfterSuite. Thứ tự chạy đi từ ngoài vào trong rồi từ trong ra ngoài: Suite → Test → Class → Method. @BeforeMethod và @AfterMethod chạy trước và sau **mỗi** method @Test, nên em dùng để mở và đóng trình duyệt cho từng test; @BeforeClass và @AfterClass chạy **một lần** cho cả class. Lưu ý @BeforeTest gắn với thẻ `<test>` trong testng.xml, không phải với từng method @Test.

**Ví dụ:**

```java
public class AnnotationOrderTest {
    @BeforeSuite  public void beforeSuite()  { System.out.println("1. BeforeSuite"); }
    @BeforeTest   public void beforeTest()   { System.out.println("2. BeforeTest"); }
    @BeforeClass  public void beforeClass()  { System.out.println("3. BeforeClass"); }
    @BeforeMethod public void beforeMethod() { System.out.println("4. BeforeMethod"); }
    @Test         public void testA()        { System.out.println("5. Test A"); }
    @Test         public void testB()        { System.out.println("5. Test B"); }
    @AfterMethod  public void afterMethod()  { System.out.println("6. AfterMethod"); }
    @AfterClass   public void afterClass()   { System.out.println("7. AfterClass"); }
    @AfterTest    public void afterTest()    { System.out.println("8. AfterTest"); }
    @AfterSuite   public void afterSuite()   { System.out.println("9. AfterSuite"); }
}
```

```text
1. BeforeSuite → 2. BeforeTest → 3. BeforeClass
4. BeforeMethod → 5. Test A → 6. AfterMethod
4. BeforeMethod → 5. Test B → 6. AfterMethod
7. AfterClass → 8. AfterTest → 9. AfterSuite
```

| Annotation | Chạy | Thường dùng để |
|---|---|---|
| @BeforeSuite / @AfterSuite | 1 lần cho cả suite | Khởi tạo report, cấu hình chung |
| @BeforeTest / @AfterTest | 1 lần cho mỗi thẻ `<test>` trong testng.xml | Cấu hình theo nhóm test |
| @BeforeClass / @AfterClass | 1 lần cho mỗi class | Chuẩn bị dữ liệu dùng chung cho class |
| @BeforeMethod / @AfterMethod | Trước / sau mỗi @Test | Mở / đóng trình duyệt |

**Điểm cần nhớ:**
- Thứ tự: **Suite → Test → Class → Method → @Test → Method → Class → Test → Suite**.

#### TNG03. Hard Assert và Soft Assert khác nhau thế nào?

**Trả lời mẫu:**
> Hard Assert là class `Assert`: khi một assertion fail thì test dừng ngay, các dòng phía sau không chạy. Soft Assert là class `SoftAssert`: assertion fail vẫn được ghi nhận nhưng test chạy tiếp, và cuối cùng phải gọi `assertAll()` để tổng hợp — nếu quên `assertAll()` thì test vẫn pass dù có lỗi. Em dùng Hard Assert cho điều kiện bắt buộc như đăng nhập thành công, và Soft Assert khi kiểm tra nhiều thông tin trên cùng một màn hình, ví dụ các trường trong trang Profile.

**Ví dụ:**

```java
// Hard Assert: fail là dừng
Assert.assertEquals(driver.getTitle(), "Dashboard");

// Soft Assert: kiểm tra nhiều trường, báo tất cả lỗi một lần
SoftAssert soft = new SoftAssert();
soft.assertEquals(profilePage.getFullName(), "Nguyen Van An");
soft.assertEquals(profilePage.getEmail(), "an@gmail.com");
soft.assertEquals(profilePage.getPhone(), "0901111111");
soft.assertAll();     // bắt buộc gọi ở cuối
```

**Điểm cần nhớ:**
- Hard: fail → **dừng**. Soft: fail → **chạy tiếp**, tổng hợp bằng **`assertAll()`**.
- Assertion hay dùng: `assertEquals`, `assertTrue`, `assertFalse`, `assertNotNull` — thứ tự tham số `(actual, expected)`.

#### TNG04. File testng.xml dùng để làm gì?

**Trả lời mẫu:**
> testng.xml dùng để cấu hình việc chạy test: suite gồm những test, class, method nào; chọn group để chạy; truyền tham số như browser, URL; và cấu hình chạy song song. Nhờ vậy em có thể chạy các bộ test khác nhau như smoke hay regression mà không cần sửa code. Khi dùng Maven, khai báo file testng.xml trong plugin Surefire để chạy bằng lệnh `mvn test`.

**Ví dụ:**

```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="Regression Suite" parallel="classes" thread-count="2">
  <parameter name="browser" value="chrome"/>
  <test name="Login and Register">
    <groups>
      <run>
        <include name="smoke"/>
      </run>
    </groups>
    <classes>
      <class name="tests.LoginTest"/>
      <class name="tests.RegisterTest">
        <methods>
          <exclude name="registerWithInvalidPhone"/>
        </methods>
      </class>
    </classes>
  </test>
</suite>
```

**Điểm cần nhớ:**
- Cấu trúc: **suite → test → classes → class → methods**.
- Đổi bộ test cần chạy bằng cách sửa XML, **không sửa code**.

### 4.2. Data-driven & Parameterized Test

#### TNG05. Data-driven testing với `@DataProvider` hoạt động thế nào?

**Trả lời mẫu:**
> DataProvider là method trả về mảng hai chiều `Object[][]`: mỗi hàng là một bộ dữ liệu, mỗi cột là một tham số. Test method khai báo `dataProvider = "tên"` và nhận dữ liệu qua tham số; TestNG chạy test một lần cho mỗi hàng. Nếu DataProvider đặt ở class khác thì thêm `dataProviderClass`, và method DataProvider thường khai báo static. Dữ liệu có thể đọc từ file CSV, Excel hoặc JSON thay vì viết cứng trong code.

**Ví dụ:**

```java
public class LoginData {
    @DataProvider(name = "invalidLogin")
    public static Object[][] invalidLogin() {
        return new Object[][] {
            {"tester01", "WrongPass", "Invalid username or password"},
            {"",         "Abc@1234",  "Username is required"},
            {"tester01", "",          "Password is required"}
        };
    }
}

public class LoginTest extends BaseTest {
    @Test(dataProvider = "invalidLogin", dataProviderClass = LoginData.class)
    public void loginWithInvalidData(String username, String password, String expectedError) {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(username, password);
        Assert.assertEquals(loginPage.getErrorMessage(), expectedError);
    }
}
```

→ Test chạy 3 lần, report hiển thị kết quả cho từng bộ dữ liệu.

**Điểm cần nhớ:**
- `Object[][]`: **hàng = một lần chạy, cột = tham số**.
- Khác class → `dataProviderClass`.

#### TNG06. Parameterized test với `@Parameters` khác gì `@DataProvider`?

**Trả lời mẫu:**
> `@Parameters` lấy giá trị từ thẻ `<parameter>` trong testng.xml, thường dùng cho cấu hình chạy như browser, môi trường, URL. `@Optional` cung cấp giá trị mặc định khi testng.xml không khai báo, ví dụ khi chạy trực tiếp class từ IDE. Còn `@DataProvider` cung cấp nhiều bộ dữ liệu test để chạy một test nhiều lần với dữ liệu khác nhau.

**Ví dụ:**

```xml
<parameter name="browser" value="firefox"/>
```

```java
@Parameters({"browser"})
@BeforeMethod
public void setUp(@Optional("chrome") String browser) {
    driver = browser.equals("firefox") ? new FirefoxDriver() : new ChromeDriver();
}
```

| | @Parameters | @DataProvider |
|---|---|---|
| Nguồn dữ liệu | testng.xml | Method trong code (có thể đọc file) |
| Dùng cho | Cấu hình chạy (browser, môi trường) | Nhiều bộ dữ liệu test |

**Điểm cần nhớ:**
- `@Parameters` = **cấu hình** từ XML; `@DataProvider` = **nhiều bộ dữ liệu**.

### 4.3. Groups, Exception, Timeout & Retry

#### TNG07. Groups trong TestNG là gì? Làm sao chỉ chạy nhóm test smoke?

**Trả lời mẫu:**
> Groups dùng để gắn nhãn cho test, ví dụ smoke, regression, login; một test có thể thuộc nhiều group. Trong testng.xml em dùng `include` để chỉ chạy các group cần thiết và `exclude` để loại bỏ group không muốn chạy, ví dụ chỉ chạy smoke khi có build mới. Lưu ý các method @BeforeMethod và @AfterMethod nên thêm `alwaysRun = true` để vẫn chạy khi lọc theo group.

**Ví dụ:**

```java
@Test(groups = {"smoke", "login"})
public void loginSuccess() { /* ... */ }

@Test(groups = {"regression"})
public void loginWithLockedAccount() { /* ... */ }

@BeforeMethod(alwaysRun = true)
public void setUp() { /* mở trình duyệt */ }
```

```xml
<groups>
  <run>
    <include name="smoke"/>
    <exclude name="slow"/>
  </run>
</groups>
```

**Điểm cần nhớ:**
- `@Test(groups = ...)` + **include/exclude** trong testng.xml.
- Setup/teardown dùng **`alwaysRun = true`**.

#### TNG08. Làm sao viết test kiểm tra một exception được ném ra?

**Trả lời mẫu:**
> Em dùng thuộc tính `expectedExceptions` của @Test: test pass khi method ném đúng loại exception, và fail nếu không có exception nào. Có thể kiểm tra thêm nội dung thông báo bằng `expectedExceptionsMessageRegExp`. Ngoài ra có thể dùng `Assert.assertThrows`. Trong automation, cách này hay dùng để kiểm tra các hàm tiện ích, ví dụ hàm tạo driver báo lỗi khi truyền tên trình duyệt không hỗ trợ.

**Ví dụ:**

```java
@Test(expectedExceptions = IllegalArgumentException.class,
      expectedExceptionsMessageRegExp = ".*Browser không hỗ trợ.*")
public void createDriverWithUnsupportedBrowser() {
    DriverFactory.create("opera");
}

@Test
public void divideByZero() {
    Assert.assertThrows(ArithmeticException.class, () -> {
        int result = 10 / 0;
    });
}
```

**Điểm cần nhớ:**
- `@Test(expectedExceptions = ...)` hoặc `Assert.assertThrows(...)`.

#### TNG09. Timeout và Retry trong TestNG dùng thế nào?

**Trả lời mẫu:**
> Timeout: thuộc tính `timeOut` của @Test, tính bằng mili-giây; nếu test chạy quá thời gian này thì bị đánh fail, tránh test bị treo làm kẹt cả suite. Retry: em tạo class implement interface `IRetryAnalyzer`, trong method `retry()` trả về true nếu còn lượt chạy lại, rồi gắn vào test bằng `retryAnalyzer`. Retry giúp giảm ảnh hưởng của lỗi tạm thời như mạng chậm, nhưng không được dùng để che giấu flaky test — vẫn phải tìm và sửa nguyên nhân.

**Ví dụ:**

```java
public class RetryAnalyzer implements IRetryAnalyzer {
    private int count = 0;
    private static final int MAX_RETRY = 2;

    @Override
    public boolean retry(ITestResult result) {
        if (count < MAX_RETRY) {
            count++;
            return true;       // chạy lại test
        }
        return false;
    }
}

@Test(timeOut = 30000, retryAnalyzer = RetryAnalyzer.class)
public void checkoutSuccess() {
    // fail → chạy lại tối đa 2 lần; chạy quá 30 giây → fail
}
```

**Điểm cần nhớ:**
- `timeOut` (ms) chống test bị treo. `IRetryAnalyzer` + `retryAnalyzer` chạy lại test fail.
- Retry **không thay thế** việc sửa flaky test.

### 4.4. Parallel, ITestContext & thuộc tính khác

#### TNG10. Chạy test song song trong TestNG như thế nào? Cần lưu ý gì?

**Trả lời mẫu:**
> Em cấu hình trong testng.xml bằng thuộc tính `parallel` với giá trị methods, classes, tests hoặc instances, và `thread-count` là số luồng chạy cùng lúc. Lưu ý quan trọng nhất là mỗi luồng phải có WebDriver riêng: nếu dùng chung một biến driver, các test sẽ điều khiển nhầm trình duyệt của nhau. Cách làm phổ biến là lưu driver trong `ThreadLocal<WebDriver>`. Dữ liệu test cũng phải độc lập để các test chạy cùng lúc không đụng nhau.

**Ví dụ:**

```xml
<suite name="Parallel Suite" parallel="methods" thread-count="3">
```

```java
public class DriverManager {
    private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();

    public static WebDriver getDriver() {
        return DRIVER.get();
    }

    public static void setDriver(WebDriver driver) {
        DRIVER.set(driver);
    }

    public static void quitDriver() {
        DRIVER.get().quit();
        DRIVER.remove();
    }
}
```

**Điểm cần nhớ:**
- `parallel` + `thread-count`. Mỗi luồng **một WebDriver** → **`ThreadLocal`**; dữ liệu test độc lập.

#### TNG11. ITestContext là gì? Dùng để làm gì?

**Trả lời mẫu:**
> ITestContext là object TestNG cung cấp, chứa thông tin của thẻ `<test>` đang chạy trong testng.xml: tên test, danh sách test đã pass, fail, thời gian bắt đầu và kết thúc. Em có thể nhận nó làm tham số của các method TestNG, và dùng `setAttribute` / `getAttribute` để chia sẻ dữ liệu giữa các test trong cùng thẻ `<test>`, ví dụ lưu token sau khi đăng nhập một lần để các test sau dùng lại.

**Ví dụ:**

```java
@BeforeClass
public void login(ITestContext context) {
    String token = authApi.login("tester01", "Abc@1234");   // đăng nhập một lần
    context.setAttribute("token", token);
}

@Test
public void getProfile(ITestContext context) {
    String token = (String) context.getAttribute("token");
    System.out.println("Đang chạy trong <test>: " + context.getName());
    // dùng token để gọi API hoặc mở trang đã đăng nhập
}
```

**Điểm cần nhớ:**
- Thông tin của `<test>` đang chạy + **chia sẻ dữ liệu**: `setAttribute` / `getAttribute`.

#### TNG12. Các thuộc tính `priority`, `dependsOnMethods`, `enabled`, `invocationCount` dùng để làm gì?

**Trả lời mẫu:**
> `priority` quy định thứ tự chạy, số nhỏ chạy trước; nếu không đặt, TestNG chạy theo thứ tự tên method. `dependsOnMethods` khai báo test này phụ thuộc test khác — nếu test kia fail thì test này bị skip. `enabled = false` tạm tắt một test. `invocationCount` chạy một test nhiều lần. Tuy vậy em hạn chế dùng priority và dependsOnMethods, vì chúng làm các test phụ thuộc nhau, khó chạy riêng và khó chạy song song.

**Ví dụ:**

```java
@Test(priority = 1)
public void createOrder() { /* ... */ }

@Test(priority = 2, dependsOnMethods = "createOrder")
public void cancelOrder() { /* bị skip nếu createOrder fail */ }

@Test(enabled = false)      // tạm tắt khi đang chờ fix bug
public void exportReport() { /* ... */ }

@Test(invocationCount = 3)
public void searchProduct() { /* chạy 3 lần */ }
```

**Điểm cần nhớ:**
- Test tốt nên **độc lập** → hạn chế `priority` và `dependsOnMethods`.

#### TNG13. Listener trong TestNG là gì? Report của TestNG nằm ở đâu?

**Trả lời mẫu:**
> Listener là class lắng nghe các sự kiện trong lúc chạy test như test bắt đầu, pass, fail, skip để thực hiện hành động tương ứng. Phổ biến nhất là implement `ITestListener` và override `onTestFailure` để tự chụp screenshot khi test fail, hoặc ghi log vào report. Listener khai báo bằng annotation `@Listeners` trên class test, hoặc thẻ `<listeners>` trong testng.xml. TestNG tự tạo report HTML trong thư mục `test-output`; khi chạy bằng Maven thì report nằm trong `target/surefire-reports`.

**Ví dụ:**

```java
public class ScreenshotListener implements ITestListener {
    @Override
    public void onTestFailure(ITestResult result) {
        WebDriver driver = DriverManager.getDriver();
        File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
        System.out.println("Fail: " + result.getName() + " — " + screenshot.getAbsolutePath());
    }
}

@Listeners(ScreenshotListener.class)
public class LoginTest extends BaseTest { /* ... */ }
```

**Điểm cần nhớ:**
- `ITestListener.onTestFailure` → **chụp screenshot khi fail**.
- Report: `test-output` (TestNG) hoặc `target/surefire-reports` (Maven).

---

## 5. Database SQL — PostgreSQL

### 5.0. Database mẫu dùng trong toàn bộ phần SQL

```sql
users    (id, full_name, email, phone, status, created_at, updated_at)
products (id, name, category, price, stock)
orders   (id, user_id, product_id, quantity, total_amount, status, created_at)
-- orders.user_id    → users.id     (Foreign Key)
-- orders.product_id → products.id  (Foreign Key)
```

**Bảng `users`**

| id | full_name | email | phone | status | created_at |
|---|---|---|---|---|---|
| 1 | Nguyen Van An | an@gmail.com | 0901111111 | ACTIVE | 2026-01-05 |
| 2 | Tran Thi Binh | binh@gmail.com | NULL | ACTIVE | 2026-02-10 |
| 3 | Le Van Cuong | cuong@yahoo.com | 0903333333 | INACTIVE | 2026-03-15 |
| 4 | Pham Thi Dung | dung@gmail.com | NULL | ACTIVE | 2026-04-20 |

**Bảng `products`**

| id | name | category | price | stock |
|---|---|---|---|---|
| 1 | Laptop Pro 14 | Laptop | 20000000 | 10 |
| 2 | Phone X | Phone | 15000000 | 5 |
| 3 | Headphone Z | Accessory | 2000000 | 0 |
| 4 | Mouse M1 | Accessory | 500000 | 50 |
| 5 | Tablet T10 | Tablet | 8000000 | 7 |

**Bảng `orders`**

| id | user_id | product_id | quantity | total_amount | status | created_at |
|---|---|---|---|---|---|---|
| 101 | 1 | 1 | 1 | 20000000 | COMPLETED | 2026-05-01 |
| 102 | 1 | 4 | 2 | 1000000 | PENDING | 2026-05-03 |
| 103 | 2 | 2 | 1 | 15000000 | CANCELLED | 2026-05-04 |
| 104 | 2 | 3 | 1 | 2000000 | COMPLETED | 2026-05-10 |

*Lưu ý: user 3 và user 4 chưa có đơn hàng; product 5 (Tablet T10) chưa được đặt — dùng để minh họa LEFT/RIGHT JOIN.*

### 5.1. SQL Fundamentals

#### SQL01. SQL là gì? Tester sử dụng SQL để làm gì?

**Trả lời mẫu:**
> SQL (Structured Query Language) là ngôn ngữ dùng để truy vấn và thao tác dữ liệu trong cơ sở dữ liệu quan hệ như PostgreSQL, MySQL, SQL Server. Tester chủ yếu dùng câu lệnh SELECT để kiểm tra dữ liệu: verify dữ liệu sau khi thao tác trên UI hoặc gọi API, tìm test data, phát hiện dữ liệu sai, thiếu hoặc trùng lặp. Trên môi trường test, khi được phép, tester có thể dùng INSERT hoặc UPDATE để chuẩn bị test data.

**Giải thích:**

| Nhóm lệnh | Câu lệnh | Tester dùng |
|---|---|---|
| DQL – truy vấn | `SELECT` | Thường xuyên nhất |
| DML – thao tác dữ liệu | `INSERT`, `UPDATE`, `DELETE` | Thỉnh thoảng, khi chuẩn bị test data (được phép) |
| DDL – định nghĩa cấu trúc | `CREATE`, `ALTER`, `DROP` | Hầu như không |

**Ví dụ:** Sau khi đăng ký tài khoản trên UI, em query để kiểm tra dữ liệu đã được lưu:

```sql
SELECT * FROM users WHERE email = 'an@gmail.com';
```

**Điểm cần nhớ:**
- Tester dùng SQL chủ yếu để **verify dữ liệu**, câu lệnh dùng nhiều nhất là `SELECT`.

#### SQL02. Database, Table, Row và Column là gì?

**Trả lời mẫu:**
> Database là nơi lưu trữ dữ liệu có tổ chức của một hệ thống. Trong database có nhiều Table, mỗi table lưu dữ liệu của một đối tượng như users, orders. Column là các thuộc tính của đối tượng, ví dụ email, phone. Row là một bản ghi cụ thể, ví dụ thông tin của một user.

**Giải thích:** Có thể hình dung database như một file Excel: mỗi sheet là một table, mỗi cột là một column, mỗi dòng là một row (record).

**Ví dụ:** Trong bảng `users`, dòng `id = 1` là một **row** chứa thông tin của Nguyen Van An; `email` là một **column**.

**Điểm cần nhớ:**
- Database → nhiều Table → mỗi Table có Column (thuộc tính) và Row (bản ghi).

#### SQL03. Primary Key là gì?

**Trả lời mẫu:**
> Primary Key là cột (hoặc tập hợp cột) dùng để xác định duy nhất mỗi bản ghi trong bảng. Giá trị Primary Key không được trùng lặp và không được NULL. Mỗi bảng chỉ có một Primary Key, ví dụ cột `id` trong bảng `users`.

**Giải thích:** Primary Key thường là số tự tăng (auto increment). Khi test, có thể kiểm tra hai bản ghi tạo mới không bị trùng id.

**Ví dụ:**

```sql
SELECT * FROM users WHERE id = 2;  -- Luôn trả về tối đa 1 dòng vì id là Primary Key
```

**Điểm cần nhớ:**
- Primary Key: **Unique + Not Null**, mỗi bảng **một** Primary Key.

#### SQL04. Foreign Key là gì? Khác Primary Key thế nào?

**Trả lời mẫu:**
> Foreign Key là cột trong một bảng tham chiếu tới Primary Key của bảng khác, dùng để tạo liên kết giữa hai bảng và đảm bảo tính toàn vẹn dữ liệu. Ví dụ `orders.user_id` tham chiếu tới `users.id`, nên không thể tạo đơn hàng cho một user không tồn tại.

**Giải thích:**

| Tiêu chí | Primary Key | Foreign Key |
|---|---|---|
| Mục đích | Xác định duy nhất bản ghi | Liên kết tới bảng khác |
| Trùng lặp | Không được trùng | Được trùng (1 user có nhiều order) |
| NULL | Không được NULL | Có thể NULL (tùy thiết kế) |
| Số lượng | 1 trên mỗi bảng | Có thể nhiều |

**Ví dụ:** Trong bảng `orders`, `user_id = 1` xuất hiện 2 lần (đơn 101 và 102) → hợp lệ vì đây là Foreign Key, thể hiện quan hệ một user có nhiều đơn hàng.

**Điểm cần nhớ:**
- Foreign Key tham chiếu Primary Key của bảng khác → đảm bảo **toàn vẹn tham chiếu** (Referential Integrity).
- Foreign Key chính là căn cứ để viết điều kiện JOIN.

#### SQL05. Bạn biết những kiểu dữ liệu phổ biến nào trong SQL?

**Trả lời mẫu:**
> Các kiểu dữ liệu phổ biến gồm: INT, BIGINT cho số nguyên; DECIMAL cho số thập phân chính xác như tiền tệ; VARCHAR cho chuỗi có độ dài thay đổi; TEXT cho chuỗi dài; DATE, TIMESTAMP cho ngày giờ; và BOOLEAN cho giá trị đúng/sai. Khi test, em dựa vào kiểu dữ liệu và độ dài cột để thiết kế test case, ví dụ cột VARCHAR(50) thì em test nhập 50 và 51 ký tự.

**Giải thích:**

| Kiểu | Dùng cho | Ví dụ |
|---|---|---|
| `INT`, `BIGINT` | Số nguyên | id, quantity, stock |
| `DECIMAL(10,2)` | Số thập phân chính xác | price, total_amount |
| `VARCHAR(n)` | Chuỗi tối đa n ký tự | full_name, email |
| `TEXT` | Chuỗi dài | description |
| `DATE` | Ngày | birthday |
| `TIMESTAMP` (MySQL: `DATETIME`) | Ngày + giờ | created_at, updated_at |
| `BOOLEAN` / `BIT` | Đúng/Sai | is_deleted, is_active |

**Ví dụ:** Cột `full_name VARCHAR(50)` → test case: nhập đúng 50 ký tự (lưu thành công), nhập 51 ký tự (UI/API phải báo lỗi, không được lỗi 500 hoặc tự cắt chuỗi khi chưa có quy định).

**Điểm cần nhớ:**
- Kiểu dữ liệu và độ dài cột là nguồn để thiết kế test case biên (BVA).

### 5.2. Query cơ bản

#### SQL06. Câu lệnh SELECT dùng để làm gì?

**Trả lời mẫu:**
> SELECT dùng để lấy dữ liệu từ một hoặc nhiều bảng. Có thể lấy tất cả các cột bằng `SELECT *` hoặc chỉ những cột cần thiết. Khi kiểm tra dữ liệu, em thường chỉ chọn những cột cần verify để kết quả dễ đọc hơn.

**Ví dụ:**

```sql
-- Lấy tất cả cột
SELECT * FROM users;

-- Chỉ lấy các cột cần thiết
SELECT id, full_name, email FROM users;

-- Đặt tên khác (alias) cho cột kết quả
SELECT full_name AS customer_name, email FROM users;
```

**Giải thích:** `AS` dùng để đặt alias (tên tạm) cho cột hoặc bảng, giúp kết quả dễ đọc và câu query ngắn gọn khi JOIN.

**Điểm cần nhớ:**
- `SELECT cột FROM bảng`. Hạn chế `SELECT *` với bảng lớn.

#### SQL07. WHERE dùng để làm gì? Có những toán tử so sánh nào?

**Trả lời mẫu:**
> WHERE dùng để lọc các bản ghi thỏa mãn điều kiện. Các toán tử so sánh thường dùng là bằng, khác, lớn hơn, nhỏ hơn, lớn hơn hoặc bằng, nhỏ hơn hoặc bằng. Giá trị chuỗi và ngày phải đặt trong dấu nháy đơn.

**Ví dụ:**

```sql
-- Lấy các user đang ACTIVE → kết quả: user 1, 2, 4
SELECT id, full_name FROM users WHERE status = 'ACTIVE';

-- Lấy sản phẩm có giá từ 10 triệu trở lên → Laptop Pro 14, Phone X
SELECT name, price FROM products WHERE price >= 10000000;

-- Lấy đơn hàng không ở trạng thái CANCELLED
SELECT * FROM orders WHERE status <> 'CANCELLED';
```

**Giải thích:**

| Toán tử | Ý nghĩa |
|---|---|
| `=` | Bằng |
| `<>` hoặc `!=` | Khác |
| `>`, `<`, `>=`, `<=` | So sánh lớn/nhỏ |

**Điểm cần nhớ:**
- Chuỗi/ngày đặt trong nháy đơn: `'ACTIVE'`, `'2026-05-01'`.

#### SQL08. AND và OR khác nhau thế nào? Cần lưu ý gì khi dùng chung?

**Trả lời mẫu:**
> AND trả về bản ghi khi **tất cả** điều kiện đều đúng, OR trả về bản ghi khi **ít nhất một** điều kiện đúng. Khi dùng chung, AND được ưu tiên xử lý trước OR, vì vậy em luôn dùng dấu ngoặc đơn để nhóm điều kiện cho rõ ràng và tránh kết quả sai.

**Ví dụ:**

```sql
-- AND: đơn COMPLETED và tổng tiền trên 5 triệu → đơn 101
SELECT * FROM orders WHERE status = 'COMPLETED' AND total_amount > 5000000;

-- OR: đơn PENDING hoặc CANCELLED → đơn 102, 103
SELECT * FROM orders WHERE status = 'PENDING' OR status = 'CANCELLED';

-- ĐÚNG: đơn của user 1 có trạng thái PENDING hoặc COMPLETED → đơn 101, 102
SELECT * FROM orders
WHERE user_id = 1 AND (status = 'PENDING' OR status = 'COMPLETED');

-- SAI (thiếu ngoặc): SQL hiểu là (user_id = 1 AND PENDING) OR COMPLETED
-- → trả về cả đơn 104 của user 2
SELECT * FROM orders
WHERE user_id = 1 AND status = 'PENDING' OR status = 'COMPLETED';
```

**Điểm cần nhớ:**
- AND ưu tiên trước OR → **luôn dùng ngoặc** khi kết hợp.

#### SQL09. ORDER BY dùng để làm gì?

**Trả lời mẫu:**
> ORDER BY dùng để sắp xếp kết quả theo một hoặc nhiều cột, tăng dần với ASC (mặc định) hoặc giảm dần với DESC. Khi test chức năng sắp xếp trên UI, em dùng ORDER BY để lấy thứ tự đúng từ database và so sánh với UI.

**Ví dụ:**

```sql
-- Sắp xếp sản phẩm theo giá giảm dần
-- → Laptop Pro 14, Phone X, Tablet T10, Headphone Z, Mouse M1
SELECT name, price FROM products ORDER BY price DESC;

-- Sắp xếp theo nhiều cột: user_id tăng dần, trong cùng user thì đơn mới nhất lên trước
SELECT * FROM orders ORDER BY user_id ASC, created_at DESC;
```

**Điểm cần nhớ:**
- Mặc định là `ASC`. Dùng để verify chức năng Sort trên UI.

#### SQL10. DISTINCT dùng để làm gì?

**Trả lời mẫu:**
> DISTINCT dùng để loại bỏ các giá trị trùng lặp trong kết quả, chỉ giữ lại các giá trị khác nhau. Ví dụ lấy danh sách các category khác nhau của sản phẩm hoặc đếm số user khác nhau đã từng đặt hàng.

**Ví dụ:**

```sql
-- Các category khác nhau → Laptop, Phone, Accessory, Tablet
SELECT DISTINCT category FROM products;

-- Số user khác nhau đã đặt hàng → 2
SELECT COUNT(DISTINCT user_id) AS total_buyers FROM orders;
```

**Giải thích:** Có thể dùng để verify dropdown "Category" trên UI có đủ và không bị trùng giá trị.

**Điểm cần nhớ:**
- `DISTINCT` = loại bỏ trùng lặp trong kết quả.

#### SQL11. LIMIT dùng để làm gì?

**Trả lời mẫu:**
> LIMIT dùng để giới hạn số dòng trả về. Em thường kết hợp với ORDER BY để lấy N bản ghi mới nhất, ví dụ lấy đơn hàng vừa tạo để kiểm tra. Kết hợp với OFFSET còn dùng để kiểm tra chức năng phân trang. Lưu ý: SQL Server không dùng LIMIT mà dùng TOP.

**Ví dụ:**

```sql
-- 2 đơn hàng mới nhất → đơn 104, 103
SELECT * FROM orders ORDER BY created_at DESC LIMIT 2;

-- SQL Server
SELECT TOP 2 * FROM orders ORDER BY created_at DESC;

-- Phân trang: mỗi trang 10 bản ghi, lấy trang 3 (bỏ qua 20 bản ghi đầu)
SELECT * FROM orders ORDER BY id LIMIT 10 OFFSET 20;
```

**Điểm cần nhớ:**
- MySQL/PostgreSQL: `LIMIT`. SQL Server: `TOP`.
- Thường đi kèm `ORDER BY` để kết quả có ý nghĩa.

#### SQL12. LIKE dùng để làm gì? Các ký tự đại diện là gì?

**Trả lời mẫu:**
> LIKE dùng để tìm kiếm chuỗi theo mẫu. Có hai ký tự đại diện: dấu `%` đại diện cho không hoặc nhiều ký tự bất kỳ, dấu `_` đại diện cho đúng một ký tự. Em thường dùng LIKE để verify chức năng tìm kiếm trên UI.

**Ví dụ:**

```sql
-- Email kết thúc bằng @gmail.com → user 1, 2, 4
SELECT * FROM users WHERE email LIKE '%@gmail.com';

-- Tên bắt đầu bằng "Nguyen"
SELECT * FROM users WHERE full_name LIKE 'Nguyen%';

-- Tên sản phẩm có chứa "phone", không phân biệt hoa/thường → Phone X, Headphone Z
SELECT * FROM products WHERE name ILIKE '%phone%';   -- PostgreSQL: LIKE phân biệt hoa/thường

-- Email có đúng 2 ký tự trước dấu @ → an@gmail.com
SELECT * FROM users WHERE email LIKE '__@%';
```

**Giải thích:** Trong PostgreSQL, `LIKE` **phân biệt** chữ hoa/thường — muốn không phân biệt thì dùng `ILIKE`. Với MySQL, việc phân biệt phụ thuộc cấu hình (collation), mặc định thường không phân biệt.

**Điểm cần nhớ:**
- `%` = 0 hoặc nhiều ký tự; `_` = đúng 1 ký tự.

#### SQL13. IN dùng để làm gì?

**Trả lời mẫu:**
> IN dùng để kiểm tra giá trị có nằm trong một danh sách hay không, thay cho việc viết nhiều điều kiện OR. NOT IN thì ngược lại — lấy các giá trị không nằm trong danh sách.

**Ví dụ:**

```sql
-- Tương đương: status = 'PENDING' OR status = 'CANCELLED' → đơn 102, 103
SELECT * FROM orders WHERE status IN ('PENDING', 'CANCELLED');

-- Lấy thông tin nhiều user theo id
SELECT * FROM users WHERE id IN (1, 3, 4);

-- Tìm đơn có trạng thái không hợp lệ (ngoài danh sách cho phép)
SELECT * FROM orders WHERE status NOT IN ('PENDING', 'COMPLETED', 'CANCELLED');
```

**Điểm cần nhớ:**
- `IN (...)` gọn hơn nhiều `OR`. `NOT IN` hữu ích để tìm giá trị không hợp lệ.

#### SQL14. BETWEEN dùng để làm gì? Có bao gồm giá trị biên không?

**Trả lời mẫu:**
> BETWEEN dùng để lọc giá trị nằm trong một khoảng, và **bao gồm cả hai giá trị biên**. Ví dụ `price BETWEEN 1000000 AND 15000000` sẽ lấy cả sản phẩm có giá đúng 15 triệu. Khi dùng với kiểu ngày giờ, cần cẩn thận vì có thể bỏ sót dữ liệu trong ngày cuối.

**Ví dụ:**

```sql
-- Giá từ 1 triệu đến 15 triệu (bao gồm biên) → Phone X, Headphone Z, Tablet T10
SELECT name, price FROM products WHERE price BETWEEN 1000000 AND 15000000;

-- Cẩn thận với TIMESTAMP: '2026-05-31' được hiểu là '2026-05-31 00:00:00'
-- → đơn tạo lúc 2026-05-31 10:00 sẽ bị bỏ sót. Cách an toàn hơn:
SELECT * FROM orders
WHERE created_at >= '2026-05-01' AND created_at < '2026-06-01';
```

**Điểm cần nhớ:**
- BETWEEN **bao gồm** cả 2 biên.
- Với TIMESTAMP nên dùng `>= ngày_đầu AND < ngày_sau_ngày_cuối`.

#### SQL15. Làm sao tìm các bản ghi có giá trị NULL? Vì sao không dùng `= NULL`?

**Trả lời mẫu:**
> Để tìm giá trị NULL phải dùng `IS NULL`, và ngược lại dùng `IS NOT NULL`. Không dùng được `= NULL` vì NULL nghĩa là "không có giá trị / không xác định", mọi phép so sánh với NULL đều không trả về TRUE nên câu query sẽ không ra kết quả. NULL cũng khác chuỗi rỗng và khác số 0.

**Ví dụ:**

```sql
-- User chưa có số điện thoại → user 2, 4
SELECT id, full_name FROM users WHERE phone IS NULL;

-- User đã có số điện thoại → user 1, 3
SELECT id, full_name FROM users WHERE phone IS NOT NULL;

-- SAI: luôn trả về 0 dòng
SELECT * FROM users WHERE phone = NULL;
```

**Giải thích:** Khi test trường không bắt buộc (optional), cần kiểm tra theo thiết kế: bỏ trống thì lưu `NULL` hay chuỗi rỗng `''` — hai giá trị này khác nhau và có thể gây lỗi hiển thị hoặc tìm kiếm.

**Điểm cần nhớ:**
- Dùng `IS NULL` / `IS NOT NULL`, không dùng `= NULL`.
- `NULL` ≠ `''` ≠ `0`.

### 5.3. Aggregate Functions

#### SQL16. Các hàm tổng hợp (Aggregate Functions) gồm những hàm nào? COUNT(*) và COUNT(column) khác nhau thế nào?

**Trả lời mẫu:**
> Các hàm tổng hợp phổ biến là COUNT để đếm, SUM để tính tổng, AVG để tính trung bình, MIN và MAX để lấy giá trị nhỏ nhất và lớn nhất. COUNT(*) đếm tất cả các dòng, còn COUNT(tên cột) chỉ đếm các dòng mà cột đó không NULL. Em dùng các hàm này để verify số liệu trên dashboard hoặc báo cáo.

**Ví dụ:**

```sql
SELECT COUNT(*)      FROM users;    -- 4: đếm tất cả dòng
SELECT COUNT(phone)  FROM users;    -- 2: bỏ qua các dòng phone là NULL

-- Tổng doanh thu đơn COMPLETED → 22.000.000 (đơn 101 + 104)
SELECT SUM(total_amount) AS revenue FROM orders WHERE status = 'COMPLETED';

-- Giá trung bình → 9.100.000
SELECT AVG(price) AS avg_price FROM products;

-- Giá thấp nhất và cao nhất → 500.000 và 20.000.000
SELECT MIN(price) AS min_price, MAX(price) AS max_price FROM products;
```

**Giải thích:** Ứng dụng khi test: dashboard hiển thị "Tổng doanh thu: 22.000.000đ" → em chạy query SUM để đối chiếu.

**Điểm cần nhớ:**
- `COUNT(*)` đếm mọi dòng; `COUNT(column)` bỏ qua NULL.
- Các hàm SUM, AVG, MIN, MAX cũng bỏ qua giá trị NULL.

### 5.4. Grouping

#### SQL17. GROUP BY dùng để làm gì?

**Trả lời mẫu:**
> GROUP BY dùng để nhóm các dòng có cùng giá trị ở một hoặc nhiều cột, thường kết hợp với các hàm tổng hợp để tính toán cho từng nhóm. Ví dụ đếm số đơn hàng theo từng trạng thái hoặc tính tổng tiền theo từng user.

**Ví dụ:**

```sql
-- Số đơn hàng theo trạng thái
SELECT status, COUNT(*) AS total_orders
FROM orders
GROUP BY status;
```

| status | total_orders |
|---|---|
| COMPLETED | 2 |
| PENDING | 1 |
| CANCELLED | 1 |

```sql
-- Số đơn và tổng tiền theo từng user
SELECT user_id, COUNT(*) AS order_count, SUM(total_amount) AS total_spent
FROM orders
GROUP BY user_id;
```

| user_id | order_count | total_spent |
|---|---|---|
| 1 | 2 | 21000000 |
| 2 | 2 | 17000000 |

**Giải thích:** Quy tắc: các cột trong SELECT mà **không nằm trong hàm tổng hợp** thì phải có trong GROUP BY.

**Điểm cần nhớ:**
- GROUP BY + hàm tổng hợp = thống kê theo nhóm.

#### SQL18. HAVING dùng để làm gì?

**Trả lời mẫu:**
> HAVING dùng để lọc kết quả **sau khi đã nhóm** bằng GROUP BY, thường dùng với điều kiện chứa hàm tổng hợp. Ví dụ tìm những user có tổng chi tiêu trên 20 triệu, hoặc tìm những email bị trùng lặp trong bảng users.

**Ví dụ:**

```sql
-- User có tổng chi tiêu trên 20 triệu → user 1 (21.000.000)
SELECT user_id, SUM(total_amount) AS total_spent
FROM orders
GROUP BY user_id
HAVING SUM(total_amount) > 20000000;

-- Tìm email bị trùng lặp (rất hay dùng khi test)
SELECT email, COUNT(*) AS so_lan
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

**Điểm cần nhớ:**
- HAVING lọc **nhóm**, thường đi với hàm tổng hợp.
- Mẫu tìm trùng lặp: `GROUP BY cột HAVING COUNT(*) > 1`.

#### SQL19. WHERE và HAVING khác nhau như thế nào?

**Trả lời mẫu:**
> WHERE lọc từng dòng dữ liệu **trước khi** nhóm, và không dùng được hàm tổng hợp. HAVING lọc các nhóm **sau khi** đã GROUP BY, và thường dùng với hàm tổng hợp như COUNT, SUM. Trong một câu query có thể dùng cả hai: WHERE lọc dữ liệu đầu vào, HAVING lọc kết quả sau khi nhóm.

**Giải thích:**

| Tiêu chí | WHERE | HAVING |
|---|---|---|
| Lọc gì | Từng dòng | Từng nhóm |
| Thời điểm | Trước GROUP BY | Sau GROUP BY |
| Dùng hàm tổng hợp | Không | Có |

**Thứ tự thực thi logic của câu SELECT:**

```text
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
```

**Ví dụ:**

```sql
-- Trong các đơn COMPLETED, tìm user có tổng tiền trên 5 triệu → user 1 (20.000.000)
SELECT user_id, COUNT(*) AS completed_orders, SUM(total_amount) AS completed_amount
FROM orders
WHERE status = 'COMPLETED'          -- lọc dòng trước
GROUP BY user_id
HAVING SUM(total_amount) > 5000000; -- lọc nhóm sau
```

**Điểm cần nhớ:**
- WHERE = trước nhóm, lọc dòng. HAVING = sau nhóm, lọc nhóm.

### 5.5. JOIN

#### SQL20. Vì sao cần JOIN? Làm sao xác định điều kiện JOIN?

**Trả lời mẫu:**
> Dữ liệu trong database thường được tách ra nhiều bảng để tránh lặp lại, ví dụ thông tin user nằm ở bảng users, đơn hàng nằm ở bảng orders. Khi cần thông tin từ nhiều bảng cùng lúc, như tên khách hàng của từng đơn hàng, em dùng JOIN. Điều kiện JOIN thường là Foreign Key bằng Primary Key, ví dụ `orders.user_id = users.id`. Để xác định, em xem cấu trúc bảng, sơ đồ quan hệ (ERD) hoặc hỏi developer.

**Giải thích:** Cách xác định điều kiện JOIN:
1. Xem **Foreign Key** trong cấu trúc bảng.
2. Xem **ERD** hoặc tài liệu thiết kế database.
3. Dựa vào **quy ước đặt tên**: `user_id` thường tham chiếu `users.id`.
4. **Hỏi developer** nếu chưa chắc.

Nếu sai hoặc thiếu điều kiện JOIN, kết quả sẽ bị **nhân bản dòng** hoặc sai lệch dữ liệu.

**Ví dụ:**

```sql
SELECT u.full_name, o.id AS order_id
FROM orders o
JOIN users u ON o.user_id = u.id;   -- FK = PK
```

`o` và `u` là alias của bảng, giúp câu query ngắn và rõ cột thuộc bảng nào.

**Điểm cần nhớ:**
- JOIN = kết hợp dữ liệu nhiều bảng. Điều kiện thường là **FK = PK**.

#### SQL21. INNER JOIN là gì?

**Trả lời mẫu:**
> INNER JOIN chỉ trả về những dòng **có dữ liệu khớp ở cả hai bảng** theo điều kiện JOIN. Ví dụ JOIN users với orders thì chỉ những user đã có đơn hàng mới xuất hiện trong kết quả.

**Ví dụ:**

```sql
SELECT u.full_name, o.id AS order_id, o.total_amount, o.status
FROM users u
INNER JOIN orders o ON u.id = o.user_id;
```

| full_name | order_id | total_amount | status |
|---|---|---|---|
| Nguyen Van An | 101 | 20000000 | COMPLETED |
| Nguyen Van An | 102 | 1000000 | PENDING |
| Tran Thi Binh | 103 | 15000000 | CANCELLED |
| Tran Thi Binh | 104 | 2000000 | COMPLETED |

→ Cuong và Dung **không xuất hiện** vì chưa có đơn hàng. `JOIN` viết không có từ khóa mặc định là `INNER JOIN`.

**Điểm cần nhớ:**
- INNER JOIN = chỉ lấy phần **khớp ở cả hai bảng**.

#### SQL22. LEFT JOIN là gì? Khi nào dùng?

**Trả lời mẫu:**
> LEFT JOIN trả về **tất cả** các dòng của bảng bên trái, cùng với dữ liệu khớp từ bảng bên phải; nếu không khớp thì các cột của bảng bên phải là NULL. Em thường dùng LEFT JOIN để tìm dữ liệu "không có liên kết", ví dụ những user chưa có đơn hàng nào.

**Ví dụ:**

```sql
SELECT u.full_name, o.id AS order_id
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
```

| full_name | order_id |
|---|---|
| Nguyen Van An | 101 |
| Nguyen Van An | 102 |
| Tran Thi Binh | 103 |
| Tran Thi Binh | 104 |
| Le Van Cuong | NULL |
| Pham Thi Dung | NULL |

```sql
-- Tìm user chưa có đơn hàng nào → Cuong, Dung
SELECT u.id, u.full_name
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.id IS NULL;
```

**Điểm cần nhớ:**
- LEFT JOIN = **tất cả bảng trái** + phần khớp bên phải (không khớp → NULL).
- Mẫu tìm "không có liên kết": `LEFT JOIN ... WHERE bảng_phải.id IS NULL`.

#### SQL23. RIGHT JOIN là gì?

**Trả lời mẫu:**
> RIGHT JOIN ngược với LEFT JOIN: trả về **tất cả** các dòng của bảng bên phải và dữ liệu khớp từ bảng bên trái; không khớp thì cột bên trái là NULL. Thực tế RIGHT JOIN có thể viết lại thành LEFT JOIN bằng cách đổi vị trí hai bảng, nên LEFT JOIN được dùng phổ biến hơn.

**Ví dụ:**

```sql
-- Tất cả sản phẩm, kể cả sản phẩm chưa có ai đặt
SELECT p.name, o.id AS order_id
FROM orders o
RIGHT JOIN products p ON o.product_id = p.id;
```

| name | order_id |
|---|---|
| Laptop Pro 14 | 101 |
| Phone X | 103 |
| Headphone Z | 104 |
| Mouse M1 | 102 |
| Tablet T10 | NULL |

```sql
-- Viết lại bằng LEFT JOIN, cho cùng kết quả
SELECT p.name, o.id AS order_id
FROM products p
LEFT JOIN orders o ON o.product_id = p.id;
```

**Điểm cần nhớ:**
- RIGHT JOIN = **tất cả bảng phải** + phần khớp bên trái.
- `A RIGHT JOIN B` ≡ `B LEFT JOIN A`.

#### SQL24. Phân biệt INNER JOIN, LEFT JOIN và RIGHT JOIN.

**Trả lời mẫu:**
> INNER JOIN chỉ lấy dữ liệu khớp ở cả hai bảng. LEFT JOIN lấy toàn bộ bảng trái và phần khớp của bảng phải. RIGHT JOIN lấy toàn bộ bảng phải và phần khớp của bảng trái. Phần không khớp trong LEFT và RIGHT JOIN sẽ hiển thị NULL.

**Giải thích:**

```text
   Bảng A (trái)        Bảng B (phải)
   ┌───────────┬───────┬───────────┐
   │  Chỉ A    │ A ∩ B │  Chỉ B    │
   └───────────┴───────┴───────────┘
INNER JOIN :             [ A ∩ B ]
LEFT JOIN  : [  Chỉ A  +  A ∩ B ]
RIGHT JOIN :             [ A ∩ B  +  Chỉ B ]
```

| Loại | Kết quả | Ví dụ với users (trái) – orders (phải) | Số dòng |
|---|---|---|---|
| INNER JOIN | Chỉ phần khớp | User có đơn hàng | 4 |
| LEFT JOIN | Toàn bộ trái + khớp | Tất cả user, user chưa có đơn → NULL | 6 |
| RIGHT JOIN | Toàn bộ phải + khớp | Tất cả đơn hàng (mọi đơn đều có user) | 4 |

**Điểm cần nhớ:**
- Hỏi bản thân: *"Có cần giữ lại những dòng không khớp không? Giữ ở bảng nào?"* → chọn loại JOIN.

#### SQL25. Làm thế nào để JOIN ba bảng? Cho ví dụ.

**Trả lời mẫu:**
> Em JOIN lần lượt từng bảng, mỗi lần JOIN có một điều kiện ON riêng dựa trên quan hệ khóa. Ví dụ để xem chi tiết đơn hàng gồm tên khách hàng và tên sản phẩm, em lấy bảng orders làm gốc, JOIN với users qua `user_id` và JOIN với products qua `product_id`.

**Ví dụ:**

```sql
-- Kiểm tra màn hình "Chi tiết đơn hàng 101"
SELECT o.id          AS order_id,
       u.full_name   AS customer,
       u.email,
       p.name        AS product_name,
       o.quantity,
       o.total_amount,
       o.status
FROM orders o
INNER JOIN users u    ON o.user_id = u.id
INNER JOIN products p ON o.product_id = p.id
WHERE o.id = 101;
```

| order_id | customer | email | product_name | quantity | total_amount | status |
|---|---|---|---|---|---|---|
| 101 | Nguyen Van An | an@gmail.com | Laptop Pro 14 | 1 | 20000000 | COMPLETED |

**Giải thích:** Em dùng kết quả này để đối chiếu với màn hình chi tiết đơn hàng trên UI hoặc response của API `GET /orders/101`.

**Điểm cần nhớ:**
- JOIN nhiều bảng = JOIN từng bảng một, **mỗi JOIN một điều kiện ON**.

### 5.6. Subquery cơ bản

#### SQL26. Subquery là gì? Khi nào dùng? Cho ví dụ.

**Trả lời mẫu:**
> Subquery là một câu query nằm bên trong một câu query khác, thường đặt trong WHERE. Câu query bên trong chạy trước và kết quả của nó được dùng làm điều kiện cho câu query bên ngoài. Em dùng subquery khi cần lọc theo một giá trị phải tính toán trước, ví dụ tìm sản phẩm có giá cao hơn giá trung bình, hoặc tìm user đã từng đặt hàng.

**Ví dụ:**

```sql
-- 1. Sản phẩm có giá cao hơn giá trung bình (9.100.000) → Laptop Pro 14, Phone X
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);

-- 2. User đã từng đặt hàng → An, Binh
SELECT id, full_name
FROM users
WHERE id IN (SELECT user_id FROM orders);

-- 3. User chưa từng đặt hàng → Cuong, Dung
SELECT id, full_name
FROM users
WHERE id NOT IN (SELECT user_id FROM orders);
```

**Giải thích:**
- Ví dụ 1: query bên trong trả về **một giá trị** (giá trung bình) → so sánh bằng `>`.
- Ví dụ 2, 3: query bên trong trả về **một danh sách** → dùng `IN` / `NOT IN`.
- Nhiều trường hợp có thể viết bằng JOIN hoặc subquery; subquery thường dễ đọc hơn khi điều kiện lọc phụ thuộc vào một kết quả tính trước.
- Lưu ý nhỏ: nếu danh sách trong `NOT IN` có giá trị NULL thì kết quả sẽ rỗng; khi đó nên dùng LEFT JOIN ... IS NULL.

**Điểm cần nhớ:**
- Subquery = query lồng trong query, chạy bên trong trước.
- Trả về 1 giá trị → dùng `=, >, <`; trả về danh sách → dùng `IN`.

### 5.7. Data Validation — Tester dùng SQL để kiểm tra dữ liệu

#### SQL27. Sau khi thực hiện một thao tác trên UI, bạn dùng SQL để kiểm tra dữ liệu như thế nào?

**Trả lời mẫu:**
> Đầu tiên em xác định thao tác đó tác động tới những bảng và cột nào, dựa trên tài liệu hoặc hỏi developer. Nếu là thao tác cập nhật, em ghi lại dữ liệu trước khi thao tác. Sau khi thực hiện trên UI, em query với điều kiện chính xác như id hoặc email, rồi so sánh từng cột với dữ liệu đã nhập và business rule như giá trị mặc định, trạng thái, thời gian tạo. Cuối cùng em kiểm tra các bảng liên quan nếu có.

**Giải thích:**

```text
1. Xác định bảng/cột liên quan
2. Ghi nhận dữ liệu TRƯỚC thao tác (nếu là update/delete)
3. Thực hiện thao tác trên UI
4. Query với điều kiện chính xác (id, email, mã đơn...)
5. So sánh từng field với dữ liệu nhập + business rule
6. Kiểm tra bảng liên quan (orders, products...)
```

**Ví dụ:** Người dùng cập nhật số điện thoại trên trang Profile → query bảng `users` theo `id` để kiểm tra `phone` đã thay đổi và `updated_at` được cập nhật.

**Điểm cần nhớ:**
- UI hiển thị "thành công" chưa chắc dữ liệu đã lưu đúng → luôn verify database với các chức năng quan trọng.

#### SQL28. Sau khi đăng ký tài khoản mới, bạn kiểm tra database như thế nào?

**Trả lời mẫu:**
> Em query bảng users theo email vừa đăng ký và kiểm tra: có đúng một bản ghi được tạo, các trường như họ tên, email, số điện thoại khớp với dữ liệu nhập, trạng thái mặc định đúng theo requirement, created_at đúng thời điểm tạo, và password không được lưu dạng plain text. Em cũng kiểm tra trường hợp double-click nút đăng ký không tạo ra bản ghi trùng.

**Ví dụ:**

```sql
-- 1. Kiểm tra dữ liệu đã lưu
SELECT id, full_name, email, phone, status, created_at
FROM users
WHERE email = 'test_0601@gmail.com';

-- 2. Kiểm tra không bị tạo trùng → Expected: 1
SELECT COUNT(*) FROM users WHERE email = 'test_0601@gmail.com';
```

**Checklist kiểm tra:**

| Kiểm tra | Expected |
|---|---|
| Số bản ghi | Đúng 1 |
| full_name, email, phone | Khớp dữ liệu nhập trên UI |
| status | Giá trị mặc định theo requirement (ví dụ `INACTIVE` trước khi xác thực email) |
| created_at | Đúng thời điểm tạo |
| password | Đã được mã hóa (hash), không lưu plain text |

**Điểm cần nhớ:**
- Tạo mới: kiểm tra **tồn tại, đúng dữ liệu, đúng mặc định, không trùng**.

#### SQL29. Làm sao kiểm tra một chức năng cập nhật dữ liệu bằng SQL?

**Trả lời mẫu:**
> Em query dữ liệu **trước** khi cập nhật để ghi nhận giá trị cũ, sau đó thực hiện cập nhật trên UI hoặc API, rồi query lại. Em kiểm tra: các trường được sửa đã có giá trị mới, các trường không sửa vẫn giữ nguyên, updated_at được cập nhật, và chỉ đúng bản ghi đó bị thay đổi, không ảnh hưởng bản ghi khác.

**Ví dụ:**

```sql
-- Trước khi cập nhật
SELECT id, full_name, email, phone, updated_at FROM users WHERE id = 2;
-- → phone = NULL

-- (Cập nhật phone = 0902222222 trên UI)

-- Sau khi cập nhật
SELECT id, full_name, email, phone, updated_at FROM users WHERE id = 2;
-- Expected: phone = 0902222222, full_name và email không đổi, updated_at thay đổi
```

**Điểm cần nhớ:**
- So sánh **trước – sau**: trường sửa đã đổi, trường khác **giữ nguyên**, `updated_at` thay đổi.

#### SQL30. Làm sao kiểm tra chức năng xóa dữ liệu bằng SQL?

**Trả lời mẫu:**
> Trước tiên em cần biết hệ thống dùng **hard delete** — xóa hẳn bản ghi khỏi bảng, hay **soft delete** — chỉ đánh dấu bằng một cột như `is_deleted` hoặc `status = 'DELETED'`. Với hard delete, em query lại theo id và kỳ vọng không còn bản ghi. Với soft delete, em kiểm tra bản ghi vẫn còn nhưng cột đánh dấu đã thay đổi. Em cũng kiểm tra dữ liệu liên quan được xử lý đúng theo requirement và UI không còn hiển thị bản ghi đó.

**Ví dụ:**

```sql
-- Hard delete → Expected: 0
SELECT COUNT(*) FROM orders WHERE id = 102;

-- Soft delete (giả sử bảng có cột is_deleted) → Expected: is_deleted = true
SELECT id, is_deleted FROM orders WHERE id = 102;

-- Dữ liệu liên quan: xóa user 1 thì các đơn hàng của user 1 được xử lý thế nào?
-- (bị chặn xóa, xóa theo, hay giữ lại — kiểm tra theo requirement)
SELECT * FROM orders WHERE user_id = 1;
```

**Điểm cần nhớ:**
- Hỏi trước: **hard delete hay soft delete**.
- Kiểm tra cả **dữ liệu liên quan** sau khi xóa.

#### SQL31. Làm sao kiểm tra dữ liệu giữa các bảng có nhất quán không?

**Trả lời mẫu:**
> Em kiểm tra hai việc chính. Thứ nhất là các bản ghi "mồ côi" — ví dụ đơn hàng có user_id không tồn tại trong bảng users — bằng LEFT JOIN và điều kiện IS NULL. Thứ hai là dữ liệu liên quan có được cập nhật đồng bộ không — ví dụ sau khi đặt hàng thành công thì tồn kho trong bảng products phải giảm đúng số lượng.

**Ví dụ:**

```sql
-- 1. Đơn hàng "mồ côi": user_id không tồn tại trong users → Expected: 0 dòng
SELECT o.*
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
WHERE u.id IS NULL;

-- 2. Tồn kho sau khi đặt hàng
-- Trước khi đặt: Laptop Pro 14 có stock = 10
SELECT stock FROM products WHERE id = 1;
-- (Đặt mua 1 Laptop Pro 14 trên UI)
-- Expected sau khi đặt: stock = 9
SELECT stock FROM products WHERE id = 1;
```

**Điểm cần nhớ:**
- Tìm bản ghi mồ côi: `LEFT JOIN ... WHERE bảng_cha.id IS NULL`.
- Một thao tác có thể ảnh hưởng **nhiều bảng** → kiểm tra tất cả.

#### SQL32. Tính toàn vẹn dữ liệu là gì? Tester kiểm tra bằng SQL như thế nào?

**Trả lời mẫu:**
> Tính toàn vẹn dữ liệu là việc dữ liệu luôn chính xác, đầy đủ và nhất quán. Em kiểm tra các điểm như: Primary Key không trùng, Foreign Key luôn trỏ tới bản ghi tồn tại, các trường bắt buộc không bị NULL hoặc rỗng, các trường duy nhất như email không bị trùng, và giá trị nằm trong phạm vi hợp lệ, ví dụ giá phải lớn hơn 0, tồn kho không âm, trạng thái phải nằm trong danh sách cho phép.

**Ví dụ:**

```sql
-- Trường bắt buộc bị thiếu
SELECT * FROM users WHERE email IS NULL OR email = '';

-- Giá trị không hợp lệ
SELECT * FROM products WHERE price <= 0 OR stock < 0;

-- Trạng thái không nằm trong danh sách cho phép
SELECT * FROM orders WHERE status NOT IN ('PENDING', 'COMPLETED', 'CANCELLED');

-- Email bị trùng
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
```

**Điểm cần nhớ:**
- Toàn vẹn = **chính xác + đầy đủ + nhất quán**.
- Kiểm tra: PK, FK, NOT NULL, UNIQUE, phạm vi giá trị hợp lệ.

#### SQL33. Làm sao so sánh dữ liệu API trả về với dữ liệu trong Database?

**Trả lời mẫu:**
> Em gọi API bằng Postman và ghi lại response, sau đó query database với cùng điều kiện như id. Em so sánh từng trường giữa response và database, chú ý cách đặt tên có thể khác nhau, ví dụ `fullName` trong JSON tương ứng `full_name` trong database, và định dạng ngày giờ, múi giờ, số tiền. Em cũng kiểm tra API không trả về những trường nhạy cảm như password.

**Ví dụ:**

API: `GET /api/users/2`

```json
{
  "id": 2,
  "fullName": "Tran Thi Binh",
  "email": "binh@gmail.com",
  "phone": null,
  "status": "ACTIVE"
}
```

```sql
SELECT id, full_name, email, phone, status FROM users WHERE id = 2;
```

| Field API | Cột DB | Giá trị API | Giá trị DB | Kết quả |
|---|---|---|---|---|
| id | id | 2 | 2 | Khớp |
| fullName | full_name | Tran Thi Binh | Tran Thi Binh | Khớp |
| email | email | binh@gmail.com | binh@gmail.com | Khớp |
| phone | phone | null | NULL | Khớp |
| status | status | ACTIVE | ACTIVE | Khớp |

**Điểm cần nhớ:**
- So sánh **từng field**; chú ý **mapping tên**, **định dạng**, **múi giờ**, **trường nhạy cảm**.

#### SQL34. Bạn dùng SQL để phát hiện dữ liệu sai, thiếu hoặc trùng lặp như thế nào?

**Trả lời mẫu:**
> Với dữ liệu trùng lặp, em dùng GROUP BY kết hợp HAVING COUNT lớn hơn 1. Với dữ liệu thiếu, em tìm các trường bắt buộc bị NULL, tìm bản ghi mồ côi bằng LEFT JOIN, hoặc so sánh số lượng bản ghi giữa UI và database. Với dữ liệu sai, em so sánh với business rule, ví dụ tổng tiền phải bằng số lượng nhân đơn giá, hoặc ngày tạo không được nằm trong tương lai.

**Ví dụ:**

```sql
-- TRÙNG: email bị trùng
SELECT email, COUNT(*) AS so_lan
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- THIẾU: so sánh số đơn của user 1 trên UI với DB → UI hiển thị 2 đơn thì DB phải là 2
SELECT COUNT(*) FROM orders WHERE user_id = 1;

-- SAI: tổng tiền không bằng số lượng × đơn giá
-- (giả sử chưa có giảm giá và giá sản phẩm không thay đổi)
SELECT o.id, o.quantity, p.price, o.total_amount
FROM orders o
JOIN products p ON o.product_id = p.id
WHERE o.total_amount <> o.quantity * p.price;

-- SAI: ngày tạo nằm trong tương lai
SELECT * FROM orders WHERE created_at > NOW();
```

**Điểm cần nhớ:**
- Trùng → `GROUP BY + HAVING COUNT(*) > 1`.
- Thiếu → `IS NULL`, `LEFT JOIN ... IS NULL`, so sánh `COUNT`.
- Sai → so sánh với **business rule**.

#### SQL35. Khi làm việc với database trên môi trường test, bạn cần lưu ý gì?

**Trả lời mẫu:**
> Em chủ yếu dùng SELECT để kiểm tra dữ liệu. Nếu cần UPDATE hoặc DELETE để chuẩn bị test data, em chỉ làm trên môi trường test khi được phép, và luôn chạy câu SELECT với cùng điều kiện WHERE trước để chắc chắn chỉ tác động đúng các bản ghi cần thiết. Em không bao giờ chạy UPDATE hay DELETE mà thiếu WHERE, và không thao tác trên database production.

**Ví dụ:**

```sql
-- Bước 1: SELECT trước để xem chính xác những dòng sẽ bị ảnh hưởng
SELECT * FROM users WHERE email = 'test_0601@gmail.com';

-- Bước 2: Chỉ khi kết quả đúng, mới UPDATE (môi trường test, khi được phép)
UPDATE users SET status = 'ACTIVE' WHERE email = 'test_0601@gmail.com';

-- NGUY HIỂM: thiếu WHERE → cập nhật TOÀN BỘ bảng
-- UPDATE users SET status = 'ACTIVE';
```

**Điểm cần nhớ:**
- Ưu tiên `SELECT`; `UPDATE`/`DELETE` phải có `WHERE` và chạy `SELECT` kiểm tra trước.
- Môi trường test dùng chung → thao tác sai ảnh hưởng cả team.

### 5.8. ER Model & PostgreSQL

#### SQL36. ER Model là gì? Gồm những thành phần nào?

**Trả lời mẫu:**
> ER Model (Entity–Relationship Model) là mô hình dùng để thiết kế database ở mức khái niệm, mô tả dữ liệu bằng ba thành phần: Entity — đối tượng cần lưu như User, Order, Product, thường trở thành bảng; Attribute — thuộc tính của đối tượng như email, price, trở thành cột; và Relationship — mối quan hệ giữa các đối tượng, ví dụ một User đặt nhiều Order. Sơ đồ thể hiện mô hình này gọi là ERD. Tester đọc ERD để hiểu dữ liệu được lưu ở đâu và các bảng liên kết với nhau thế nào khi viết câu query kiểm tra.

**Ví dụ:** ERD của database mẫu:

```text
users (1) ────────< (n) orders (n) >──────── (1) products
  id (PK)                id (PK)                  id (PK)
  full_name              user_id (FK)             name
  email                  product_id (FK)          price
                         quantity, total_amount
```

**Điểm cần nhớ:**
- Entity → **bảng**; Attribute → **cột**; Relationship → **khóa ngoại**.
- ERD giúp viết đúng điều kiện JOIN.

#### SQL37. Các loại quan hệ 1-1, 1-n, n-n khác nhau thế nào? Quan hệ n-n được thiết kế ra sao?

**Trả lời mẫu:**
> Quan hệ 1-1: một bản ghi bảng A ứng với đúng một bản ghi bảng B, ví dụ users và user_profiles. Quan hệ 1-n: một bản ghi bảng A ứng với nhiều bản ghi bảng B, ví dụ một user có nhiều orders — khóa ngoại đặt ở bảng phía "nhiều", tức `orders.user_id`. Quan hệ n-n: một đơn hàng có nhiều sản phẩm và một sản phẩm nằm trong nhiều đơn hàng — database không lưu trực tiếp được nên phải tách bằng một bảng trung gian, ví dụ `order_items` chứa `order_id` và `product_id`.

**Ví dụ:**

```sql
-- Bảng trung gian cho quan hệ n-n giữa orders và products
CREATE TABLE order_items (
    order_id   INTEGER REFERENCES orders(id),
    product_id INTEGER REFERENCES products(id),
    quantity   INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id)
);
```

*(Database mẫu trong tài liệu đơn giản hóa: mỗi đơn chỉ có một sản phẩm, nên `orders` có sẵn cột `product_id`.)*

**Điểm cần nhớ:**
- 1-n: khóa ngoại đặt ở bảng phía **"nhiều"**.
- n-n: cần **bảng trung gian**, khóa chính gồm hai khóa ngoại.

#### SQL38. PostgreSQL là gì? Cài đặt và kết nối PostgreSQL như thế nào?

**Trả lời mẫu:**
> PostgreSQL là hệ quản trị cơ sở dữ liệu quan hệ mã nguồn mở, miễn phí và rất phổ biến, hỗ trợ tốt chuẩn SQL. PostgreSQL chạy như một database server; các client như pgAdmin, psql hay ứng dụng kết nối tới server qua host, port, tên database, username và password. Trên Windows, em cài bằng bộ cài từ trang postgresql.org; trong lúc cài, đặt mật khẩu cho tài khoản quản trị `postgres` và giữ cổng mặc định 5432. Để làm việc, em dùng pgAdmin — công cụ giao diện đi kèm bộ cài, hoặc psql — công cụ dòng lệnh.

**Ví dụ:**

```text
psql -h localhost -p 5432 -U postgres -d shop_test    # kết nối bằng dòng lệnh

\l          liệt kê các database
\c shop_test  chuyển sang database shop_test
\dt         liệt kê các bảng
\d users    xem cấu trúc bảng users
\q          thoát
```

**Điểm cần nhớ:**
- Cổng mặc định **5432**, tài khoản quản trị **postgres**.
- Công cụ: **pgAdmin** (giao diện), **psql** (dòng lệnh).

#### SQL39. PostgreSQL có những kiểu dữ liệu phổ biến nào?

**Trả lời mẫu:**
> Kiểu số gồm INTEGER, BIGINT, NUMERIC cho số thập phân chính xác như tiền, và cột id tự tăng dùng SERIAL hoặc GENERATED AS IDENTITY. Kiểu chuỗi gồm VARCHAR(n) có giới hạn độ dài và TEXT không giới hạn. BOOLEAN lưu true/false. DATE lưu ngày, TIMESTAMP lưu ngày giờ, TIMESTAMPTZ lưu ngày giờ kèm múi giờ. Ngoài ra có UUID và JSONB để lưu dữ liệu JSON. Khi test, em dựa vào kiểu và độ dài cột để thiết kế test case biên.

**Ví dụ:**

| Kiểu | Dùng cho | Ví dụ cột |
|---|---|---|
| `INTEGER`, `BIGINT` | Số nguyên | quantity, stock |
| `SERIAL`, `GENERATED ALWAYS AS IDENTITY` | Id tự tăng | id |
| `NUMERIC(12,2)` | Tiền, số thập phân chính xác | price, total_amount |
| `VARCHAR(n)` / `TEXT` | Chuỗi có giới hạn / chuỗi dài | email / description |
| `BOOLEAN` | Đúng/Sai | is_deleted |
| `DATE` / `TIMESTAMP` / `TIMESTAMPTZ` | Ngày / ngày giờ / ngày giờ có múi giờ | birthday / created_at |
| `UUID` | Mã định danh duy nhất | external_id |
| `JSONB` | Dữ liệu JSON | settings |

**Điểm cần nhớ:**
- Tiền dùng **NUMERIC**, không dùng REAL/DOUBLE PRECISION (sai số làm tròn).
- Ngày giờ cần múi giờ → **TIMESTAMPTZ**.

### 5.9. DDL, DML & Operators

#### SQL40. Các nhóm lệnh SQL DDL, DML, DQL, DCL, TCL là gì?

**Trả lời mẫu:**
> DDL (Data Definition Language) định nghĩa cấu trúc: CREATE, ALTER, DROP, TRUNCATE. DML (Data Manipulation Language) thao tác dữ liệu: INSERT, UPDATE, DELETE. DQL (Data Query Language) truy vấn: SELECT — một số tài liệu xếp SELECT vào DML. DCL (Data Control Language) phân quyền: GRANT, REVOKE. TCL (Transaction Control Language) quản lý giao dịch: BEGIN, COMMIT, ROLLBACK. Tester dùng nhiều nhất là SELECT, đôi khi dùng DML để chuẩn bị test data, và cần hiểu DDL để đọc cấu trúc bảng.

**Ví dụ:**

| Nhóm | Lệnh | Tác động |
|---|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE | Cấu trúc bảng |
| DML | INSERT, UPDATE, DELETE | Dữ liệu trong bảng |
| DQL | SELECT | Truy vấn dữ liệu |
| DCL | GRANT, REVOKE | Quyền truy cập |
| TCL | BEGIN, COMMIT, ROLLBACK | Giao dịch |

**Điểm cần nhớ:**
- DDL = **Definition** (cấu trúc); DML = **Manipulation** (dữ liệu).

#### SQL41. Viết câu lệnh tạo bảng với các ràng buộc (constraints).

**Trả lời mẫu:**
> Em dùng CREATE TABLE, khai báo từng cột với kiểu dữ liệu và ràng buộc: PRIMARY KEY cho khóa chính, NOT NULL cho trường bắt buộc, UNIQUE cho giá trị không trùng như email, CHECK cho điều kiện hợp lệ như giá lớn hơn hoặc bằng 0, DEFAULT cho giá trị mặc định, và REFERENCES để tạo khóa ngoại. Các ràng buộc giúp database tự chặn dữ liệu sai; khi test, em kiểm tra thêm việc hệ thống báo lỗi thân thiện khi vi phạm ràng buộc, không trả lỗi 500.

**Ví dụ:**

```sql
CREATE TABLE users (
    id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name   VARCHAR(50)  NOT NULL,
    email       VARCHAR(100) NOT NULL UNIQUE,
    phone       VARCHAR(15),
    status      VARCHAR(10)  NOT NULL DEFAULT 'ACTIVE'
                CHECK (status IN ('ACTIVE', 'INACTIVE')),
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
    id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id       INTEGER NOT NULL REFERENCES users(id),
    total_amount  NUMERIC(12, 2) NOT NULL CHECK (total_amount >= 0),
    status        VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at    TIMESTAMP NOT NULL DEFAULT NOW()
);
```

| Ràng buộc | Ý nghĩa |
|---|---|
| `PRIMARY KEY` | Khóa chính: duy nhất, không NULL |
| `REFERENCES` | Khóa ngoại: phải trỏ tới bản ghi tồn tại |
| `NOT NULL` | Bắt buộc có giá trị |
| `UNIQUE` | Không được trùng |
| `CHECK` | Giá trị phải thỏa điều kiện |
| `DEFAULT` | Giá trị mặc định khi không truyền |

**Điểm cần nhớ:**
- 6 ràng buộc: **PRIMARY KEY, REFERENCES, NOT NULL, UNIQUE, CHECK, DEFAULT**.

#### SQL42. ALTER, DROP, TRUNCATE và DELETE khác nhau thế nào?

**Trả lời mẫu:**
> ALTER TABLE thay đổi cấu trúc bảng như thêm, sửa, xóa cột. DROP TABLE xóa hoàn toàn bảng, cả cấu trúc lẫn dữ liệu. TRUNCATE xóa toàn bộ dữ liệu nhưng giữ cấu trúc bảng, chạy nhanh và không có WHERE. DELETE xóa dữ liệu theo điều kiện WHERE, từng dòng một. Trên môi trường test em hầu như chỉ dùng DELETE có WHERE cho dữ liệu của mình, và không dùng DROP hay TRUNCATE trên database dùng chung.

**Ví dụ:**

```sql
ALTER TABLE users ADD COLUMN birthday DATE;              -- thêm cột
ALTER TABLE users ALTER COLUMN phone TYPE VARCHAR(20);   -- đổi kiểu dữ liệu
ALTER TABLE users DROP COLUMN birthday;                  -- xóa cột

DELETE FROM orders WHERE user_id = 5;     -- xóa các dòng thỏa điều kiện
TRUNCATE TABLE order_logs;                -- xóa hết dữ liệu, giữ cấu trúc bảng
DROP TABLE order_logs;                    -- xóa luôn bảng
```

| Lệnh | Nhóm | Xóa gì | Có WHERE |
|---|---|---|---|
| DELETE | DML | Các dòng thỏa điều kiện | Có |
| TRUNCATE | DDL | Toàn bộ dữ liệu, giữ cấu trúc | Không |
| DROP | DDL | Cả bảng (cấu trúc + dữ liệu) | Không |

**Điểm cần nhớ:**
- DELETE = xóa **dòng**; TRUNCATE = xóa **hết dữ liệu**; DROP = xóa **bảng**.

#### SQL43. Viết câu lệnh INSERT, UPDATE, DELETE để chuẩn bị dữ liệu test.

**Trả lời mẫu:**
> INSERT dùng để thêm dữ liệu, có thể thêm nhiều dòng trong một câu. UPDATE sửa dữ liệu và DELETE xóa dữ liệu — cả hai luôn phải có WHERE, và em chạy SELECT với cùng điều kiện trước để chắc chắn đúng những dòng cần tác động. PostgreSQL có mệnh đề RETURNING trả về dữ liệu vừa thêm, sửa hay xóa, rất tiện để lấy id vừa tạo.

**Ví dụ:**

```sql
-- Thêm nhiều dòng và lấy lại id vừa tạo
INSERT INTO users (full_name, email, phone)
VALUES ('Auto Tester 1', 'auto1@test.com', '0909000001'),
       ('Auto Tester 2', 'auto2@test.com', NULL)
RETURNING id, email;

-- Sửa dữ liệu: SELECT kiểm tra trước, rồi mới UPDATE
SELECT id, status FROM users WHERE email = 'auto1@test.com';
UPDATE users SET status = 'INACTIVE' WHERE email = 'auto1@test.com';

-- Xóa dữ liệu test sau khi dùng xong
DELETE FROM users WHERE email LIKE 'auto%@test.com';
```

**Điểm cần nhớ:**
- UPDATE/DELETE **luôn có WHERE**, chạy SELECT kiểm tra trước.
- `RETURNING` (PostgreSQL) lấy lại dữ liệu vừa thao tác.

#### SQL44. SQL có những nhóm toán tử nào? PostgreSQL có điểm gì cần lưu ý?

**Trả lời mẫu:**
> Có bốn nhóm chính: toán tử số học (+, -, *, /, %), toán tử so sánh (=, <> hoặc !=, >, <, >=, <=), toán tử logic (AND, OR, NOT), và các toán tử đặc biệt (BETWEEN, IN, LIKE, IS NULL). Với PostgreSQL cần lưu ý: LIKE phân biệt chữ hoa/thường, muốn không phân biệt thì dùng ILIKE; nối chuỗi bằng `||`; chuỗi đặt trong nháy đơn; và chia hai số nguyên sẽ bỏ phần thập phân, ví dụ 7 / 2 = 3.

**Ví dụ:**

```sql
SELECT name, price * 0.9 AS sale_price                      -- số học
FROM products
WHERE price >= 1000000 AND NOT category = 'Accessory';      -- so sánh + logic

SELECT name FROM products WHERE name LIKE '%phone%';   -- chỉ ra "Headphone Z"
SELECT name FROM products WHERE name ILIKE '%phone%';  -- "Phone X", "Headphone Z"

SELECT full_name || ' <' || email || '>' AS contact FROM users;   -- nối chuỗi
SELECT 7 / 2 AS a, 7 / 2.0 AS b;                                  -- a = 3, b = 3.5
```

**Điểm cần nhớ:**
- PostgreSQL: `LIKE` **phân biệt** hoa/thường → dùng **`ILIKE`**; nối chuỗi **`||`**.

---

## 6. AI for Tester

### 6.1. GenAI & Prompt Engineering

#### AI01. Generative AI và LLM là gì? Tester có thể dùng AI vào những việc gì?

**Trả lời mẫu:**
> Generative AI là AI có khả năng tạo ra nội dung mới như văn bản, code, hình ảnh. LLM — Large Language Model — là mô hình ngôn ngữ lớn được huấn luyện trên rất nhiều văn bản, nhận đầu vào là prompt và sinh ra câu trả lời, ví dụ ChatGPT, Claude, Gemini, GitHub Copilot. Tester có thể dùng AI để phân tích requirement và tìm điểm chưa rõ, gợi ý test case và test data, viết hoặc giải thích câu SQL, sinh request và script kiểm tra API, hỗ trợ viết và debug script automation, tóm tắt log lỗi và soạn báo cáo. AI là trợ lý giúp làm nhanh hơn, còn kiểm chứng và quyết định vẫn là việc của tester.

**Giải thích:** Hai khái niệm hay gặp: **token** là đơn vị văn bản mô hình xử lý; **context window** là lượng token tối đa mô hình đọc được trong một lần — tài liệu quá dài cần chia nhỏ.

**Điểm cần nhớ:**
- LLM nhận **prompt** → sinh **nội dung**.
- AI là **trợ lý**; tester chịu trách nhiệm **kiểm chứng**.

#### AI02. Khi dùng AI trong testing cần lưu ý những rủi ro gì?

**Trả lời mẫu:**
> Rủi ro thứ nhất là AI có thể "bịa" — gọi là hallucination: trả lời rất tự tin nhưng sai, ví dụ dùng hàm không tồn tại hoặc expected result không đúng requirement — nên em luôn review và chạy thử kết quả. Thứ hai là bảo mật: không đưa dữ liệu khách hàng, mã nguồn hay tài liệu thuộc NDA vào công cụ AI công cộng; chỉ dùng công cụ công ty cho phép và che dữ liệu nhạy cảm. Thứ ba, kiến thức của AI có thể cũ so với phiên bản công cụ hiện tại. Thứ tư, AI không biết nghiệp vụ riêng của dự án nếu mình không cung cấp bối cảnh.

**Giải thích:**

| Rủi ro | Cách xử lý |
|---|---|
| Hallucination (bịa thông tin) | Review, chạy thử, đối chiếu requirement và tài liệu chính thức |
| Lộ dữ liệu, vi phạm NDA | Chỉ dùng công cụ được phép, che dữ liệu nhạy cảm |
| Kiến thức cũ | Kiểm tra lại với tài liệu của phiên bản đang dùng |
| Thiếu bối cảnh nghiệp vụ | Cung cấp requirement, quy tắc nghiệp vụ trong prompt |

**Điểm cần nhớ:**
- **Hallucination** → luôn review, chạy thử.
- **Bảo mật/NDA** → không đưa dữ liệu thật vào AI công cộng.

#### AI03. Prompt Engineering là gì? Một prompt tốt cho testing gồm những thành phần nào?

**Trả lời mẫu:**
> Prompt Engineering là kỹ năng viết yêu cầu cho AI sao cho kết quả đúng ý và dùng được ngay. Một prompt tốt thường có năm phần: vai trò — ví dụ "bạn là một QA Engineer có kinh nghiệm"; bối cảnh — chức năng, requirement, quy tắc nghiệp vụ; nhiệm vụ cụ thể — "thiết kế test case cho form đăng ký"; định dạng đầu ra — bảng có các cột ID, Title, Steps, Expected; và ràng buộc — áp dụng EP và BVA, chỉ dùng thông tin đã cho, thiếu thông tin thì liệt kê câu hỏi. Sau đó em đọc kết quả, hỏi tiếp để bổ sung hoặc chỉnh sửa.

**Ví dụ:**

```text
Bạn là một QA Engineer có kinh nghiệm.
Bối cảnh: Form đăng ký gồm Email (bắt buộc, đúng định dạng, không trùng),
Password (8–16 ký tự, có chữ hoa, chữ thường và số), Phone (không bắt buộc, 10 chữ số).
Nhiệm vụ: Thiết kế test case cho form đăng ký.
Ràng buộc: Áp dụng Equivalence Partitioning và Boundary Value Analysis, có cả positive
và negative. Chỉ dùng thông tin trên; nếu requirement chưa rõ, liệt kê câu hỏi cho BA ở cuối.
Định dạng: Bảng gồm ID | Title | Test Data | Steps | Expected Result.
```

**Điểm cần nhớ:**
- 5 phần: **Vai trò – Bối cảnh – Nhiệm vụ – Ràng buộc – Định dạng**.

#### AI04. Bạn biết những kỹ thuật prompt nào?

**Trả lời mẫu:**
> Em biết một số kỹ thuật cơ bản. Zero-shot là hỏi trực tiếp, không kèm ví dụ. Few-shot là đưa vài ví dụ mẫu để AI làm theo đúng định dạng, ví dụ đưa hai test case theo template của dự án. Yêu cầu làm từng bước — bảo AI phân tích requirement trước rồi mới viết test case — giúp kết quả logic hơn. Chia nhỏ công việc lớn thành nhiều prompt nhỏ. Và lặp lại: góp ý cụ thể để AI sửa, ví dụ "bổ sung case biên cho trường Password".

**Giải thích:**

| Kỹ thuật | Khi nào dùng |
|---|---|
| Zero-shot | Câu hỏi đơn giản, định dạng tự do |
| Few-shot | Cần kết quả theo đúng template (test case, bug report) |
| Làm từng bước | Bài toán cần phân tích: requirement → scenario → test case |
| Chia nhỏ | Tài liệu dài, nhiều chức năng |
| Lặp lại (iterate) | Kết quả chưa đủ, cần bổ sung hoặc sửa |

**Điểm cần nhớ:**
- **Zero-shot, Few-shot, làm từng bước, chia nhỏ, lặp lại**.

### 6.2. Ứng dụng AI trong Testing

#### AI05. AI hỗ trợ phân tích lỗi (Defect Analysis) như thế nào?

**Trả lời mẫu:**
> AI có thể đọc log lỗi, stack trace dài và tóm tắt nguyên nhân có khả năng nhất; gợi ý lỗi thuộc frontend hay backend; phân loại bug theo module, severity; và phát hiện các bug có mô tả gần giống nhau để tránh log trùng. AI cũng giúp viết lại bug report rõ ràng hơn từ ghi chú thô. Tuy nhiên kết luận cuối cùng phải dựa trên việc reproduce và evidence thật, không chỉ dựa vào AI.

**Ví dụ:**

```text
Đây là stack trace khi chạy test Selenium (đã xóa thông tin nhạy cảm):
<dán stack trace>
Hãy cho biết nguyên nhân có khả năng nhất, dòng code liên quan,
và 2–3 cách kiểm tra để xác nhận nguyên nhân.
```

**Điểm cần nhớ:**
- Tóm tắt log, gợi ý nguyên nhân, phân loại, tìm bug trùng, viết lại bug report.
- Kết luận dựa trên **reproduce + evidence**.

#### AI06. AI được dùng trong Test Monitoring và Quality Reporting như thế nào?

**Trả lời mẫu:**
> Trong theo dõi kiểm thử, AI có thể tổng hợp kết quả từ nhiều lần chạy test, chỉ ra test nào hay fail hoặc flaky, module nào tập trung nhiều bug, và xu hướng số bug qua các sprint. Trong báo cáo chất lượng, AI giúp soạn nháp Test Summary Report từ số liệu: số test case pass, fail, blocked, số bug theo severity, rủi ro còn lại. Em luôn đối chiếu lại số liệu với dữ liệu gốc trên Jira hoặc công cụ quản lý test, vì AI có thể tính sai hoặc diễn giải sai.

**Ví dụ:**

```text
Dữ liệu Sprint 5: 120 test case (112 Pass, 5 Fail, 3 Blocked);
18 bug (0 Critical, 3 Major, 12 Minor, 3 Trivial), còn mở 2 bug Minor.
Hãy viết Test Summary Report ngắn gọn gồm: tổng quan, rủi ro còn lại và khuyến nghị release.
Không tự thêm số liệu ngoài dữ liệu trên.
```

**Điểm cần nhớ:**
- AI tổng hợp, tìm xu hướng, soạn nháp báo cáo — **số liệu phải đối chiếu với nguồn gốc**.

#### AI07. Bạn ứng dụng AI cho SQL và API testing như thế nào?

**Trả lời mẫu:**
> Với SQL, em mô tả cấu trúc bảng và yêu cầu kiểm tra để AI gợi ý câu query, hoặc đưa một câu query phức tạp để AI giải thích từng phần; sau đó em chạy thử trên môi trường test và đối chiếu với dữ liệu đã biết trước. Với API, em đưa API contract hoặc tài liệu Swagger để AI gợi ý danh sách test case positive, negative, phân quyền, và sinh lệnh cURL hoặc script kiểm tra cho Hoppscotch. Em luôn tự kiểm tra lại status code và quy tắc nghiệp vụ theo requirement, vì AI có thể đoán sai.

**Ví dụ:**

```text
Database PostgreSQL có bảng users(id, email, status, created_at)
và orders(id, user_id, total_amount, status).
Viết câu query tìm các user ACTIVE chưa có đơn hàng nào và giải thích từng phần.
```

**Điểm cần nhớ:**
- AI gợi ý query/test case/script → em **chạy thử và đối chiếu requirement**.

#### AI08. Bạn ứng dụng AI cho Automation như thế nào?

**Trả lời mẫu:**
> AI hỗ trợ automation ở nhiều bước: gợi ý locator từ đoạn HTML, sinh khung Page Object hay script Selenium từ test case, giải thích lỗi như StaleElementReferenceException dựa trên stack trace, gợi ý gom code trùng lặp vào BasePage, và sinh test data. Em xem code do AI sinh như code của đồng nghiệp: phải đọc hiểu, chạy thử và sửa theo chuẩn của framework — ví dụ AI có thể dùng Thread.sleep hoặc absolute XPath thì em phải sửa lại.

**Ví dụ:**

```text
Đây là đoạn HTML của form đăng nhập: <dán HTML>
Viết class LoginPage theo Page Object Model bằng Selenium Java:
locator dùng id hoặc CSS (không dùng absolute XPath), dùng Explicit Wait,
không dùng Thread.sleep, có method login(username, password) và getErrorMessage().
```

**Điểm cần nhớ:**
- Code AI sinh: **đọc hiểu – chạy thử – sửa theo chuẩn framework**.

#### AI09. Bạn đã dùng AI trong học tập hoặc công việc như thế nào?

**Trả lời mẫu:**
> Em dùng AI để hỗ trợ ôn tập: tổng hợp kiến thức thành bộ câu hỏi và câu trả lời mẫu, dựng một trang web ôn tập, và viết prompt để AI đóng vai interviewer cho em luyện phỏng vấn. Qua đó em thấy kết quả của AI luôn cần được kiểm tra lại — trang web ôn tập do AI hỗ trợ viết vẫn có lỗi và chỉ được phát hiện khi chạy test. [Bổ sung nếu có: cách bạn dùng AI trong dự án theo chính sách của công ty.] Em không đưa thông tin dự án hay dữ liệu khách hàng vào công cụ AI công cộng.

**Điểm cần nhớ:**
- Kể trải nghiệm **thật**; nhấn mạnh **kiểm chứng** và **bảo mật**.

---

## 7. Web Automation — Selenium & POM

### 7.1. Automation Fundamentals

#### AT01. Automation Testing là gì?

**Trả lời mẫu:**
> Automation Testing là việc sử dụng công cụ và viết script để tự động thực hiện các bước kiểm thử, so sánh kết quả thực tế với kết quả mong đợi và tạo báo cáo, thay vì tester thao tác thủ công. Ví dụ một script Selenium có thể tự mở trình duyệt, đăng nhập và kiểm tra trang Dashboard có hiển thị đúng hay không.

**Giải thích:** Automation không "tự nghĩ ra" test case — nó thực hiện lại những gì tester đã thiết kế. Vì vậy test case tốt và tư duy test vẫn là nền tảng.

**Ví dụ:** Test case Login thủ công gồm 5 bước, mất khoảng 1 phút mỗi lần → script automation chạy trong vài giây, có thể chạy lại hàng trăm lần.

**Điểm cần nhớ:**
- Automation = dùng tool/script thực hiện test + so sánh kết quả + báo cáo.

#### AT02. Vì sao cần Automation Testing?

**Trả lời mẫu:**
> Vì regression testing phải lặp lại sau mỗi lần thay đổi và số lượng test case tăng dần qua từng sprint, nếu làm thủ công sẽ mất rất nhiều thời gian. Automation giúp chạy nhanh, lặp lại chính xác, có thể chạy ngoài giờ làm việc và trên nhiều trình duyệt, đồng thời cho phản hồi nhanh khi tích hợp vào CI/CD. Nhờ đó tester có thêm thời gian cho những việc cần tư duy như exploratory testing.

**Giải thích:**
- Tiết kiệm thời gian **về lâu dài** cho các test lặp lại.
- Giảm sai sót do con người khi lặp lại một việc nhàm chán.
- Chạy được nhiều bộ dữ liệu, nhiều trình duyệt.
- Phản hồi nhanh cho developer sau mỗi lần thay đổi code.

**Điểm cần nhớ:**
- Lợi ích lớn nhất: **Regression lặp lại** được tự động hóa.

#### AT03. Automation Testing có những ưu điểm và nhược điểm gì?

**Trả lời mẫu:**
> Ưu điểm là chạy nhanh, lặp lại chính xác, tái sử dụng được, chạy được trên nhiều trình duyệt, nhiều bộ dữ liệu và tích hợp được vào CI/CD. Nhược điểm là chi phí ban đầu cao vì tốn thời gian viết script, cần kỹ năng lập trình, phải bảo trì script khi giao diện thay đổi, không đánh giá được trải nghiệm người dùng và script có thể không ổn định nếu viết chưa tốt.

**Giải thích:**

| Ưu điểm | Nhược điểm |
|---|---|
| Chạy nhanh, chạy được ngoài giờ | Chi phí ban đầu cao (viết script, học tool) |
| Lặp lại chính xác, không mệt mỏi | Cần kỹ năng lập trình |
| Tái sử dụng script | Tốn công bảo trì khi UI thay đổi |
| Chạy nhiều browser, nhiều bộ dữ liệu | Không đánh giá được UX, giao diện đẹp/xấu |
| Tích hợp CI/CD, phản hồi nhanh | Script có thể flaky (lúc pass lúc fail) |
| Có report tự động | Chỉ kiểm tra những gì đã được lập trình |

**Điểm cần nhớ:**
- Automation **hiệu quả về lâu dài**, nhưng tốn chi phí ban đầu và chi phí bảo trì.

#### AT04. Manual Testing và Automation Testing khác nhau như thế nào?

**Trả lời mẫu:**
> Manual Testing do tester trực tiếp thao tác và quan sát, phù hợp với chức năng mới, exploratory testing và đánh giá trải nghiệm người dùng. Automation Testing dùng script để thực hiện, phù hợp với những test lặp lại nhiều lần như regression và smoke. Manual có chi phí ban đầu thấp nhưng tốn thời gian khi lặp lại; Automation có chi phí ban đầu cao nhưng tiết kiệm thời gian về lâu dài. Hai cách này bổ trợ cho nhau.

**Giải thích:**

| Tiêu chí | Manual Testing | Automation Testing |
|---|---|---|
| Người thực hiện | Tester thao tác trực tiếp | Script/tool |
| Tốc độ khi lặp lại | Chậm | Nhanh |
| Chi phí ban đầu | Thấp | Cao |
| Chi phí dài hạn (test lặp lại) | Cao | Thấp |
| Phù hợp | Chức năng mới, exploratory, UX, ad-hoc | Regression, smoke, data-driven |
| Kỹ năng | Tư duy test, nghiệp vụ | Tư duy test + lập trình |
| Khi UI thay đổi | Ít ảnh hưởng | Phải cập nhật script |

**Điểm cần nhớ:**
- Manual = linh hoạt, cần tư duy con người. Automation = nhanh, lặp lại.
- **Bổ trợ**, không thay thế nhau.

#### AT05. Những test case nào phù hợp để Automation?

**Trả lời mẫu:**
> Những test case phù hợp để automation là: test case chạy lặp lại nhiều lần như regression và smoke; chức năng đã ổn định, ít thay đổi; luồng nghiệp vụ quan trọng như login, checkout; test cần chạy với nhiều bộ dữ liệu; test cần chạy trên nhiều trình duyệt; và những test tốn nhiều thời gian hoặc dễ sai khi làm thủ công.

**Ví dụ:**
- Smoke test chạy mỗi khi có build mới.
- Login với 20 bộ dữ liệu username/password khác nhau.
- Luồng đặt hàng end-to-end cần chạy trên Chrome, Firefox và Edge.

**Điểm cần nhớ:**
- **Lặp lại nhiều + ổn định + quan trọng + nhiều dữ liệu/trình duyệt** → nên automation.

#### AT06. Những test case nào không phù hợp để Automation?

**Trả lời mẫu:**
> Không phù hợp để automation là những test chỉ chạy một hoặc hai lần, exploratory testing, usability testing hay đánh giá giao diện có đẹp và dễ dùng không — vì cần cảm nhận của con người. Chức năng đang thay đổi liên tục cũng không nên automation sớm vì tốn công sửa script. Ngoài ra những chức năng như CAPTCHA, OTP qua tin nhắn thật rất khó tự động hóa.

**Ví dụ:**
- Kiểm tra màu sắc, bố cục trang mới thiết kế có hài hòa không.
- Chức năng đang trong giai đoạn thay đổi giao diện mỗi sprint.
- Test một lần cho một đợt chuyển đổi dữ liệu.

**Điểm cần nhớ:**
- **Chạy ít lần, cần cảm nhận con người, chưa ổn định, CAPTCHA/OTP** → không nên automation.
- Nguyên tắc: chi phí automation phải nhỏ hơn lợi ích mang lại.

#### AT07. Automation Testing có thể thay thế hoàn toàn Manual Testing không?

**Trả lời mẫu:**
> Không. Automation chỉ kiểm tra được những gì đã được lập trình để kiểm tra, không tự phát hiện được những vấn đề nằm ngoài script. Manual testing vẫn cần thiết cho chức năng mới, exploratory testing, đánh giá trải nghiệm người dùng và những tình huống cần suy luận. Automation lo phần lặp lại, còn manual lo phần cần tư duy và cảm nhận — hai bên bổ trợ cho nhau.

**Ví dụ:** Script kiểm tra nút "Thanh toán" bấm được và chuyển sang trang thành công → Pass. Nhưng nút bị một banner che mất một nửa trên màn hình nhỏ — script không phát hiện, tester thì thấy ngay.

**Điểm cần nhớ:**
- **Không thay thế hoàn toàn** — bổ trợ cho nhau.

#### AT08. Automation Testing hỗ trợ Regression Testing như thế nào?

**Trả lời mẫu:**
> Bộ regression test tăng dần sau mỗi sprint, nên nếu chạy thủ công toàn bộ sẽ không kịp. Team sẽ chọn những test case regression ổn định và quan trọng để automation, ưu tiên các luồng nghiệp vụ chính. Bộ automation này được chạy sau mỗi build hoặc trước mỗi release. Tester phân tích các test fail để xác định đó là bug thật hay do script, môi trường.

**Ví dụ:** Sprint 1 có 50 test case regression, đến sprint 10 có 500 test case → automation 300 test case ổn định nhất, tester tập trung manual cho chức năng mới và các phần còn lại.

**Điểm cần nhớ:**
- Automation giúp regression **chạy thường xuyên, nhanh**; tester vẫn phải **phân tích kết quả fail**.

#### AT09. Bạn hiểu như thế nào về Automation Testing trong CI/CD?

**Trả lời mẫu:**
> CI là Continuous Integration — developer đẩy code lên thường xuyên, hệ thống tự động build và chạy các bộ test tự động. CD là Continuous Delivery hoặc Deployment — sau khi test pass thì tự động deploy lên các môi trường. Automation test đóng vai trò như một cổng kiểm soát chất lượng trong pipeline: nếu test fail thì pipeline dừng lại và team được thông báo ngay. Các công cụ phổ biến là Jenkins, GitHub Actions, GitLab CI. Hiện tại em hiểu ở mức khái niệm, chưa cấu hình pipeline thực tế.

**Giải thích:**

```text
Dev push code → Build → Unit Test → Deploy lên môi trường Test
             → Chạy Automation Test (Smoke/Regression) → Report
             → Pass: deploy tiếp | Fail: dừng pipeline, thông báo team
```

**Điểm cần nhớ:**
- CI = tích hợp + build + test tự động thường xuyên. CD = tự động deploy.
- Automation test = **quality gate** trong pipeline.


### 7.2. Selenium và WebDriver

#### SE01. Selenium là gì? Gồm những thành phần nào?

**Trả lời mẫu:**
> Selenium là bộ công cụ mã nguồn mở dùng để tự động hóa thao tác trên trình duyệt web. Selenium hỗ trợ nhiều ngôn ngữ như Java, Python, C#, JavaScript và nhiều trình duyệt như Chrome, Firefox, Edge, Safari. Selenium gồm ba thành phần chính: Selenium WebDriver để viết code điều khiển trình duyệt, Selenium IDE là extension để ghi lại và phát lại thao tác, và Selenium Grid để chạy test song song trên nhiều máy, nhiều trình duyệt.

**Giải thích:**

| Thành phần | Mục đích |
|---|---|
| **Selenium WebDriver** | Thư viện chính để viết script điều khiển trình duyệt |
| **Selenium IDE** | Extension trình duyệt, ghi lại (record) và phát lại (playback) thao tác |
| **Selenium Grid** | Chạy test song song trên nhiều máy/trình duyệt |

Selenium chỉ dùng cho **ứng dụng web**; muốn test mobile app thường dùng công cụ khác như Appium.

**Điểm cần nhớ:**
- Open-source, tự động hóa **web browser**, đa ngôn ngữ, đa trình duyệt.
- 3 thành phần: **WebDriver, IDE, Grid**.

#### SE02. Selenium WebDriver là gì và hoạt động như thế nào ở mức cơ bản?

**Trả lời mẫu:**
> Selenium WebDriver là thư viện cho phép điều khiển trình duyệt giống như người dùng thật: mở trang, click, nhập liệu, đọc nội dung. Khi script chạy, thư viện Selenium gửi các lệnh theo chuẩn W3C WebDriver tới Browser Driver, ví dụ ChromeDriver. Browser Driver nhận lệnh, điều khiển trình duyệt thực hiện, rồi trả kết quả ngược lại cho script.

**Giải thích:**

```text
Test Script (Java)
      │  gọi lệnh: driver.findElement(...).click()
      ▼
Selenium Client Library (selenium-java)
      │  gửi lệnh qua HTTP theo chuẩn W3C WebDriver
      ▼
Browser Driver (chromedriver / geckodriver / msedgedriver)
      │  điều khiển
      ▼
Browser (Chrome / Firefox / Edge)
      │  thực hiện thao tác, trả kết quả ngược lại
      ▼
Test Script nhận kết quả
```

**Điểm cần nhớ:**
- Script → Selenium Library → (W3C WebDriver qua HTTP) → Browser Driver → Browser.

#### SE03. Browser Driver là gì? `close()` và `quit()` khác nhau thế nào?

**Trả lời mẫu:**
> Browser Driver là chương trình trung gian giúp Selenium điều khiển một trình duyệt cụ thể: ChromeDriver cho Chrome, GeckoDriver cho Firefox, EdgeDriver cho Edge. Phiên bản driver phải tương thích với phiên bản trình duyệt. Từ Selenium 4.6 trở đi có Selenium Manager tự động tải driver phù hợp nên không cần cài thủ công. Về `close()` và `quit()`: `close()` chỉ đóng tab hoặc cửa sổ hiện tại, còn `quit()` đóng toàn bộ trình duyệt và kết thúc phiên làm việc của driver.

**Ví dụ:**

```java
WebDriver driver = new ChromeDriver();          // Selenium 4.6+ tự tìm driver phù hợp
driver.manage().window().maximize();            // Phóng to cửa sổ
driver.get("https://qa.example.com/login");     // Mở trang
System.out.println(driver.getTitle());          // Lấy tiêu đề trang
System.out.println(driver.getCurrentUrl());     // Lấy URL hiện tại
driver.quit();                                  // Đóng toàn bộ trình duyệt, kết thúc session
```

**Điểm cần nhớ:**
- Mỗi trình duyệt có driver riêng; Selenium Manager (4.6+) tự quản lý driver.
- `close()` = đóng tab hiện tại; `quit()` = đóng tất cả + kết thúc session.

### 7.3. Locator

**HTML mẫu dùng cho các ví dụ trong phần này:**

```html
<form id="login-form">
  <label for="username">Username</label>
  <input id="username" name="username" class="form-control" type="text">

  <label for="password">Password</label>
  <input id="password" name="password" class="form-control" type="password">

  <input id="remember-me" type="checkbox"> Remember me

  <button id="login-btn" type="submit" class="btn btn-primary">Login</button>
  <a href="/forgot-password">Forgot your password?</a>
</form>
<div id="error-message" class="alert-error">Invalid username or password</div>
```

#### SE04. Locator là gì? Selenium có những loại Locator nào?

**Trả lời mẫu:**
> Locator là cách để Selenium xác định và tìm một element trên trang web. Selenium có 8 loại locator: ID, Name, Class Name, Tag Name, Link Text, Partial Link Text, CSS Selector và XPath. Em ưu tiên dùng ID vì thường là duy nhất và ổn định, sau đó là Name, CSS Selector, và XPath khi cần tìm theo text hoặc cấu trúc phức tạp.

**Ví dụ:** (dựa trên HTML mẫu ở đầu mục 7.3)

| Locator | Cú pháp Java | Ghi chú |
|---|---|---|
| ID | `By.id("username")` | Nhanh, thường duy nhất |
| Name | `By.name("password")` | Hay dùng cho form |
| Class Name | `By.className("btn-primary")` | Chỉ **một** class, không chứa khoảng trắng |
| Tag Name | `By.tagName("button")` | Thường dùng với `findElements` |
| Link Text | `By.linkText("Forgot your password?")` | Chỉ cho thẻ `<a>`, khớp toàn bộ text |
| Partial Link Text | `By.partialLinkText("Forgot")` | Chỉ cho thẻ `<a>`, khớp một phần text |
| CSS Selector | `By.cssSelector("#login-form button[type='submit']")` | Linh hoạt, ngắn gọn |
| XPath | `By.xpath("//button[text()='Login']")` | Mạnh nhất, tìm được theo text |

```java
driver.findElement(By.id("username")).sendKeys("tester01");
driver.findElement(By.name("password")).sendKeys("Abc@1234");
driver.findElement(By.xpath("//button[text()='Login']")).click();
```

**Điểm cần nhớ:**
- 8 locator: **ID, Name, ClassName, TagName, LinkText, PartialLinkText, CSS, XPath**.

#### SE05. Viết CSS Selector như thế nào? Cho một vài ví dụ.

**Trả lời mẫu:**
> CSS Selector dùng cú pháp của CSS để tìm element: dấu thăng `#` cho id, dấu chấm `.` cho class, tên thẻ kết hợp với thuộc tính trong ngoặc vuông như `input[name='username']`. Có thể tìm phần tử con bằng dấu cách hoặc dấu `>`, và tìm thuộc tính theo một phần giá trị bằng `*=`, `^=`, `$=`.

**Ví dụ:**

| Cú pháp | Ý nghĩa | Ví dụ |
|---|---|---|
| `#id` | Theo id | `#username` |
| `.class` | Theo class | `.btn-primary` |
| `tag[attr='value']` | Theo thuộc tính | `input[name='password']` |
| `tag.class1.class2` | Nhiều class | `button.btn.btn-primary` |
| `cha con` | Con cháu bất kỳ cấp | `#login-form input` |
| `cha > con` | Con trực tiếp | `form > button` |
| `[attr*='abc']` | Thuộc tính chứa | `a[href*='forgot']` |
| `[attr^='abc']` | Thuộc tính bắt đầu bằng | `input[id^='user']` |
| `[attr$='abc']` | Thuộc tính kết thúc bằng | `a[href$='password']` |
| `:nth-child(n)` | Phần tử con thứ n | `ul > li:nth-child(2)` |

**Điểm cần nhớ:**
- `#` = id, `.` = class, `[attr='value']` = thuộc tính.

#### SE06. XPath là gì? Absolute XPath và Relative XPath khác nhau thế nào?

**Trả lời mẫu:**
> XPath là ngôn ngữ dùng để tìm element dựa trên cấu trúc của tài liệu HTML. Absolute XPath bắt đầu bằng một dấu gạch chéo, đi từ thẻ html gốc xuống, rất dễ bị hỏng khi giao diện thay đổi. Relative XPath bắt đầu bằng hai dấu gạch chéo, tìm element ở bất kỳ vị trí nào dựa vào thuộc tính hoặc text, nên ổn định hơn. Em luôn dùng Relative XPath.

**Ví dụ:**

```text
Absolute (không nên dùng):
/html/body/div[1]/form/input[1]

Relative (nên dùng):
//input[@id='username']                         → theo thuộc tính
//button[text()='Login']                        → theo text chính xác
//button[contains(text(),'Log')]                → text chứa một phần
//a[contains(@href,'forgot')]                   → thuộc tính chứa một phần
//input[starts-with(@id,'user')]                → thuộc tính bắt đầu bằng
//input[@type='text' and @name='username']      → kết hợp nhiều điều kiện
//label[text()='Password']/following-sibling::input  → phần tử anh em phía sau
//span[text()='Phone X']/..                     → đi lên phần tử cha
```

**Điểm cần nhớ:**
- Absolute `/` (dễ hỏng) vs Relative `//` (nên dùng).
- Cú pháp cơ bản: `//tag[@attr='value']`, `text()`, `contains()`.

#### SE07. CSS Selector và XPath khác nhau như thế nào?

**Trả lời mẫu:**
> CSS Selector có cú pháp ngắn gọn, dễ đọc và thường chạy nhanh hơn một chút. XPath linh hoạt hơn: có thể tìm element theo nội dung text và có thể đi ngược từ phần tử con lên phần tử cha, điều mà CSS Selector thông thường không làm được. Em ưu tiên CSS Selector cho các trường hợp đơn giản, và dùng XPath khi cần tìm theo text hoặc theo quan hệ giữa các phần tử.

**Giải thích:**

| Tiêu chí | CSS Selector | XPath |
|---|---|---|
| Cú pháp | Ngắn gọn, dễ đọc | Dài hơn |
| Tìm theo text | Không | Có (`text()`, `contains()`) |
| Đi lên phần tử cha | Không (với cú pháp thông thường) | Có (`..`, `parent::`) |
| Tốc độ | Thường nhanh hơn một chút | Chậm hơn không đáng kể ở trình duyệt hiện đại |
| Ví dụ | `button.btn-primary` | `//button[text()='Login']` |

**Điểm cần nhớ:**
- CSS = ngắn, nhanh. XPath = mạnh hơn (**text**, **đi lên cha**).

#### SE08. Bạn lựa chọn Locator như thế nào?

**Trả lời mẫu:**
> Em chọn locator theo tiêu chí duy nhất và ổn định. Thứ tự ưu tiên của em là: ID, Name, CSS Selector, rồi mới tới Relative XPath. Em tránh dùng Absolute XPath, vị trí index, class name sinh tự động và text dễ thay đổi theo ngôn ngữ. Nếu dev hỗ trợ thuộc tính riêng cho test như `data-testid` thì đó là lựa chọn tốt nhất. Trước khi dùng, em kiểm tra locator trên DevTools để chắc chắn chỉ khớp đúng một element.

**Giải thích:**

| Nên dùng | Nên tránh |
|---|---|
| `id` duy nhất, ổn định | Absolute XPath `/html/body/div[3]/...` |
| `name` | Index: `(//input)[3]` |
| `data-testid` (nếu có) | Class sinh tự động: `css-1x2y3z` |
| CSS Selector ngắn gọn | Id sinh động: `input-8472` |
| Relative XPath có thuộc tính rõ ràng | Text thay đổi theo ngôn ngữ |

**Cách kiểm tra locator trên Chrome DevTools:** mở tab **Elements**, nhấn `Ctrl + F`, nhập CSS Selector hoặc XPath để xem số kết quả khớp (mong muốn: `1 of 1`).

**Điểm cần nhớ:**
- Tiêu chí: **Unique + Stable**. Ưu tiên: **ID → Name → CSS → XPath**.

#### SE09. WebElement là gì? `findElement` và `findElements` khác nhau thế nào?

**Trả lời mẫu:**
> Element là một phần tử HTML trên trang như ô input, nút bấm. WebElement là interface của Selenium đại diện cho một element đã tìm thấy, cung cấp các method như click, sendKeys, getText. `findElement` trả về một WebElement đầu tiên khớp với locator, nếu không tìm thấy sẽ ném NoSuchElementException. `findElements` trả về một List các WebElement, nếu không tìm thấy thì trả về danh sách rỗng mà không ném exception — vì vậy em dùng nó để kiểm tra một element **không** tồn tại.

**Ví dụ:**

```java
// findElement: trả về 1 element, không thấy → NoSuchElementException
WebElement loginBtn = driver.findElement(By.id("login-btn"));

// findElements: trả về List, không thấy → List rỗng
List<WebElement> products = driver.findElements(By.cssSelector(".product-item"));
System.out.println("Số sản phẩm: " + products.size());

// Kiểm tra KHÔNG có thông báo lỗi
List<WebElement> errors = driver.findElements(By.id("error-message"));
Assert.assertEquals(errors.size(), 0);
```

| | `findElement` | `findElements` |
|---|---|---|
| Kết quả | 1 `WebElement` | `List<WebElement>` |
| Không tìm thấy | Ném `NoSuchElementException` | Trả về List rỗng |
| Dùng khi | Thao tác với 1 element | Đếm, duyệt nhiều element, kiểm tra không tồn tại |

**Điểm cần nhớ:**
- `findElement` → 1 element / exception. `findElements` → List / rỗng.

### 7.4. Thao tác với Element

#### SE10. Các thao tác cơ bản với element trong Selenium là gì?

**Trả lời mẫu:**
> Các thao tác cơ bản gồm: `click()` để click vào element, `sendKeys()` để nhập text, `clear()` để xóa nội dung trong ô nhập, `getText()` để lấy text hiển thị, và `submit()` để gửi form. Ngoài ra em hay dùng `getAttribute("value")` để lấy giá trị trong ô input, và `isDisplayed()`, `isEnabled()`, `isSelected()` để kiểm tra trạng thái element.

**Ví dụ:**

```java
WebElement username = driver.findElement(By.id("username"));
username.clear();                         // Xóa nội dung cũ
username.sendKeys("tester01");            // Nhập text

driver.findElement(By.id("password")).sendKeys("Abc@1234");
driver.findElement(By.id("login-btn")).click();   // Click

// Hoặc submit form từ một element nằm trong form
// driver.findElement(By.id("password")).submit();

String error = driver.findElement(By.id("error-message")).getText();  // Lấy text hiển thị
String typed = username.getAttribute("value");    // Lấy giá trị trong ô input
boolean shown   = driver.findElement(By.id("error-message")).isDisplayed();
boolean enabled = driver.findElement(By.id("login-btn")).isEnabled();

username.sendKeys(Keys.ENTER);            // Gửi phím Enter
```

| Method | Mục đích |
|---|---|
| `click()` | Click vào element |
| `sendKeys("text")` | Nhập text hoặc gửi phím (`Keys.ENTER`, `Keys.TAB`) |
| `clear()` | Xóa nội dung ô nhập |
| `getText()` | Lấy text **hiển thị** của element |
| `submit()` | Gửi form chứa element |
| `getAttribute("value")` | Lấy giá trị thuộc tính, ví dụ giá trị đang nằm trong ô input |
| `isDisplayed()` / `isEnabled()` / `isSelected()` | Kiểm tra trạng thái |

**Giải thích:** `getText()` với ô `<input>` thường trả về chuỗi rỗng, vì giá trị nằm trong thuộc tính `value` → dùng `getAttribute("value")`. Với `submit()`, thực tế nên ưu tiên `click()` nút Submit để giống hành vi người dùng.

**Điểm cần nhớ:**
- `getText()` = text hiển thị; giá trị ô input → `getAttribute("value")`.

#### SE11. Bạn xử lý Dropdown trong Selenium như thế nào?

**Trả lời mẫu:**
> Với dropdown dùng thẻ `<select>`, em dùng class `Select` của Selenium, có ba cách chọn: theo text hiển thị với `selectByVisibleText`, theo giá trị thuộc tính value với `selectByValue`, và theo vị trí với `selectByIndex`. Để lấy option đang được chọn em dùng `getFirstSelectedOption()`. Với dropdown tự thiết kế bằng thẻ div hoặc li, không dùng được class Select, em click để mở dropdown rồi click vào option cần chọn.

**Ví dụ:**

```html
<select id="country">
  <option value="">-- Select --</option>
  <option value="vn">Vietnam</option>
  <option value="jp">Japan</option>
</select>
```

```java
Select country = new Select(driver.findElement(By.id("country")));

country.selectByVisibleText("Vietnam");   // Theo text hiển thị
country.selectByValue("jp");              // Theo thuộc tính value
country.selectByIndex(1);                 // Theo vị trí (bắt đầu từ 0) → Vietnam

String selected = country.getFirstSelectedOption().getText();
Assert.assertEquals(selected, "Vietnam");

int total = country.getOptions().size();  // Số option → 3

// Dropdown tự thiết kế (không phải <select>)
driver.findElement(By.id("custom-dropdown")).click();
driver.findElement(By.xpath("//li[text()='Vietnam']")).click();
```

**Điểm cần nhớ:**
- `<select>` → class `Select`: `selectByVisibleText`, `selectByValue`, `selectByIndex`.
- Dropdown tự thiết kế → click mở rồi click option.

#### SE12. Bạn xử lý Checkbox và Radio Button như thế nào?

**Trả lời mẫu:**
> Cả checkbox và radio button đều dùng `click()` để chọn và `isSelected()` để kiểm tra đã được chọn chưa. Với checkbox, trước khi click em kiểm tra trạng thái hiện tại để tránh click làm bỏ chọn. Radio button chỉ chọn được một lựa chọn trong cùng nhóm, nên em kiểm tra khi chọn một radio thì radio khác trong nhóm bị bỏ chọn.

**Ví dụ:**

```java
// Checkbox: chỉ click nếu chưa được chọn
WebElement remember = driver.findElement(By.id("remember-me"));
if (!remember.isSelected()) {
    remember.click();
}
Assert.assertTrue(remember.isSelected());

// Radio button
WebElement male   = driver.findElement(By.cssSelector("input[name='gender'][value='male']"));
WebElement female = driver.findElement(By.cssSelector("input[name='gender'][value='female']"));
female.click();
Assert.assertTrue(female.isSelected());
Assert.assertFalse(male.isSelected());   // Cùng nhóm → radio còn lại bị bỏ chọn
```

**Điểm cần nhớ:**
- `click()` để chọn, `isSelected()` để kiểm tra.
- Checkbox: kiểm tra trạng thái trước khi click.

#### SE13. Bạn xử lý Alert như thế nào?

**Trả lời mẫu:**
> Alert là hộp thoại JavaScript của trình duyệt như alert, confirm, prompt; không thể inspect hay tìm bằng locator. Em chuyển sang alert bằng `driver.switchTo().alert()`, sau đó dùng `getText()` để đọc nội dung, `accept()` để bấm OK, `dismiss()` để bấm Cancel, và `sendKeys()` để nhập text với prompt. Nên dùng Explicit Wait chờ alert xuất hiện trước khi xử lý.

**Ví dụ:**

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.alertIsPresent());   // Chờ alert xuất hiện

Alert alert = driver.switchTo().alert();
String message = alert.getText();                  // Đọc nội dung
Assert.assertEquals(message, "Are you sure you want to delete?");
alert.accept();                                    // Bấm OK
// alert.dismiss();                                // Bấm Cancel
// alert.sendKeys("Reason");                       // Nhập text (với prompt)
```

**Giải thích:** Modal popup làm bằng HTML (div) **không phải** Alert — inspect được và thao tác như element bình thường. Nếu gọi `switchTo().alert()` khi không có alert → `NoAlertPresentException`.

**Điểm cần nhớ:**
- `switchTo().alert()` → `getText()`, `accept()`, `dismiss()`, `sendKeys()`.
- HTML modal ≠ JavaScript Alert.

#### SE14. Frame/iframe là gì? Bạn thao tác với element trong iframe như thế nào?

**Trả lời mẫu:**
> iframe là một trang HTML được nhúng bên trong một trang HTML khác, ví dụ form thanh toán, video, bản đồ. Selenium chỉ làm việc trong một ngữ cảnh tại một thời điểm, nên muốn thao tác với element trong iframe, em phải chuyển vào iframe bằng `driver.switchTo().frame()` theo id/name, index hoặc WebElement. Làm xong em chuyển về trang chính bằng `driver.switchTo().defaultContent()`.

**Ví dụ:**

```java
driver.switchTo().frame("payment-frame");                     // Theo id hoặc name
// driver.switchTo().frame(0);                                // Theo index
// driver.switchTo().frame(driver.findElement(By.cssSelector("iframe.payment")));  // Theo WebElement

driver.findElement(By.id("card-number")).sendKeys("4111111111111111");

driver.switchTo().defaultContent();   // Quay về trang chính
// driver.switchTo().parentFrame();   // Quay về frame cha (khi có iframe lồng nhau)
```

**Giải thích:** Dấu hiệu thường gặp: locator đúng (kiểm tra trên DevTools thấy element) nhưng Selenium báo `NoSuchElementException` → kiểm tra element có nằm trong `<iframe>` không.

**Điểm cần nhớ:**
- Vào iframe: `switchTo().frame(...)`. Ra: `switchTo().defaultContent()`.

#### SE15. Bạn xử lý nhiều Window/Tab như thế nào?

**Trả lời mẫu:**
> Mỗi window hoặc tab có một mã định danh gọi là window handle. Em lưu handle của cửa sổ chính bằng `getWindowHandle()`. Sau khi thao tác mở tab mới, em lấy tất cả handle bằng `getWindowHandles()`, duyệt qua và chuyển sang handle khác với cửa sổ chính bằng `switchTo().window()`. Làm xong em đóng tab đó bằng `close()` và chuyển về cửa sổ chính.

**Ví dụ:**

```java
String mainWindow = driver.getWindowHandle();          // Lưu handle cửa sổ chính
driver.findElement(By.linkText("Terms of Service")).click();   // Mở tab mới

for (String handle : driver.getWindowHandles()) {      // Set<String> các handle
    if (!handle.equals(mainWindow)) {
        driver.switchTo().window(handle);              // Chuyển sang tab mới
        break;
    }
}
Assert.assertTrue(driver.getTitle().contains("Terms"));

driver.close();                                        // Đóng tab hiện tại
driver.switchTo().window(mainWindow);                  // Quay về cửa sổ chính

// Selenium 4: mở tab mới trực tiếp
// driver.switchTo().newWindow(WindowType.TAB);
```

**Điểm cần nhớ:**
- `getWindowHandle()` (1 handle) / `getWindowHandles()` (Set) → `switchTo().window(handle)`.

### 7.5. Wait trong Selenium

#### SE16. Vì sao cần Wait trong Selenium? Timeout là gì?

**Trả lời mẫu:**
> Các trang web hiện đại tải dữ liệu bất đồng bộ, element có thể xuất hiện sau vài giây do gọi API hoặc JavaScript xử lý. Script Selenium chạy rất nhanh, nếu tìm element khi nó chưa xuất hiện sẽ bị lỗi như NoSuchElementException. Wait giúp đồng bộ giữa script và trang web. Timeout là thời gian chờ tối đa: nếu hết thời gian mà điều kiện vẫn chưa thỏa mãn, Selenium sẽ ném exception.

**Giải thích:**

| Loại Wait | Exception khi hết Timeout |
|---|---|
| Implicit Wait | `NoSuchElementException` |
| Explicit Wait / Fluent Wait | `TimeoutException` |

Ngoài ra còn có **Page Load Timeout** — thời gian tối đa chờ trang tải xong.

**Ví dụ:** Sau khi bấm "Search", danh sách sản phẩm mất 2 giây mới hiển thị. Nếu không có wait, script tìm `.product-item` ngay lập tức → lỗi.

**Điểm cần nhớ:**
- Wait = **đồng bộ** script với trang web. Timeout = **thời gian chờ tối đa**.

#### SE17. Implicit Wait là gì?

**Trả lời mẫu:**
> Implicit Wait là thiết lập chung cho driver, áp dụng cho tất cả các lệnh `findElement` và `findElements`. Khi không tìm thấy element ngay, driver sẽ tiếp tục tìm lại cho đến khi element xuất hiện trong DOM hoặc hết thời gian timeout. Implicit Wait chỉ chờ element có mặt trong DOM, không chờ được các điều kiện như element hiển thị hay có thể click.

**Ví dụ:**

```java
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
// Từ đây, mọi findElement sẽ chờ tối đa 10 giây nếu chưa thấy element
```

**Giải thích:** Giá trị mặc định là 0. Thiết lập một lần, có hiệu lực suốt phiên driver.

**Điểm cần nhớ:**
- **Global**, áp dụng cho mọi `findElement`, chỉ chờ element **có trong DOM**.

#### SE18. Explicit Wait là gì? Khi nào sử dụng?

**Trả lời mẫu:**
> Explicit Wait là chờ một **điều kiện cụ thể** cho một element cụ thể, sử dụng `WebDriverWait` kết hợp với `ExpectedConditions`. Ví dụ chờ element hiển thị, chờ nút có thể click, chờ URL thay đổi, chờ loading biến mất. Em dùng Explicit Wait khi element xuất hiện sau khi gọi API, khi nút chỉ enable sau khi nhập đủ thông tin, khi chờ alert, hoặc khi chờ chuyển trang. Đây là loại wait em ưu tiên sử dụng.

**Ví dụ:**

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

// Chờ element hiển thị rồi lấy text
String welcome = wait.until(
        ExpectedConditions.visibilityOfElementLocated(By.id("welcome"))).getText();

// Chờ nút có thể click rồi click
wait.until(ExpectedConditions.elementToBeClickable(By.id("login-btn"))).click();

// Chờ URL chứa "/dashboard"
wait.until(ExpectedConditions.urlContains("/dashboard"));

// Chờ biểu tượng loading biến mất
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("loading")));
```

| ExpectedConditions thường dùng | Ý nghĩa |
|---|---|
| `visibilityOfElementLocated` | Element hiển thị |
| `elementToBeClickable` | Element hiển thị và click được |
| `presenceOfElementLocated` | Element có trong DOM |
| `invisibilityOfElementLocated` | Element biến mất |
| `textToBePresentInElementLocated` | Element chứa text mong muốn |
| `urlContains` / `titleContains` | URL / tiêu đề chứa chuỗi |
| `alertIsPresent` | Alert xuất hiện |

**Giải thích:** Explicit Wait kiểm tra điều kiện lặp lại (mặc định mỗi 500ms); điều kiện đạt sớm thì đi tiếp ngay, không chờ hết timeout.

**Điểm cần nhớ:**
- `WebDriverWait` + `ExpectedConditions` → chờ **điều kiện cụ thể**.
- Loại wait **nên ưu tiên** sử dụng.

#### SE19. Fluent Wait là gì?

**Trả lời mẫu:**
> Fluent Wait là một dạng Explicit Wait cho phép tùy chỉnh nhiều hơn: thời gian chờ tối đa, khoảng thời gian giữa mỗi lần kiểm tra (polling), và các exception được bỏ qua trong lúc chờ. Em dùng Fluent Wait khi cần kiểm tra với tần suất khác mặc định, ví dụ chờ một báo cáo được tạo trong thời gian dài, kiểm tra mỗi 2 giây.

**Ví dụ:**

```java
Wait<WebDriver> wait = new FluentWait<>(driver)
        .withTimeout(Duration.ofSeconds(30))          // Chờ tối đa 30 giây
        .pollingEvery(Duration.ofSeconds(2))          // Kiểm tra mỗi 2 giây
        .ignoring(NoSuchElementException.class);      // Bỏ qua lỗi này trong lúc chờ

WebElement report = wait.until(d -> d.findElement(By.id("report-ready")));
```

**Giải thích:** `d -> d.findElement(...)` là cú pháp lambda — hiểu đơn giản là "hàm kiểm tra điều kiện" được gọi lặp lại cho đến khi trả về element. `WebDriverWait` thực chất là một dạng `FluentWait` với cấu hình mặc định.

**Điểm cần nhớ:**
- Fluent Wait = Explicit Wait + tùy chỉnh **timeout, polling, ignoring**.

#### SE20. Thread.sleep() là gì? Vì sao không nên sử dụng quá nhiều?

**Trả lời mẫu:**
> `Thread.sleep()` là lệnh của Java dừng chương trình trong một khoảng thời gian cố định, không quan tâm element đã sẵn sàng hay chưa. Không nên dùng nhiều vì: nếu element sẵn sàng sớm thì vẫn phải chờ hết thời gian, làm bộ test chạy chậm; nếu trang tải chậm hơn thời gian sleep thì test vẫn fail, gây không ổn định. Em chỉ dùng tạm khi debug, còn trong script chính thì dùng Explicit Wait.

**Ví dụ:**

```java
Thread.sleep(5000);   // Luôn dừng đúng 5 giây (phải xử lý InterruptedException)
```

- Element sẵn sàng sau 1 giây → lãng phí 4 giây. Lặp lại ở 100 chỗ → lãng phí gần 7 phút.
- Môi trường chậm, element sẵn sàng sau 6 giây → vẫn fail.

**Điểm cần nhớ:**
- `Thread.sleep()` = chờ **cứng** → chậm + flaky. Thay bằng **Explicit Wait**.

#### SE21. So sánh Implicit Wait, Explicit Wait, Fluent Wait và Thread.sleep().

**Trả lời mẫu:**
> Implicit Wait là thiết lập chung, chờ element có mặt trong DOM cho mọi lệnh tìm element. Explicit Wait chờ một điều kiện cụ thể cho từng element như hiển thị hay click được. Fluent Wait là Explicit Wait có thể tùy chỉnh polling và exception bỏ qua. Thread.sleep là chờ cố định, không có điều kiện. Em ưu tiên Explicit Wait, hạn chế Thread.sleep, và không nên kết hợp Implicit Wait với Explicit Wait vì có thể làm thời gian chờ khó dự đoán.

**Giải thích:**

| Tiêu chí | Implicit Wait | Explicit Wait | Fluent Wait | Thread.sleep() |
|---|---|---|---|---|
| Phạm vi | Toàn bộ driver | Từng element/điều kiện | Từng element/điều kiện | Tại dòng code đó |
| Điều kiện chờ | Có trong DOM | Nhiều điều kiện (visible, clickable...) | Tùy chỉnh | Không có điều kiện |
| Polling | Do driver | Mặc định 500ms | Tùy chỉnh | Không |
| Dừng sớm khi đạt | Có | Có | Có | **Không** |
| Khuyến nghị | Có thể dùng đơn giản | **Ưu tiên** | Khi cần tùy chỉnh | Hạn chế |

**Điểm cần nhớ:**
- **Explicit Wait là lựa chọn chính.** Không trộn Implicit + Explicit.

### 7.6. Một test script Selenium hoàn chỉnh

#### SE22. Hãy mô tả một test script Selenium đơn giản cho chức năng Login.

**Trả lời mẫu:**
> Script gồm ba phần. Phần setup chạy trước mỗi test: khởi tạo ChromeDriver, phóng to cửa sổ và tạo WebDriverWait. Phần test: mở trang login, nhập username và password, click nút Login, chờ URL chuyển sang dashboard và chờ lời chào hiển thị, sau đó dùng assertion so sánh text thực tế với kết quả mong đợi. Phần teardown chạy sau mỗi test: gọi `driver.quit()` để đóng trình duyệt.

**Ví dụ:**

```java
import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class LoginSimpleTest {
    WebDriver driver;
    WebDriverWait wait;

    @BeforeMethod                                   // 1. Setup: chạy trước mỗi test
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test                                           // 2. Test
    public void loginWithValidAccount() {
        driver.get("https://qa.example.com/login");
        driver.findElement(By.id("username")).sendKeys("tester01");
        driver.findElement(By.id("password")).sendKeys("Abc@1234");
        driver.findElement(By.id("login-btn")).click();

        wait.until(ExpectedConditions.urlContains("/dashboard"));
        String welcome = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.id("welcome"))).getText();

        Assert.assertEquals(welcome, "Welcome, tester01");   // Kiểm tra kết quả
    }

    @AfterMethod                                    // 3. Teardown: chạy sau mỗi test
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
```

**Điểm cần nhớ:**
- Cấu trúc: **Setup → Steps → Wait → Assertion → Teardown**.
- Không có assertion thì script chỉ "chạy", không phải "test".

### 7.7. Automation Framework Basic

#### SE23. Automation Framework là gì? Vì sao cần Framework?

**Trả lời mẫu:**
> Automation Framework là tập hợp các quy tắc, cấu trúc thư mục, thư viện và công cụ dùng chung để viết, tổ chức, chạy và báo cáo kết quả automation test một cách thống nhất. Framework giúp code dễ đọc, dễ bảo trì, tái sử dụng được, nhiều người cùng làm việc không bị rối, tách riêng test data và cấu hình khỏi code, và có báo cáo kết quả rõ ràng.

**Giải thích:** Không có framework: mỗi người viết một kiểu, locator lặp lại ở nhiều file, đổi URL môi trường phải sửa hàng chục chỗ. Có framework: cấu trúc rõ ràng, sửa ở một chỗ.

**Điểm cần nhớ:**
- Framework = **cấu trúc + quy tắc + công cụ chung** → dễ bảo trì, tái sử dụng, làm việc nhóm.

#### SE24. Page Object Model là gì?

**Trả lời mẫu:**
> Page Object Model là một design pattern trong automation, trong đó mỗi trang web hoặc mỗi thành phần được biểu diễn bằng một class gọi là Page Object. Class này chứa các locator và các method thao tác trên trang đó, ví dụ `LoginPage` có method `login()`. Các class test chỉ gọi những method này và thực hiện assertion, không làm việc trực tiếp với locator.

**Ví dụ:**

```java
// pages/LoginPage.java — chứa locator + thao tác
public class LoginPage {
    private WebDriver driver;

    private By usernameInput = By.id("username");
    private By passwordInput = By.id("password");
    private By loginButton   = By.id("login-btn");
    private By errorMessage  = By.id("error-message");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public void login(String username, String password) {
        driver.findElement(usernameInput).sendKeys(username);
        driver.findElement(passwordInput).sendKeys(password);
        driver.findElement(loginButton).click();
    }

    public String getErrorMessage() {
        return driver.findElement(errorMessage).getText();
    }
}
```

```java
// tests/LoginTest.java — chứa kịch bản + assertion
public class LoginTest extends BaseTest {

    @Test
    public void loginWithWrongPasswordShouldShowError() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login("tester01", "WrongPass");
        Assert.assertEquals(loginPage.getErrorMessage(), "Invalid username or password");
    }
}
```

**Điểm cần nhớ:**
- Page class = **locator + action**. Test class = **kịch bản + assertion**.

#### SE25. Vì sao cần tách Page và Test?

**Trả lời mẫu:**
> Tách Page và Test giúp mỗi phần có một trách nhiệm riêng: Page biết **thao tác thế nào**, Test quyết định **kiểm tra cái gì**. Khi giao diện thay đổi, ví dụ id của ô username bị đổi, em chỉ cần sửa locator ở một chỗ trong LoginPage, thay vì sửa ở tất cả các test. Các test dùng lại được method như `login()`, code ngắn hơn, dễ đọc như test case và giảm trùng lặp.

**Ví dụ:** 20 test case cần đăng nhập. Id `username` đổi thành `user-email`:
- Không dùng POM → sửa 20 file.
- Dùng POM → sửa **1 dòng** trong `LoginPage`.

**Điểm cần nhớ:**
- Dễ bảo trì (sửa 1 chỗ) + Tái sử dụng + Dễ đọc + Giảm trùng lặp.

#### SE26. Test Data và Configuration trong một Automation Project là gì?

**Trả lời mẫu:**
> Test Data là dữ liệu đầu vào cho script như username, password, thông tin sản phẩm. Không nên viết cứng trong code mà nên tách ra file như JSON, CSV, Excel hoặc dùng DataProvider của TestNG, để dễ thay đổi và chạy cùng một test với nhiều bộ dữ liệu. Configuration là các thiết lập để chạy test như URL môi trường, trình duyệt, thời gian timeout, thường đặt trong file `config.properties`, giúp đổi môi trường mà không phải sửa code.

**Ví dụ:**

```properties
# src/test/resources/config.properties
baseUrl=https://qa.example.com
browser=chrome
timeout=10
```

```java
// Đọc file cấu hình
Properties prop = new Properties();
prop.load(new FileInputStream("src/test/resources/config.properties"));
String baseUrl = prop.getProperty("baseUrl");
driver.get(baseUrl + "/login");
```

```java
// Test data với TestNG DataProvider (mức nhận biết)
@DataProvider(name = "invalidLogin")
public Object[][] invalidLoginData() {
    return new Object[][] {
        {"tester01", "WrongPass", "Invalid username or password"},
        {"",         "Abc@1234",  "Username is required"}
    };
}

@Test(dataProvider = "invalidLogin")
public void loginWithInvalidData(String user, String pass, String expectedError) {
    LoginPage loginPage = new LoginPage(driver);
    loginPage.login(user, pass);
    Assert.assertEquals(loginPage.getErrorMessage(), expectedError);
}
```

**Điểm cần nhớ:**
- Test Data và Config **tách khỏi code** → dễ thay đổi, dễ chạy nhiều môi trường/dữ liệu.

#### SE27. Assertion là gì? Kể một số Assertion thường dùng.

**Trả lời mẫu:**
> Assertion là câu lệnh dùng để so sánh kết quả thực tế với kết quả mong đợi trong automation test. Nếu không khớp, test được đánh dấu fail. Với TestNG, các assertion thường dùng là `assertEquals`, `assertTrue`, `assertFalse`, `assertNotNull`. Không có assertion thì script chỉ thực hiện thao tác chứ chưa thực sự kiểm tra gì.

**Ví dụ:**

```java
Assert.assertEquals(driver.getTitle(), "Dashboard");                 // So sánh bằng
Assert.assertTrue(driver.getCurrentUrl().contains("/dashboard"));    // Điều kiện đúng
Assert.assertFalse(loginPage.isErrorDisplayed());                    // Điều kiện sai
Assert.assertTrue(cartPage.isEmpty(), "Cart should be empty");       // Kèm message khi fail
```

**Giải thích:**
- Thứ tự tham số: TestNG là `assertEquals(actual, expected)`, JUnit 5 là `assertEquals(expected, actual)`.
- **Hard Assert** (`Assert`): fail là dừng test ngay. **Soft Assert** (`SoftAssert` của TestNG): ghi nhận lỗi, chạy tiếp, tổng hợp khi gọi `assertAll()`.

**Điểm cần nhớ:**
- Assertion = so sánh **actual vs expected** → quyết định Pass/Fail.

#### SE28. TestNG hoặc JUnit là gì? Bạn biết những annotation nào?

**Trả lời mẫu:**
> TestNG và JUnit là các testing framework cho Java, dùng để tổ chức và chạy test: đánh dấu method nào là test, chạy code chuẩn bị và dọn dẹp trước sau mỗi test, cung cấp assertion và tạo báo cáo. Với TestNG, các annotation thường dùng là `@Test`, `@BeforeMethod` và `@AfterMethod` chạy trước và sau mỗi test, `@BeforeClass` và `@AfterClass` chạy một lần cho mỗi class. TestNG còn hỗ trợ DataProvider và file `testng.xml` để định nghĩa test suite.

**Ví dụ:**

| TestNG | JUnit 5 | Chạy khi nào |
|---|---|---|
| `@BeforeSuite` | — | Một lần trước toàn bộ suite |
| `@BeforeClass` | `@BeforeAll` | Một lần trước các test trong class |
| `@BeforeMethod` | `@BeforeEach` | Trước **mỗi** test |
| `@Test` | `@Test` | Method test |
| `@AfterMethod` | `@AfterEach` | Sau **mỗi** test |
| `@AfterClass` | `@AfterAll` | Một lần sau các test trong class |

```java
// base/BaseTest.java
public class BaseTest {
    protected WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        driver.get("https://qa.example.com/login");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
```

```xml
<!-- testng.xml -->
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="Regression Suite">
  <test name="Login Tests">
    <classes>
      <class name="tests.LoginTest"/>
    </classes>
  </test>
</suite>
```

**Điểm cần nhớ:**
- TestNG/JUnit: tổ chức test + setup/teardown + assertion + report.
- Nhớ: `@BeforeMethod`, `@Test`, `@AfterMethod`.

#### SE29. Test Report trong Automation là gì?

**Trả lời mẫu:**
> Test Report là báo cáo kết quả sau khi chạy automation test, gồm tổng số test, số pass, fail, skip, thời gian chạy và chi tiết lỗi của các test fail, có thể kèm screenshot lúc fail. Report giúp team nhanh chóng biết tình trạng chất lượng và phân tích nguyên nhân fail. TestNG tạo sẵn report HTML cơ bản trong thư mục `test-output`; ngoài ra có các thư viện report đẹp hơn như Extent Reports hoặc Allure.

**Điểm cần nhớ:**
- Report = tổng số test, pass/fail/skip, thời gian, lỗi chi tiết, screenshot.

#### SE30. Reusable Method là gì? Vì sao cần tái sử dụng code?

**Trả lời mẫu:**
> Reusable Method là method được viết một lần và dùng lại ở nhiều nơi, ví dụ hàm click có sẵn wait, hàm nhập text, hàm lấy text, hàm đọc cấu hình. Tái sử dụng code giúp tránh lặp code, khi cần thay đổi chỉ sửa một chỗ, giảm lỗi, code ngắn gọn và thống nhất. Em thường đặt các method dùng chung trong class `BasePage` để các page kế thừa.

**Ví dụ:**

```java
public class BasePage {
    protected WebDriver driver;
    protected WebDriverWait wait;

    public BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    protected void click(By locator) {
        wait.until(ExpectedConditions.elementToBeClickable(locator)).click();
    }

    protected void type(By locator, String text) {
        WebElement element = wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
        element.clear();
        element.sendKeys(text);
    }

    protected String getText(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator)).getText();
    }
}

public class LoginPage extends BasePage {
    private By usernameInput = By.id("username");
    private By passwordInput = By.id("password");
    private By loginButton   = By.id("login-btn");

    public LoginPage(WebDriver driver) {
        super(driver);   // gọi constructor của BasePage
    }

    public void login(String username, String password) {
        type(usernameInput, username);   // dùng lại method của BasePage, đã có sẵn wait
        type(passwordInput, password);
        click(loginButton);
    }
}
```

**Điểm cần nhớ:**
- Viết một lần, dùng nhiều nơi (nguyên tắc **DRY** — Don't Repeat Yourself).

#### SE31. Bạn tổ chức một Automation Project cơ bản như thế nào?

**Trả lời mẫu:**
> Em dùng Maven project. File `pom.xml` khai báo thư viện như selenium-java và testng. Trong thư mục test, em chia package: `base` chứa BaseTest để mở và đóng trình duyệt; `pages` chứa BasePage và các Page Object; `tests` chứa các class test; `utils` chứa các tiện ích như đọc cấu hình. Thư mục `resources` chứa file cấu hình và test data. File `testng.xml` dùng để định nghĩa test suite cần chạy.

**Ví dụ:**

```text
selenium-java-demo/
├── pom.xml                         # Khai báo thư viện (selenium-java, testng)
├── testng.xml                      # Định nghĩa test suite
└── src/
    └── test/
        ├── java/
        │   ├── base/
        │   │   └── BaseTest.java       # Mở/đóng trình duyệt
        │   ├── pages/
        │   │   ├── BasePage.java       # Reusable methods
        │   │   ├── LoginPage.java
        │   │   └── HomePage.java
        │   ├── tests/
        │   │   └── LoginTest.java      # Kịch bản test + assertion
        │   └── utils/
        │       └── ConfigReader.java   # Đọc config.properties
        └── resources/
            ├── config.properties       # baseUrl, browser, timeout
            └── testdata/
                └── login-data.json
```

```xml
<!-- pom.xml (phần dependencies) — dùng phiên bản ổn định mới nhất khi tạo project -->
<dependencies>
  <dependency>
    <groupId>org.seleniumhq.selenium</groupId>
    <artifactId>selenium-java</artifactId>
    <version>4.x.x</version>
  </dependency>
  <dependency>
    <groupId>org.testng</groupId>
    <artifactId>testng</artifactId>
    <version>7.x.x</version>
    <scope>test</scope>
  </dependency>
</dependencies>
```

**Điểm cần nhớ:**
- `base` / `pages` / `tests` / `utils` + `resources` (config, test data) + `pom.xml` + `testng.xml`.

---

## 8. API Testing — cURL, Hoppscotch, JMeter

### 8.1. API Fundamentals

#### API01. API là gì?

**Trả lời mẫu:**
> API (Application Programming Interface) là giao diện giúp các phần mềm hoặc các thành phần của hệ thống giao tiếp và trao đổi dữ liệu với nhau theo một quy tắc đã thống nhất. Ví dụ khi người dùng mở ứng dụng mua sắm, ứng dụng sẽ gọi API tới server để lấy danh sách sản phẩm và hiển thị lên màn hình.

**Giải thích:** Hình ảnh dễ nhớ — nhà hàng: **khách hàng** (client) gọi món qua **người phục vụ** (API), người phục vụ chuyển yêu cầu xuống **bếp** (server), sau đó mang món ăn (response) trở lại cho khách. Khách không cần biết bếp nấu như thế nào.

**Ví dụ:** Web và mobile app của cùng một hệ thống đều gọi chung API `GET /api/products` để lấy danh sách sản phẩm.

**Điểm cần nhớ:**
- API = cầu nối giao tiếp giữa các hệ thống/thành phần.

#### API02. API Testing là gì?

**Trả lời mẫu:**
> API Testing là kiểm tra trực tiếp các API ở tầng backend mà không cần thông qua giao diện người dùng. Tester gửi request tới API rồi kiểm tra response: status code, dữ liệu trả về, headers, thời gian phản hồi, cách xử lý lỗi, phân quyền và dữ liệu được lưu trong database.

**Giải thích:** API Testing kiểm tra phần "logic nghiệp vụ" của hệ thống. Các khía cạnh cần kiểm tra:

| Khía cạnh | Ví dụ |
|---|---|
| Functional | API trả về đúng dữ liệu, xử lý đúng nghiệp vụ |
| Validation | Từ chối dữ liệu không hợp lệ với status và message phù hợp |
| Security | Authentication, Authorization, không lộ dữ liệu nhạy cảm |
| Data | Dữ liệu được lưu đúng vào database |
| Performance cơ bản | Thời gian phản hồi chấp nhận được |

**Ví dụ:** Dùng Postman gửi `POST /api/login` với email và password, kiểm tra status `200`, response có `token`.

**Điểm cần nhớ:**
- API Testing = gửi request → kiểm tra response + dữ liệu, không cần UI.

#### API03. Vì sao cần API Testing khi đã có UI Testing?

**Trả lời mẫu:**
> API Testing giúp test sớm hơn vì có thể test ngay khi backend xong, chưa cần UI. API test chạy nhanh và ổn định hơn UI test, giúp phát hiện lỗi logic ở tầng backend và dễ khoanh vùng lỗi. Ngoài ra, có những lỗi UI che giấu: UI chặn dữ liệu sai nhưng nếu gọi thẳng API thì backend vẫn nhận — đây có thể là lỗi nghiêm trọng mà chỉ API Testing mới phát hiện được.

**Giải thích:**
- **Test sớm** (shift-left): backend xong là test được.
- **Nhanh, ổn định**: không phụ thuộc giao diện, ít thay đổi hơn UI.
- **Khoanh vùng lỗi**: biết lỗi ở frontend hay backend.
- **Phát hiện lỗi bị UI che giấu**: validation chỉ có ở UI mà không có ở backend.
- **Một API dùng cho nhiều client** (web, mobile) → test API một lần, lợi cho tất cả.
- **Dễ automation**.

**Ví dụ:** UI không cho nhập số lượng âm. Nhưng khi gọi `POST /api/orders` với `"quantity": -1` thì backend vẫn tạo đơn hàng và tổng tiền âm → bug nghiêm trọng.

**Điểm cần nhớ:**
- Sớm – Nhanh – Ổn định – Khoanh vùng lỗi – Phát hiện lỗi UI che giấu.

#### API04. Client và Server là gì?

**Trả lời mẫu:**
> Client là phía gửi yêu cầu, ví dụ trình duyệt web, mobile app hoặc Postman. Server là phía nhận yêu cầu, xử lý logic, làm việc với database và trả kết quả về cho client. Client và server giao tiếp với nhau qua giao thức HTTP bằng cơ chế request – response.

**Ví dụ:** Khi em bấm "Send" trong Postman, Postman đóng vai trò client gửi request tới server; server xử lý và trả về response hiển thị trong Postman.

```text
Client (Browser / App / Postman)  ── Request ──>  Server  ──>  Database
                                  <── Response ──
```

**Điểm cần nhớ:**
- Client gửi request; Server xử lý và trả response.

#### API05. Một Request và một Response gồm những thành phần nào?

**Trả lời mẫu:**
> Request gồm: HTTP Method như GET, POST; URL hay endpoint, có thể kèm path parameter và query parameter; Headers như Content-Type, Authorization; và Body chứa dữ liệu gửi lên, thường ở dạng JSON. Response gồm: Status Code như 200, 404; Headers; và Body chứa dữ liệu trả về.

**Giải thích:**

| Request | Response |
|---|---|
| Method | Status Code |
| URL (Endpoint + Params) | Headers |
| Headers | Body |
| Body (nếu có) | (Thời gian phản hồi — Postman hiển thị) |

**Ví dụ:**

```http
POST /api/v1/login HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "email": "an@gmail.com",
  "password": "Abc@1234"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "email": "an@gmail.com" }
}
```

**Điểm cần nhớ:**
- Request: **Method + URL + Headers + Body**.
- Response: **Status Code + Headers + Body**.

#### API06. REST API là gì?

**Trả lời mẫu:**
> REST API là kiểu thiết kế API dựa trên giao thức HTTP. Mỗi đối tượng dữ liệu được gọi là resource và được xác định bằng URL, ví dụ `/users`, `/orders`. Các hành động trên resource được thể hiện bằng HTTP method như GET để lấy, POST để tạo, PUT/PATCH để cập nhật, DELETE để xóa. REST API là stateless — mỗi request phải tự mang đủ thông tin như token, server không ghi nhớ trạng thái giữa các request. Dữ liệu thường ở dạng JSON.

**Ví dụ:**

| Hành động | Method + Endpoint |
|---|---|
| Lấy danh sách user | `GET /users` |
| Lấy user có id = 1 | `GET /users/1` |
| Tạo user mới | `POST /users` |
| Cập nhật toàn bộ user 1 | `PUT /users/1` |
| Cập nhật một phần user 1 | `PATCH /users/1` |
| Xóa user 1 | `DELETE /users/1` |

**Điểm cần nhớ:**
- Resource = URL (danh từ); Hành động = HTTP Method; **Stateless**; thường dùng **JSON**.

#### API07. Endpoint là gì?

**Trả lời mẫu:**
> Endpoint là địa chỉ URL cụ thể mà client gọi tới để truy cập một chức năng của API. Endpoint gồm base URL và path. Một endpoint kết hợp với một HTTP method tạo thành một API cụ thể, ví dụ `GET /api/v1/users/1` để lấy thông tin user có id bằng 1.

**Ví dụ:**

```text
https://api.example.com/api/v1/users/1
└──── Base URL ───────┘└─── Path ────┘
```

Cùng endpoint `/api/v1/users/1` nhưng `GET` là lấy thông tin, `DELETE` là xóa user.

**Điểm cần nhớ:**
- Endpoint = Base URL + Path. **Method + Endpoint** = một API cụ thể.

#### API08. API Contract là gì? Tester sử dụng nó như thế nào?

**Trả lời mẫu:**
> API Contract là bản thỏa thuận mô tả cách sử dụng API giữa bên cung cấp và bên sử dụng, gồm: endpoint, method, headers, request parameters, cấu trúc request body với trường bắt buộc và kiểu dữ liệu, các status code có thể trả về, cấu trúc response và định dạng lỗi. Thường được viết bằng Swagger/OpenAPI. Với tester, API Contract đóng vai trò như requirement để thiết kế test case; response sai so với contract, ví dụ thiếu field hay sai kiểu dữ liệu, là bug.

**Ví dụ:**

| Mục | Nội dung |
|---|---|
| Endpoint | `POST /api/v1/users` |
| Headers | `Content-Type: application/json`, `Authorization: Bearer <token>` |
| Request body | `fullName` (string, bắt buộc, 1–50 ký tự), `email` (string, bắt buộc, đúng định dạng, duy nhất), `phone` (string, không bắt buộc) |
| Response 201 | `{ "id": number, "fullName": string, "email": string, "createdAt": string }` |
| Response lỗi | `400` dữ liệu không hợp lệ, `401` thiếu token, `409` email đã tồn tại |

**Điểm cần nhớ:**
- API Contract (Swagger/OpenAPI) = "requirement" của API Testing.

### 8.2. HTTP Fundamentals

#### API09. Các HTTP Method phổ biến là gì? Khi nào dùng từng method?

**Trả lời mẫu:**
> GET dùng để lấy dữ liệu và không làm thay đổi dữ liệu trên server. POST dùng để tạo mới dữ liệu hoặc thực hiện một hành động như login. PUT dùng để cập nhật toàn bộ một resource. PATCH dùng để cập nhật một phần resource. DELETE dùng để xóa resource.

**Giải thích:**

| Method | Mục đích | Ví dụ | Có body? | Status thành công thường gặp |
|---|---|---|---|---|
| **GET** | Lấy dữ liệu | `GET /users/1` | Không | 200 |
| **POST** | Tạo mới / thực hiện hành động | `POST /users`, `POST /login` | Có | 201 (tạo mới), 200 |
| **PUT** | Cập nhật toàn bộ (thay thế) | `PUT /users/1` | Có | 200 hoặc 204 |
| **PATCH** | Cập nhật một phần | `PATCH /users/1` | Có | 200 hoặc 204 |
| **DELETE** | Xóa | `DELETE /users/1` | Thường không | 200 hoặc 204 |

**Ví dụ:** Lấy chi tiết sản phẩm → `GET /products/2`. Tạo đơn hàng → `POST /orders`. Đổi số điện thoại → `PATCH /users/2`. Hủy/xóa đơn hàng → `DELETE /orders/102` (hoặc tùy thiết kế API).

**Điểm cần nhớ:**
- GET = đọc; POST = tạo; PUT = thay toàn bộ; PATCH = sửa một phần; DELETE = xóa.

#### API10. PUT và PATCH khác nhau như thế nào?

**Trả lời mẫu:**
> PUT dùng để cập nhật **toàn bộ** resource — client gửi đầy đủ tất cả các trường, và những trường không gửi có thể bị ghi đè thành rỗng hoặc giá trị mặc định tùy cách API xử lý. PATCH dùng để cập nhật **một phần** — chỉ gửi những trường cần thay đổi, các trường khác giữ nguyên. Khi test PATCH, em luôn kiểm tra các trường không gửi lên không bị thay đổi.

**Ví dụ:** User 2 hiện có: `fullName = "Tran Thi Binh"`, `email = "binh@gmail.com"`, `phone = null`.

```http
PUT /api/users/2
{
  "fullName": "Tran Thi Binh",
  "email": "binh@gmail.com",
  "phone": "0902222222"
}
```

```http
PATCH /api/users/2
{
  "phone": "0902222222"
}
```

Cả hai đều đổi `phone`. Nhưng nếu gửi `PUT` mà chỉ có `phone`, API có thể trả lỗi `400` hoặc ghi đè `fullName`, `email` thành null — cần kiểm tra theo API Contract.

**Điểm cần nhớ:**
- PUT = thay thế **toàn bộ**. PATCH = sửa **một phần**.
- Test PATCH: trường không gửi phải **giữ nguyên**.

#### API11. Idempotent là gì? Method nào có tính Idempotent?

**Trả lời mẫu:**
> Idempotent nghĩa là gửi cùng một request một lần hay nhiều lần liên tiếp thì **trạng thái dữ liệu trên server** vẫn giống nhau. GET, PUT, DELETE có tính idempotent. POST không idempotent vì mỗi lần gọi có thể tạo thêm một bản ghi mới. PATCH không được đảm bảo idempotent, tùy cách API được thiết kế.

**Giải thích:**

| Method | Idempotent? | Lý do |
|---|---|---|
| GET | Có | Chỉ đọc, không thay đổi dữ liệu |
| PUT | Có | Gửi 1 lần hay 5 lần, kết quả cuối vẫn là dữ liệu đó |
| DELETE | Có | Xóa rồi thì gọi lại vẫn là "đã bị xóa" (lần 2 có thể trả 404, nhưng trạng thái server không đổi) |
| POST | Không | Mỗi lần gọi có thể tạo thêm 1 bản ghi |
| PATCH | Không đảm bảo | Ví dụ PATCH "tăng số lượng thêm 1" thì mỗi lần gọi kết quả khác nhau |

Idempotent nói về **trạng thái server**, không phải response giống hệt nhau.

**Ví dụ (ý tưởng test):** Double-click nút "Đặt hàng" → frontend có thể gửi `POST /orders` hai lần → kiểm tra hệ thống có tạo **2 đơn trùng** hay không.

**Điểm cần nhớ:**
- Idempotent: **GET, PUT, DELETE**. Không idempotent: **POST** (PATCH tùy thiết kế).

### 8.3. HTTP Status Codes

#### API12. HTTP Status Code chia thành những nhóm nào? Kể các status code phổ biến.

**Trả lời mẫu:**
> Status code chia thành 5 nhóm: 1xx là thông tin, 2xx là thành công, 3xx là chuyển hướng, 4xx là lỗi phía client — request sai hoặc không có quyền, và 5xx là lỗi phía server. Các mã phổ biến em hay gặp là 200, 201, 204, 400, 401, 403, 404, 409, 422 và 500.

**Giải thích:**

| Code | Ý nghĩa | Tình huống test ví dụ |
|---|---|---|
| **200 OK** | Request thành công, có dữ liệu trả về | `GET /users/1` với user tồn tại |
| **201 Created** | Tạo mới thành công | `POST /users` với dữ liệu hợp lệ |
| **204 No Content** | Thành công nhưng không có body | `DELETE /users/5` thành công |
| **400 Bad Request** | Request sai: thiếu trường, sai kiểu, JSON sai cú pháp | `POST /users` thiếu `email` |
| **401 Unauthorized** | Chưa xác thực: thiếu token, token sai hoặc hết hạn | Gọi `GET /users/1` không có token |
| **403 Forbidden** | Đã xác thực nhưng không có quyền | User thường gọi `DELETE /users/5` (API dành cho admin) |
| **404 Not Found** | Không tìm thấy resource hoặc endpoint | `GET /users/99999` |
| **409 Conflict** | Xung đột với trạng thái dữ liệu hiện tại | Đăng ký email đã tồn tại |
| **422 Unprocessable Content** | Đúng cú pháp nhưng dữ liệu không hợp lệ về mặt nghiệp vụ | `"age": -5`, ngày kết thúc trước ngày bắt đầu |
| **500 Internal Server Error** | Lỗi xảy ra phía server | Server gặp exception khi xử lý request |

**Lưu ý:** Mỗi dự án có quy ước riêng — nhiều API dùng `400` cho mọi lỗi validation thay vì `422`, hoặc `400` thay vì `409`. **Luôn kiểm tra theo API Contract của dự án.**

**Điểm cần nhớ:**
- 2xx thành công — 4xx lỗi client — 5xx lỗi server.

#### API13. 200, 201 và 204 khác nhau thế nào?

**Trả lời mẫu:**
> Cả ba đều là thành công. 200 OK là thành công chung, thường có dữ liệu trả về, dùng cho GET hoặc cập nhật. 201 Created là đã **tạo mới** thành công một resource, thường dùng cho POST và response thường chứa resource vừa tạo kèm id. 204 No Content là thành công nhưng **không có body**, thường dùng cho DELETE hoặc cập nhật mà không cần trả dữ liệu.

**Ví dụ:**
- `GET /products/1` → `200` + thông tin sản phẩm.
- `POST /products` → `201` + `{ "id": 6, "name": "..." }`.
- `DELETE /products/6` → `204`, body rỗng.

**Điểm cần nhớ:**
- 200 = OK chung; 201 = đã tạo mới; 204 = thành công, không có body.

#### API14. 400, 409 và 422 khác nhau thế nào?

**Trả lời mẫu:**
> 400 Bad Request là request không hợp lệ về mặt hình thức như JSON sai cú pháp, thiếu trường bắt buộc hoặc sai kiểu dữ liệu. 422 Unprocessable Content là request đúng cú pháp nhưng dữ liệu không thỏa mãn quy tắc nghiệp vụ, ví dụ tuổi âm. 409 Conflict là request xung đột với dữ liệu đang có, ví dụ tạo tài khoản với email đã tồn tại. Tuy nhiên mỗi dự án có thể quy ước khác nên em luôn đối chiếu với API Contract.

**Ví dụ:**

| Request | Status phù hợp |
|---|---|
| Body: `{ "email": "a@gmail.com", }` (JSON thừa dấu phẩy) | 400 |
| Body thiếu trường `email` bắt buộc | 400 |
| `"age": -5` (đúng kiểu số nhưng sai nghiệp vụ) | 422 (hoặc 400 tùy dự án) |
| Đăng ký với email đã tồn tại | 409 (hoặc 400 tùy dự án) |

**Điểm cần nhớ:**
- 400 = sai **hình thức**; 422 = sai **nghiệp vụ**; 409 = **xung đột** dữ liệu hiện có.

#### API15. 401 Unauthorized và 403 Forbidden khác nhau thế nào?

**Trả lời mẫu:**
> 401 là lỗi **xác thực** — server không biết bạn là ai, do không gửi token, token sai hoặc token đã hết hạn. 403 là lỗi **phân quyền** — server biết bạn là ai nhưng bạn không có quyền thực hiện hành động đó, ví dụ user thường gọi API dành cho admin.

**Giải thích:**
- **401** → *"Bạn là ai?"* → liên quan **Authentication**.
- **403** → *"Tôi biết bạn là ai, nhưng bạn không được phép."* → liên quan **Authorization**.

**Ví dụ:**
- Gọi `GET /api/users` không có header Authorization → `401`.
- Đăng nhập bằng tài khoản role USER, gọi `DELETE /api/users/3` (chỉ ADMIN được phép) → `403`.

**Điểm cần nhớ:**
- 401 = chưa xác thực. 403 = không có quyền.

#### API16. 404 và 500 có ý nghĩa gì? Khi nào 500 được xem là bug?

**Trả lời mẫu:**
> 404 Not Found nghĩa là không tìm thấy resource hoặc endpoint, ví dụ gọi user có id không tồn tại hoặc gõ sai đường dẫn API. 500 Internal Server Error nghĩa là server gặp lỗi khi xử lý request. Với em, 500 gần như luôn là bug cần báo cáo: nếu request hợp lệ thì server phải xử lý thành công, còn nếu request không hợp lệ thì server phải trả về lỗi 4xx với thông báo rõ ràng, không được trả 500.

**Ví dụ:**
- `GET /api/users/99999` (không tồn tại) → Expected `404`.
- `POST /api/users` với `"email": 12345` (sai kiểu) → Expected `400`. Nếu thực tế trả `500` → **bug**: server chưa validate dữ liệu đầu vào.

**Điểm cần nhớ:**
- 404 = không tìm thấy. 500 = lỗi server → gần như luôn là bug.
- Input sai phải trả **4xx**, không phải **500**.

### 8.4. Request và Response

#### API17. Headers là gì? Kể một số headers phổ biến.

**Trả lời mẫu:**
> Headers là các cặp key–value chứa thông tin bổ sung cho request hoặc response. Request headers phổ biến gồm Content-Type cho biết định dạng body gửi lên, Authorization chứa thông tin xác thực như Bearer token, và Accept cho biết định dạng client muốn nhận. Response headers phổ biến gồm Content-Type, Content-Length, Set-Cookie, Cache-Control.

**Giải thích:**

| Header | Loại | Ví dụ giá trị |
|---|---|---|
| `Content-Type` | Request/Response | `application/json` |
| `Authorization` | Request | `Bearer eyJhbGciOi...` |
| `Accept` | Request | `application/json` |
| `Content-Length` | Response | `256` |
| `Set-Cookie` | Response | `sessionId=abc123; HttpOnly` |
| `Cache-Control` | Response | `no-cache` |

**Ví dụ (ý tưởng test):**
- Không gửi header `Authorization` cho API cần đăng nhập → expected `401`.
- Response phải có `Content-Type: application/json`.

**Điểm cần nhớ:**
- Request quan trọng nhất: `Content-Type`, `Authorization`.

#### API18. Query Parameter và Path Parameter khác nhau thế nào?

**Trả lời mẫu:**
> Path Parameter là một phần của đường dẫn, dùng để xác định một resource cụ thể, ví dụ `/users/2` thì số 2 là id của user. Query Parameter nằm sau dấu chấm hỏi, dạng key=value nối với nhau bằng dấu &, dùng để lọc, sắp xếp hoặc phân trang, ví dụ `/products?category=Phone&page=1&limit=10`.

**Giải thích:**

| Tiêu chí | Path Parameter | Query Parameter |
|---|---|---|
| Vị trí | Trong path | Sau dấu `?` |
| Mục đích | Xác định resource cụ thể | Lọc, sắp xếp, tìm kiếm, phân trang |
| Ví dụ | `/users/2`, `/orders/101` | `/products?category=Phone&sort=price` |
| Bắt buộc | Thường bắt buộc | Thường không bắt buộc |

**Ví dụ (ý tưởng test):**
- Path: `/users/99999` (không tồn tại) → `404`; `/users/abc` (sai kiểu) → `400` hoặc `404` theo contract.
- Query: `page=0`, `limit=-1`, `limit=100000`, `sort=abc` (giá trị không hỗ trợ) → kiểm tra API xử lý hợp lý.

**Điểm cần nhớ:**
- Path = **xác định** resource. Query = **lọc/sắp xếp/phân trang**.

#### API19. Request Body là gì? JSON là gì?

**Trả lời mẫu:**
> Request Body là phần dữ liệu client gửi lên server, thường dùng với POST, PUT, PATCH. JSON là định dạng dữ liệu phổ biến nhất cho body, gồm các cặp key–value, hỗ trợ các kiểu dữ liệu: string, number, boolean, null, object và array. Khi test, em thử các trường hợp thiếu trường bắt buộc, sai kiểu dữ liệu, giá trị null, chuỗi rỗng và JSON sai cú pháp.

**Ví dụ:**

```json
{
  "fullName": "Nguyen Van An",
  "age": 25,
  "isActive": true,
  "phone": null,
  "address": {
    "city": "Nha Trang",
    "country": "Vietnam"
  },
  "roles": ["USER", "EDITOR"]
}
```

| Kiểu | Ví dụ trong JSON |
|---|---|
| string | `"fullName": "Nguyen Van An"` |
| number | `"age": 25` |
| boolean | `"isActive": true` |
| null | `"phone": null` |
| object | `"address": { ... }` |
| array | `"roles": [ ... ]` |

**Ý tưởng test với body:** thiếu trường bắt buộc, sai kiểu (`"age": "abc"`), `null`, chuỗi rỗng `""`, thêm trường lạ, JSON sai cú pháp (thiếu dấu ngoặc, thừa dấu phẩy).

**Điểm cần nhớ:**
- JSON có 6 kiểu: string, number, boolean, null, object, array.

#### API20. Khi nhận được Response, bạn kiểm tra những gì?

**Trả lời mẫu:**
> Em kiểm tra status code có đúng không; cấu trúc response body có đủ các trường và đúng kiểu dữ liệu theo API Contract không; giá trị dữ liệu có đúng với input và database không; với trường hợp lỗi thì message có rõ ràng không. Em cũng kiểm tra response headers như Content-Type, thời gian phản hồi, và đảm bảo không trả về thông tin nhạy cảm như password hay chi tiết lỗi hệ thống.

**Giải thích:** Checklist kiểm tra response:

| # | Kiểm tra |
|---|---|
| 1 | Status code đúng |
| 2 | Cấu trúc body: đủ field, đúng kiểu dữ liệu |
| 3 | Giá trị đúng (so với input, database) |
| 4 | Error message rõ ràng, đúng field bị lỗi |
| 5 | Headers: `Content-Type` đúng |
| 6 | Response time chấp nhận được |
| 7 | Không lộ dữ liệu nhạy cảm (password, token người khác, stack trace) |

**Ví dụ:** `GET /users/2` trả `200` nhưng body có trường `"password": "123456"` → bug bảo mật dù status đúng.

**Điểm cần nhớ:**
- Status đúng **chưa đủ** — phải kiểm tra body, headers, thời gian và bảo mật.

#### API21. Authentication và Authorization khác nhau thế nào?

**Trả lời mẫu:**
> Authentication là **xác thực** — kiểm tra bạn là ai, ví dụ đăng nhập bằng email và password để nhận token. Authorization là **phân quyền** — kiểm tra bạn được phép làm gì, ví dụ chỉ admin mới được xóa user. Authentication diễn ra trước, Authorization diễn ra sau. Lỗi authentication thường trả 401, lỗi authorization thường trả 403.

**Giải thích:**

| | Authentication | Authorization |
|---|---|---|
| Câu hỏi | Bạn là ai? | Bạn được làm gì? |
| Ví dụ | Login, gửi token | Role ADMIN / USER |
| Thứ tự | Trước | Sau |
| Lỗi thường gặp | 401 | 403 |

**Ví dụ:** Nhân viên dùng thẻ để vào tòa nhà (Authentication), nhưng chỉ được vào những phòng mà thẻ có quyền (Authorization).

**Điểm cần nhớ:**
- Authentication = **Who are you?** → 401. Authorization = **What can you do?** → 403.

#### API22. Bearer Token là gì? Bạn test API có Bearer Token như thế nào?

**Trả lời mẫu:**
> Bearer Token là chuỗi token mà server cấp cho client sau khi đăng nhập thành công. Với các API cần xác thực, client gửi token trong header theo dạng `Authorization: Bearer <token>`. Chữ "Bearer" có nghĩa là ai mang token này thì được truy cập, nên token cần được bảo mật. Token thường có thời hạn. Khi test, em kiểm tra các trường hợp không có token, token sai, token hết hạn và token của user này truy cập dữ liệu của user khác.

**Ví dụ:**

```http
GET /api/users/1 HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

| Test case | Expected |
|---|---|
| Token hợp lệ | 200 |
| Không gửi token | 401 |
| Token sai / bị sửa | 401 |
| Token hết hạn | 401 |
| Token sau khi logout | 401 (nếu requirement yêu cầu vô hiệu hóa token khi logout) |
| Token của user A xem dữ liệu riêng của user B | 403 hoặc 404 theo thiết kế |

**Điểm cần nhớ:**
- Header: `Authorization: Bearer <token>`.
- Test: có token / không token / token sai / token hết hạn / sai chủ sở hữu.

### 8.5. Công cụ: cURL, Hoppscotch, JMeter

#### API23. cURL là gì? Viết một lệnh cURL gọi API và đọc response như thế nào?

**Trả lời mẫu:**
> cURL là công cụ dòng lệnh để gửi request HTTP. Một lệnh cURL gồm URL, method với `-X`, header với `-H`, body với `-d`; thêm `-i` để in cả status và headers của response, hoặc `-v` để xem chi tiết toàn bộ quá trình gửi nhận. cURL rất tiện để đính kèm vào bug report vì dev chỉ cần copy và chạy lại đúng request; em cũng có thể copy một request từ tab Network của DevTools dưới dạng cURL.

**Ví dụ:**

```bash
curl -i -X POST "https://api.example.com/api/v1/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "an@gmail.com", "password": "Abc@1234"}'
```

```http
HTTP/1.1 200 OK
Content-Type: application/json
Set-Cookie: sessionId=abc123; Path=/; HttpOnly

{"token": "eyJhbGciOi...", "user": {"id": 1, "email": "an@gmail.com"}}
```

```bash
# Gọi API cần đăng nhập bằng Bearer Token
curl -i "https://api.example.com/api/v1/users/1" \
  -H "Authorization: Bearer eyJhbGciOi..."
```

| Tùy chọn | Ý nghĩa |
|---|---|
| `-X` | Method: GET, POST, PUT, PATCH, DELETE |
| `-H` | Thêm header |
| `-d` | Body của request |
| `-i` | In status line và headers của response |
| `-v` | In chi tiết request và response (debug) |
| `-b` / `-c` | Gửi cookie / lưu cookie vào file |

**Giải thích:** Trên Windows nên chạy bằng Git Bash; trong Windows PowerShell gõ `curl.exe`, vì `curl` ở đó là tên gọi tắt của lệnh `Invoke-WebRequest`.

**Điểm cần nhớ:**
- `-X` method · `-H` header · `-d` body · `-i` xem status + headers.
- "Copy as cURL" từ DevTools để đính kèm bug report.

#### API24. Cookie là gì? Khác gì Bearer Token, và bạn test cookie như thế nào?

**Trả lời mẫu:**
> Cookie là dữ liệu nhỏ server gửi về qua header `Set-Cookie`; trình duyệt lưu lại và tự gửi kèm trong header `Cookie` ở các request sau — thường dùng để giữ phiên đăng nhập (session). Với Bearer Token, client phải tự gắn token vào header Authorization. Khi test cookie, em kiểm tra: sau khi đăng nhập có Set-Cookie đúng không; các thuộc tính bảo mật như HttpOnly, Secure, thời hạn; request không có cookie hoặc cookie hết hạn thì phải trả 401 hoặc chuyển về trang đăng nhập; và sau khi logout, cookie cũ không còn dùng được.

**Ví dụ:**

```bash
# Đăng nhập và lưu cookie vào file, rồi dùng lại cho request sau
curl -c cookies.txt -X POST "https://api.example.com/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "an@gmail.com", "password": "Abc@1234"}'

curl -b cookies.txt "https://api.example.com/api/v1/profile"

# Gửi cookie trực tiếp
curl -b "sessionId=abc123" "https://api.example.com/api/v1/profile"
```

| Thuộc tính cookie | Ý nghĩa |
|---|---|
| `HttpOnly` | JavaScript không đọc được cookie → giảm rủi ro bị đánh cắp qua XSS |
| `Secure` | Chỉ gửi qua HTTPS |
| `Expires` / `Max-Age` | Thời hạn của cookie |
| `SameSite` | Hạn chế gửi cookie từ trang khác (chống CSRF) |

| | Cookie (session) | Bearer Token |
|---|---|---|
| Cách gửi | Trình duyệt tự gửi header `Cookie` | Client tự thêm `Authorization: Bearer ...` |
| Thường dùng | Web truyền thống | REST API, mobile app |

**Điểm cần nhớ:**
- Server gửi **`Set-Cookie`**, client gửi lại **`Cookie`**.
- Test: có cookie đúng, thuộc tính bảo mật, không cookie/hết hạn → 401, logout → cookie cũ vô hiệu.

#### API25. Hoppscotch là gì? So với Postman có gì giống và khác?

**Trả lời mẫu:**
> Hoppscotch là công cụ mã nguồn mở để test API, dùng ngay trên trình duyệt tại hoppscotch.io hoặc cài bản desktop. Cách dùng giống Postman: tạo request với method, URL, params, headers, body; lưu vào Collection; dùng Environment để quản lý biến cho từng môi trường; viết script chạy trước và sau request để kiểm tra response; và chạy cả Collection bằng Runner. Điểm khác cần nhớ: biến trong Hoppscotch viết dạng `<<baseUrl>>` thay vì `{{baseUrl}}` như Postman. Em đã dùng Postman trong dự án nên làm quen với Hoppscotch khá nhanh.

**Ví dụ:**

```text
Environment "QA":  baseUrl = https://qa-api.example.com
                   token   = (lưu tự động sau khi gọi API login)

Request:  GET <<baseUrl>>/api/v1/users/1
Header:   Authorization: Bearer <<token>>
```

| | Postman | Hoppscotch |
|---|---|---|
| Mã nguồn | Đóng | Mở |
| Cách dùng | Ứng dụng desktop, web | Trên trình duyệt, có bản desktop và CLI |
| Cú pháp biến | `{{biến}}` | `<<biến>>` |
| Script | `pm.*` | `pw.*`; bản mới có thêm `hopp.*` (thử nghiệm) và hỗ trợ `pm.*` để tương thích Postman |
| Chạy cả collection | Collection Runner | Runner ("Run Collection"), CLI `hopp test` |

**Điểm cần nhớ:**
- Request → Collection → Environment → Script → Runner, giống Postman.
- Biến Hoppscotch: **`<<biến>>`**.

#### API26. Trong Hoppscotch, bạn viết script kiểm tra response và lưu token như thế nào?

**Trả lời mẫu:**
> Hoppscotch có hai loại script viết bằng JavaScript: Pre-request Script chạy trước khi gửi request, dùng để chuẩn bị dữ liệu như sinh email không trùng; và Tests chạy sau khi nhận response, dùng để kiểm tra kết quả. Em dùng `pw.test` để đặt tên cho từng kiểm tra, `pw.expect` để so sánh — ví dụ status bằng 200, một trường trong body có đúng kiểu — và `pw.env.set` để lưu token vào biến môi trường cho các request sau dùng bằng `<<token>>`. Phiên bản mới có thêm namespace `hopp` đang ở dạng thử nghiệm và hỗ trợ cú pháp `pm` của Postman.

**Ví dụ:**

```javascript
// Pre-request Script: tạo email không trùng cho API đăng ký
pw.env.set("randomEmail", "user_" + Date.now() + "@test.com");
```

```javascript
// Tests của request Login
pw.test("Status code is 200", () => {
  pw.expect(pw.response.status).toBe(200);
});

pw.test("Response has a token", () => {
  pw.expect(pw.response.body.token).toBeType("string");
});

// Lưu token cho các request sau: Authorization: Bearer <<token>>
pw.env.set("token", pw.response.body.token);
```

```javascript
// Cú pháp mới với namespace hopp (đang thử nghiệm)
hopp.test("Status is 2xx", () => {
  hopp.expect(hopp.response.statusCode).toBeLevel2xx();
});
```

| Câu lệnh | Ý nghĩa |
|---|---|
| `pw.test("tên", () => {...})` | Định nghĩa một kiểm tra có tên |
| `pw.expect(a).toBe(b)` | a phải bằng b |
| `pw.expect(status).toBeLevel2xx()` | Status thuộc nhóm 2xx |
| `pw.expect(x).toBeType("string")` | x phải có kiểu string |
| `pw.response.status` / `.body` / `.headers` | Status, body (đã là JSON), headers của response |
| `pw.env.set("tên", giá_trị)` / `pw.env.get("tên")` | Lưu / đọc biến môi trường |

**Điểm cần nhớ:**
- Pre-request Script chạy **trước**, Tests chạy **sau**.
- `pw.test` + `pw.expect(...).toBe(...)`; lưu biến bằng **`pw.env.set`**, dùng lại bằng **`<<token>>`**.

#### API27. Bạn thiết kế test case cho một API như thế nào? Cho ví dụ.

**Trả lời mẫu:**
> Em đọc API contract để nắm endpoint, method, tham số, body, quyền truy cập và các mã lỗi, rồi chia test case theo nhóm: positive với dữ liệu hợp lệ; validation cho từng trường — bắt buộc, kiểu dữ liệu, định dạng, độ dài theo BVA; authentication và authorization; dữ liệu không tồn tại hoặc bị trùng; và kiểm tra database sau khi gọi. Mỗi test case ghi rõ request gửi đi, status code mong đợi, nội dung response mong đợi và dữ liệu cần kiểm tra nếu có.

**Ví dụ:** `POST /api/v1/products` — `name` bắt buộc, 1–100 ký tự, không trùng; `price` > 0; chỉ ADMIN được tạo.

| ID | Title | Request | Expected |
|---|---|---|---|
| TC_API_01 | Tạo sản phẩm hợp lệ | Token ADMIN, `{"name": "Mouse M2", "price": 300000}` | 201, body có `id`; DB có bản ghi mới |
| TC_API_02 | Thiếu `name` | `{"price": 300000}` | 400, message chỉ ra trường `name` |
| TC_API_03 | `name` 100 ký tự (biên) | `name` dài 100 ký tự | 201 |
| TC_API_04 | `name` 101 ký tự | `name` dài 101 ký tự | 400 |
| TC_API_05 | `price` = 0 | `"price": 0` | 400 hoặc 422 |
| TC_API_06 | `price` sai kiểu | `"price": "abc"` | 400 |
| TC_API_07 | Tên sản phẩm đã tồn tại | `"name": "Mouse M1"` | 409, DB không có bản ghi mới |
| TC_API_08 | Không có token | Không gửi Authorization | 401 |
| TC_API_09 | Token của role USER | Token USER | 403 |

**Điểm cần nhớ:**
- Nhóm: **Positive → Validation (EP/BVA) → Auth → Không tồn tại/Trùng → Verify DB**.
- Mỗi test case có **Request + Expected status + Expected body/DB**.

#### API28. JMeter là gì? Một Test Plan trong JMeter gồm những thành phần nào?

**Trả lời mẫu:**
> Apache JMeter là công cụ mã nguồn mở viết bằng Java, chủ yếu dùng cho performance testing nhưng cũng dùng tốt để gọi và kiểm tra API. Một Test Plan gồm: Thread Group — số user ảo và số lần lặp; Sampler — request cần gửi, với API là HTTP Request; Config Element — cấu hình dùng chung như HTTP Request Defaults, HTTP Header Manager, HTTP Cookie Manager, CSV Data Set Config; Post-Processor — xử lý sau request, ví dụ JSON Extractor lấy token từ response; Assertion — kiểm tra kết quả; và Listener — hiển thị kết quả như View Results Tree, Summary Report.

**Ví dụ:**

```text
Test Plan
└── Thread Group (Users: 1, Loop Count: 1)
    ├── HTTP Request Defaults (Protocol: https, Server: api.example.com)
    ├── HTTP Header Manager (Content-Type: application/json)
    ├── HTTP Cookie Manager
    ├── HTTP Request: POST /api/v1/login
    │   ├── JSON Extractor: token = $.token
    │   └── Response Assertion: Response Code = 200
    ├── HTTP Request: GET /api/v1/users/1
    │   ├── HTTP Header Manager: Authorization = Bearer ${token}
    │   └── JSON Assertion: $.email = an@gmail.com
    ├── View Results Tree
    └── Summary Report
```

**Điểm cần nhớ:**
- **Thread Group → HTTP Request → Config → Extractor → Assertion → Listener**.
- Biến trong JMeter viết dạng **`${token}`**.

#### API29. Trong JMeter, làm sao chạy API với nhiều bộ dữ liệu từ file CSV và kiểm tra kết quả?

**Trả lời mẫu:**
> Em dùng CSV Data Set Config: trỏ tới file CSV, khai báo tên biến cho từng cột; mỗi vòng lặp JMeter đọc một dòng, và trong request em dùng `${tên_biến}`. Để lấy dữ liệu từ response như token hay id, em dùng JSON Extractor với JSON Path, ví dụ `$.token`, rồi dùng lại `${token}` ở request sau. Để kiểm tra, em thêm Response Assertion cho status code hoặc nội dung, hay JSON Assertion cho giá trị một trường. Với các case mong đợi lỗi 4xx, em tick "Ignore Status" trong Response Assertion, vì mặc định JMeter tự đánh fail các response 4xx và 5xx.

**Ví dụ:** File `login_data.csv`:

```text
email,password,expected_code
an@gmail.com,Abc@1234,200
an@gmail.com,WrongPass,401
,Abc@1234,400
```

```text
Thread Group:        Loop Count = 3 (bằng số dòng dữ liệu)

CSV Data Set Config
  Filename:          login_data.csv
  Variable Names:    email,password,expected_code
  Ignore first line: True   (dòng đầu là tiêu đề)

HTTP Request: POST /api/v1/login
  Body Data:         {"email": "${email}", "password": "${password}"}

Response Assertion
  Field to Test:     Response Code
  Pattern:           ${expected_code}
  Ignore Status:     ✓
```

**Điểm cần nhớ:**
- **CSV Data Set Config** → biến `${...}`; **JSON Extractor** lấy dữ liệu từ response; **Assertion** kiểm tra.
- Case mong đợi 4xx: tick **Ignore Status**.

#### API30. Chạy JMeter và xem report như thế nào?

**Trả lời mẫu:**
> Khi tạo và debug script, em chạy bằng giao diện và xem View Results Tree để thấy từng request, response và kết quả assertion. Khi chạy thật, nhất là với nhiều user, nên chạy ở chế độ không giao diện (non-GUI) bằng dòng lệnh để đỡ tốn tài nguyên, lưu kết quả ra file `.jtl` và tạo HTML Dashboard Report. Report cho biết số request, tỉ lệ lỗi, thời gian phản hồi trung bình, các mốc phần trăm như 90th percentile, và throughput — số request mỗi giây.

**Ví dụ:**

```bash
jmeter -n -t login_test.jmx -l results.jtl -e -o report/
```

| Tùy chọn | Ý nghĩa |
|---|---|
| `-n` | Chạy không giao diện (non-GUI) |
| `-t` | File Test Plan (`.jmx`) |
| `-l` | File lưu kết quả (`.jtl`) |
| `-e` | Tạo HTML report sau khi chạy |
| `-o` | Thư mục chứa report (phải trống hoặc chưa tồn tại) |

| Chỉ số | Ý nghĩa |
|---|---|
| Samples | Số request đã gửi |
| Error % | Tỉ lệ request lỗi |
| Average | Thời gian phản hồi trung bình (ms) |
| 90th percentile | 90% request phản hồi nhanh hơn mốc này |
| Throughput | Số request xử lý mỗi giây |

**Điểm cần nhớ:**
- Debug bằng GUI + **View Results Tree**; chạy thật bằng **non-GUI** `jmeter -n -t ... -l ... -e -o ...`.
- Đọc report: **Error %, Average, 90th percentile, Throughput**.

### 8.6. API Test Scenarios

#### API31. Bạn test API Login như thế nào?

**Trả lời mẫu:**
> Em test theo các nhóm. Positive: đăng nhập đúng email và password thì trả 200 kèm token, và token dùng được cho các API khác. Negative: sai password, email không tồn tại thì trả 401 với thông báo chung, không tiết lộ email có tồn tại hay không. Validation: thiếu trường, để trống, sai định dạng email thì trả 400. Ngoài ra em kiểm tra tài khoản bị khóa hoặc chưa kích hoạt, khóa tài khoản khi nhập sai nhiều lần nếu có rule, response không chứa password và thời gian phản hồi.

**Ví dụ:** `POST /api/v1/login`

| # | Test case | Expected |
|---|---|---|
| 1 | Email + password đúng | 200, có `token` |
| 2 | Dùng token vừa nhận gọi API khác | 200 |
| 3 | Sai password | 401, message chung "Invalid email or password" |
| 4 | Email không tồn tại | 401, message giống case 3 |
| 5 | Thiếu trường `password` | 400 |
| 6 | Email và password để trống | 400 |
| 7 | Email sai định dạng `abc@` | 400 hoặc 422 |
| 8 | Tài khoản bị khóa / chưa kích hoạt | Theo requirement (ví dụ 403 + message rõ ràng) |
| 9 | Sai password nhiều lần liên tiếp | Khóa tài khoản theo rule (nếu có) |
| 10 | Response | Không chứa `password` |
| 11 | Response time | Trong ngưỡng cho phép |

**Điểm cần nhớ:**
- Positive → Negative → Validation → Trạng thái tài khoản → Bảo mật.
- Message lỗi không nên tiết lộ "email không tồn tại".

#### API32. Bạn test API Register như thế nào?

**Trả lời mẫu:**
> Với case hợp lệ, em kiểm tra API trả 201, response chứa thông tin user vừa tạo, database có đúng một bản ghi mới và password được mã hóa. Với case không hợp lệ, em kiểm tra email đã tồn tại thì trả 409 hoặc 400, thiếu trường bắt buộc, sai định dạng email hoặc số điện thoại, password không đạt quy tắc, độ dài vượt giới hạn. Em cũng thử gửi thêm trường như `"role": "ADMIN"` để đảm bảo người dùng không thể tự tạo tài khoản admin.

**Ví dụ:** `POST /api/v1/register`

| # | Test case | Expected |
|---|---|---|
| 1 | Dữ liệu hợp lệ | 201, DB có 1 bản ghi, password đã hash |
| 2 | Email đã tồn tại | 409 (hoặc 400), không tạo bản ghi mới |
| 3 | Email trùng nhưng khác chữ hoa/thường (`An@Gmail.com`) | Theo requirement (thường vẫn coi là trùng) |
| 4 | Thiếu `email` / `password` | 400 |
| 5 | Email, số điện thoại sai định dạng | 400 hoặc 422 |
| 6 | Password 7 ký tự / 8 ký tự (nếu min = 8) | 400 / 201 |
| 7 | `fullName` 51 ký tự (nếu max = 50) | 400 |
| 8 | `fullName` tiếng Việt có dấu "Nguyễn Văn Ân" | 201, lưu đúng, không lỗi font |
| 9 | Gửi thêm `"role": "ADMIN"` | Tài khoản vẫn là USER |
| 10 | Mọi case lỗi | Database **không** có bản ghi mới |

**Điểm cần nhớ:**
- Kiểm tra cả **response** và **database**; với case lỗi phải đảm bảo **không tạo dữ liệu**.

#### API33. Bạn test API Get User như thế nào?

**Trả lời mẫu:**
> Với id hợp lệ, em kiểm tra trả 200 và dữ liệu khớp với database. Với id không tồn tại thì trả 404, id sai kiểu như chữ cái thì trả 400 hoặc 404 theo contract. Em kiểm tra không có token thì trả 401, user này xem thông tin riêng của user khác thì bị chặn với 403, còn admin thì xem được. Ngoài ra em kiểm tra response không chứa thông tin nhạy cảm như password. Nếu là API lấy danh sách thì em kiểm tra thêm phân trang, lọc và sắp xếp.

**Ví dụ:** `GET /api/v1/users/{id}`

| # | Test case | Expected |
|---|---|---|
| 1 | id tồn tại, token hợp lệ | 200, dữ liệu khớp DB |
| 2 | id không tồn tại (99999) | 404 |
| 3 | id sai kiểu (`abc`) | 400 hoặc 404 theo contract |
| 4 | Không có token | 401 |
| 5 | User A xem thông tin riêng của user B | 403 (hoặc 404) |
| 6 | Admin xem user bất kỳ | 200 |
| 7 | Response | Không chứa `password` |
| 8 | API danh sách: `?page=1&limit=10` | Đúng 10 bản ghi, đúng trang |

**Điểm cần nhớ:**
- Dữ liệu đúng + id không tồn tại + sai kiểu + không token + sai quyền + bảo mật.

#### API34. Bạn test API tạo mới dữ liệu như thế nào?

**Trả lời mẫu:**
> Với dữ liệu hợp lệ, em kiểm tra API trả 201, response chứa id của bản ghi vừa tạo. Sau đó em gọi API Get bằng id đó và query database để xác nhận dữ liệu được lưu đúng, kể cả giá trị mặc định và thời gian tạo. Với dữ liệu không hợp lệ như thiếu trường, sai kiểu, vượt giới hạn, trùng giá trị duy nhất, em kiểm tra trả lỗi đúng và không có dữ liệu được tạo. Em cũng kiểm tra phân quyền và việc gửi trùng request liên tiếp.

**Ví dụ:** `POST /api/v1/products`

```text
1. POST hợp lệ → 201, response có "id": 6
2. GET /api/v1/products/6 → 200, dữ liệu khớp request
3. SQL: SELECT * FROM products WHERE id = 6; → dữ liệu đúng
4. Thiếu "name" → 400, DB không có bản ghi mới
5. "price": -100 → 400/422
6. User không có quyền tạo sản phẩm → 403
7. Gửi cùng request 2 lần liên tiếp → kiểm tra có tạo trùng không (theo requirement)
```

**Điểm cần nhớ:**
- Tạo → **GET lại** → **query DB**. Case lỗi → **không tạo dữ liệu**.

#### API35. Bạn test API cập nhật dữ liệu như thế nào?

**Trả lời mẫu:**
> Em cập nhật với dữ liệu hợp lệ và kiểm tra trả 200 hoặc 204, sau đó GET lại và query database để xác nhận dữ liệu mới, đồng thời updated_at thay đổi. Với PATCH, em kiểm tra các trường không gửi vẫn giữ nguyên. Em test các trường hợp id không tồn tại trả 404, dữ liệu không hợp lệ trả 400 và dữ liệu cũ không bị thay đổi, không có quyền trả 403. Em cũng thử sửa các trường chỉ đọc như id, created_at để đảm bảo không bị thay đổi.

**Ví dụ:** `PATCH /api/v1/users/2` với body `{ "phone": "0902222222" }`

| # | Test case | Expected |
|---|---|---|
| 1 | Cập nhật `phone` hợp lệ | 200, GET lại thấy phone mới |
| 2 | Các trường không gửi | `fullName`, `email` giữ nguyên |
| 3 | `updated_at` | Được cập nhật |
| 4 | id không tồn tại | 404 |
| 5 | `phone` sai định dạng | 400, phone cũ **không đổi** |
| 6 | Sửa thông tin của user khác (không có quyền) | 403 |
| 7 | Gửi `"id": 999` hoặc `"createdAt"` trong body | Bị bỏ qua hoặc bị từ chối, không thay đổi |

**Điểm cần nhớ:**
- Dữ liệu mới đúng + trường khác giữ nguyên + case lỗi **không làm hỏng dữ liệu cũ**.

#### API36. Bạn test API xóa dữ liệu như thế nào?

**Trả lời mẫu:**
> Em xóa một bản ghi hợp lệ và kiểm tra trả 200 hoặc 204. Sau đó em GET lại bản ghi đó và kỳ vọng 404, query database để kiểm tra bản ghi đã bị xóa hẳn hay được đánh dấu soft delete theo thiết kế. Em gọi DELETE lần thứ hai để xem API xử lý thế nào, thường là 404. Em test id không tồn tại, không có quyền thì trả 403, và kiểm tra dữ liệu liên quan được xử lý đúng theo requirement.

**Ví dụ:** `DELETE /api/v1/products/6`

```text
1. DELETE hợp lệ → 200/204
2. GET /api/v1/products/6 → 404
3. SQL: kiểm tra hard delete (không còn bản ghi) hoặc soft delete (is_deleted = true)
4. DELETE lại lần 2 → 404 (trạng thái server không đổi — idempotent)
5. DELETE id không tồn tại → 404
6. User không có quyền → 403
7. Sản phẩm đang nằm trong đơn hàng → xử lý theo requirement (chặn xóa hoặc soft delete)
8. Danh sách sản phẩm không còn hiển thị sản phẩm đã xóa
```

**Điểm cần nhớ:**
- Xóa → GET lại 404 → kiểm tra DB (hard/soft) → xóa lại → phân quyền → dữ liệu liên quan.

#### API37. API trả về 200 nhưng dữ liệu sai, bạn xử lý thế nào?

**Trả lời mẫu:**
> Đầu tiên em xác nhận lại expected theo requirement hoặc API Contract để chắc chắn đó thực sự là sai. Sau đó em kiểm tra lại request: đúng môi trường, đúng token của user, đúng tham số. Tiếp theo em query database để khoanh vùng: nếu database đúng mà response sai thì lỗi ở tầng API trả dữ liệu; nếu database đã sai thì lỗi ở bước lưu hoặc xử lý dữ liệu. Em reproduce lại vài lần với dữ liệu khác, rồi log bug kèm request, response, kết quả SQL và mức độ ảnh hưởng.

**Giải thích:**

```text
1. Xác nhận expected (Requirement / API Contract)
2. Kiểm tra request (môi trường, token, tham số, test data)
3. Đối chiếu Database:
   - DB đúng, Response sai → lỗi ở API (mapping, xử lý dữ liệu trả về)
   - DB sai               → lỗi khi lưu / xử lý nghiệp vụ
4. Reproduce, thử dữ liệu khác để khoanh vùng
5. Log bug: request, response, SQL result, expected, actual
```

**Ví dụ:** `GET /orders/101` trả `200` nhưng `totalAmount = 0`. Database có `total_amount = 20000000` → lỗi ở tầng API → log bug cho backend kèm response và kết quả SQL.

**Điểm cần nhớ:**
- **Status 200 không có nghĩa là Pass** — luôn kiểm tra body.

#### API38. Khi API trả về 500, Tester cần làm gì?

**Trả lời mẫu:**
> Em kiểm tra lại request có hợp lệ không. Nếu request không hợp lệ mà server trả 500 thì vẫn là bug, vì server phải trả lỗi 4xx với thông báo rõ ràng. Em reproduce lại và ghi lại thời điểm chính xác để dev tra log server, đồng thời kiểm tra môi trường có đang ổn định không. Sau đó em thu thập evidence gồm request hoặc cURL, response, thời điểm, môi trường, tài khoản, rồi log bug với mức độ phù hợp và báo dev sớm nếu ảnh hưởng luồng chính.

**Giải thích:**

```text
1. Kiểm tra request hợp lệ hay không
   → Input sai mà trả 500 = vẫn là bug (đúng ra phải 4xx)
2. Reproduce, ghi lại TIMESTAMP chính xác
3. Kiểm tra môi trường (đang deploy? DB có vấn đề? API khác có bình thường?)
4. Thu thập evidence: cURL, response, thời điểm, environment, account
5. Log bug, đánh giá severity, báo dev; nhờ dev kiểm tra server log
6. Sau khi fix: retest + test các input tương tự
```

**Ví dụ:** `POST /api/orders` với `"quantity": "abc"` trả `500`, body chứa stack trace → 2 vấn đề: (1) thiếu validation (đúng ra phải `400`); (2) lộ thông tin hệ thống qua stack trace.

**Điểm cần nhớ:**
- 500 gần như luôn là bug. Ghi lại **timestamp** để dev tra log. Không tự đoán nguyên nhân.

#### API39. Làm thế nào kiểm tra API có lưu dữ liệu đúng vào Database không?

**Trả lời mẫu:**
> Sau khi gọi API thành công, em lấy id hoặc giá trị định danh từ response, rồi query database với điều kiện đó. Em so sánh từng trường trong database với dữ liệu trong request và response, kiểm tra các giá trị hệ thống tự sinh như id, trạng thái mặc định, created_at, và các bảng liên quan nếu có. Với các case API trả lỗi, em query để chắc chắn không có dữ liệu rác nào được lưu.

**Ví dụ:**

```text
Request : POST /api/v1/users  { "fullName": "Le Thi Hoa", "email": "hoa.test@gmail.com" }
Response: 201  { "id": 15, ... }
```

```sql
SELECT id, full_name, email, status, created_at
FROM users
WHERE id = 15;
-- Expected: full_name = 'Le Thi Hoa', email = 'hoa.test@gmail.com',
--           status = giá trị mặc định theo requirement, created_at = thời điểm gọi API

-- Case lỗi (email trùng → 409): đảm bảo không có bản ghi trùng
SELECT COUNT(*) FROM users WHERE email = 'hoa.test@gmail.com';  -- Expected: 1
```

**Điểm cần nhớ:**
- Lấy id từ response → query DB → so sánh từng field → kiểm tra cả case lỗi.

#### API40. Bạn kiểm tra API Validation như thế nào?

**Trả lời mẫu:**
> Em dựa vào API Contract để liệt kê quy tắc của từng trường: bắt buộc hay không, kiểu dữ liệu, định dạng, độ dài, khoảng giá trị, giá trị cho phép, tính duy nhất. Với mỗi quy tắc em áp dụng EP và BVA để tạo dữ liệu hợp lệ và không hợp lệ. Với dữ liệu không hợp lệ, em kiểm tra API trả đúng status 400 hoặc 422, message rõ ràng chỉ đúng trường bị lỗi, và không có dữ liệu được lưu vào database.

**Ví dụ:** Trường `age` — số nguyên, bắt buộc, từ 18 đến 60:

| Input | Loại | Expected |
|---|---|---|
| `25` | Valid | 201 |
| `18`, `60` | Biên hợp lệ | 201 |
| `17`, `61` | Biên không hợp lệ | 400/422 |
| `-1` | Số âm | 400/422 |
| `25.5` | Số thập phân | 400 |
| `"abc"` | Sai kiểu | 400 |
| `null` | Null | 400 |
| (không gửi trường `age`) | Thiếu trường | 400 |

**Các loại validation cần nghĩ tới:** Required, Data type, Format (email, phone, date), Length, Range, Enum (giá trị cho phép), Unique, Business rule (ví dụ `endDate` ≥ `startDate`).

**Điểm cần nhớ:**
- Validation phải có ở **backend**, không chỉ ở UI.
- Lỗi validation → status 4xx + message rõ ràng + **không lưu DB**.

#### API41. Bạn kiểm tra Authentication và Authorization của API như thế nào?

**Trả lời mẫu:**
> Với Authentication, em kiểm tra gọi API khi không có token, token sai định dạng, token bị sửa, token hết hạn và token sau khi logout — các trường hợp này đều phải trả 401. Với Authorization, em chuẩn bị tài khoản cho từng role như admin, user, lập bảng role và API được phép, rồi dùng token của từng role gọi các API. Role không có quyền phải nhận 403. Em cũng thử đổi id trên URL để xem user này có truy cập, sửa hoặc xóa được dữ liệu của user khác không.

**Ví dụ:** Ma trận phân quyền:

| API | ADMIN | USER |
|---|---|---|
| `GET /users/{id-của-chính-mình}` | 200 | 200 |
| `GET /users/{id-người-khác}` | 200 | 403 |
| `DELETE /users/{id}` | 200/204 | 403 |
| `GET /admin/reports` | 200 | 403 |

```text
Authentication:
- Không có token                 → 401
- Token sai / bị sửa             → 401
- Token hết hạn                  → 401
- "Token abc" thay vì "Bearer abc" → 401

Authorization:
- USER gọi API của ADMIN         → 403
- User A đổi id trên URL để xem/sửa/xóa dữ liệu của user B → 403 (hoặc 404)
```

**Điểm cần nhớ:**
- Authentication → **401**. Authorization → **403**.
- Lập **ma trận role × API**; thử **đổi id** trên URL.

---

## 9. Git

### 9.1. Khái niệm & lệnh cơ bản

#### GIT01. Git là gì? Git và GitHub khác nhau thế nào? Vì sao tester cần Git?

**Trả lời mẫu:**
> Git là hệ thống quản lý phiên bản phân tán: lưu lại lịch sử thay đổi của code, cho phép nhiều người cùng làm việc, quay lại phiên bản cũ và làm việc trên nhiều nhánh song song. GitHub là dịch vụ lưu trữ repository Git trên mạng, có thêm Pull Request, review code, quản lý issue; GitLab và Bitbucket là các dịch vụ tương tự. Tester cần Git để quản lý code automation, test data, cấu hình; làm việc chung với team qua nhánh và Pull Request; và lấy code mới nhất về để chạy test.

**Điểm cần nhớ:**
- **Git** = công cụ quản lý phiên bản; **GitHub** = nơi lưu repository + cộng tác.

#### GIT02. Working Directory, Staging Area và Repository là gì?

**Trả lời mẫu:**
> Working Directory là thư mục chứa các file em đang sửa. Staging Area là vùng chuẩn bị — những thay đổi đã chọn bằng `git add` để đưa vào commit tiếp theo. Local Repository là nơi lưu lịch sử các commit trên máy, sau khi chạy `git commit`. Remote Repository là bản trên server như GitHub, đồng bộ bằng `git push` và `git pull`.

**Ví dụ:**

```text
Working Directory --git add--> Staging Area --git commit--> Local Repository --git push--> Remote (GitHub)
        ^                                                                                      |
        └--------------------------------------- git pull -------------------------------------┘
```

**Điểm cần nhớ:**
- Luồng cơ bản: **add → commit → push**.

#### GIT03. Bạn dùng những lệnh Git cơ bản nào?

**Trả lời mẫu:**
> Các lệnh em dùng thường xuyên: `git clone` để lấy repository về máy; `git status` xem file nào thay đổi; `git add` đưa thay đổi vào staging; `git commit -m` tạo commit kèm mô tả; `git push` đẩy lên remote; `git pull` lấy code mới về; `git log` xem lịch sử; `git diff` xem chi tiết thay đổi; `git branch` và `git switch` để xem, tạo và chuyển nhánh.

**Ví dụ:**

```bash
git clone https://github.com/team/automation-tests.git
cd automation-tests
git switch -c feature/login-tests          # tạo và chuyển sang nhánh mới
# ... viết code ...
git status
git add src/test/java/tests/LoginTest.java
git commit -m "Add login tests with invalid data"
git push -u origin feature/login-tests
```

**Điểm cần nhớ:**
- `clone` · `status` · `add` · `commit` · `push` · `pull` · `log` · `diff` · `switch`.

#### GIT04. Branch là gì? Quy trình làm việc với nhánh và Pull Request như thế nào?

**Trả lời mẫu:**
> Branch là một nhánh phát triển độc lập, giúp làm việc mới mà không ảnh hưởng nhánh chính. Quy trình thường gặp: từ nhánh main tạo nhánh mới cho từng việc, ví dụ `feature/login-tests`; commit và push nhánh đó lên; tạo Pull Request để đồng đội review; sửa theo góp ý; khi được approve thì merge vào main. Trước khi tạo Pull Request, em cập nhật code mới nhất của main để xử lý conflict sớm và chạy lại test.

**Điểm cần nhớ:**
- Mỗi việc **một nhánh** → push → **Pull Request** → review → merge.
- Không commit trực tiếp lên main.

### 9.2. Đồng bộ, conflict & khôi phục

#### GIT05. `git pull` và `git fetch` khác nhau thế nào?

**Trả lời mẫu:**
> `git fetch` chỉ tải các thay đổi mới từ remote về máy nhưng chưa gộp vào nhánh đang làm, nên an toàn để xem trước có gì thay đổi. `git pull` bằng `git fetch` cộng `git merge`: tải về và gộp luôn vào nhánh hiện tại, có thể phát sinh conflict.

**Ví dụ:**

```bash
git fetch origin
git log main..origin/main --oneline     # xem các commit mới có trên remote
git pull origin main                    # tải về và gộp vào nhánh hiện tại
```

**Điểm cần nhớ:**
- **pull = fetch + merge**.

#### GIT06. Merge conflict là gì? Bạn xử lý thế nào?

**Trả lời mẫu:**
> Merge conflict xảy ra khi hai nhánh cùng sửa một đoạn trong cùng một file, Git không tự quyết định được nên giữ bản nào. Git đánh dấu đoạn xung đột bằng các ký hiệu `<<<<<<<`, `=======`, `>>>>>>>`. Em mở file, đọc cả hai phần, trao đổi với người sửa phần kia nếu cần, giữ lại nội dung đúng, xóa các ký hiệu đánh dấu, rồi `git add` và commit. Sau đó em chạy lại test để chắc mọi thứ vẫn hoạt động.

**Ví dụ:**

```text
<<<<<<< HEAD
    private By loginButton = By.id("login-btn");
=======
    private By loginButton = By.cssSelector("button[type='submit']");
>>>>>>> feature/update-locators
```

→ Giữ locator đúng với giao diện hiện tại, xóa các dòng đánh dấu, rồi:

```bash
git add src/test/java/pages/LoginPage.java
git commit -m "Resolve conflict in LoginPage locators"
```

**Điểm cần nhớ:**
- Đọc 2 phần → chọn nội dung đúng → xóa ký hiệu → **add → commit → chạy lại test**.

#### GIT07. File `.gitignore` dùng để làm gì? Những gì không nên commit?

**Trả lời mẫu:**
> `.gitignore` liệt kê những file và thư mục Git sẽ bỏ qua, không đưa vào repository. Với automation project, em không commit: thư mục build như `target/`, kết quả chạy như `test-output/`, screenshot, report; file cấu hình của IDE như `.idea/`; và tuyệt đối không commit thông tin nhạy cảm như mật khẩu, token, file `.env`. Nếu lỡ commit mật khẩu thì phải đổi mật khẩu ngay, vì xóa trong commit sau thì nó vẫn còn trong lịch sử.

**Ví dụ:**

```text
# .gitignore
target/
test-output/
screenshots/
*.log
.idea/
*.iml
.env
```

**Điểm cần nhớ:**
- Không commit: **build, report, file IDE, mật khẩu/token**.

#### GIT08. `git revert`, `git reset` và `git stash` dùng khi nào?

**Trả lời mẫu:**
> `git revert` tạo một commit mới đảo ngược thay đổi của một commit cũ, lịch sử vẫn giữ nguyên nên an toàn với nhánh đã push và dùng chung. `git reset` đưa nhánh về một commit trước đó: `--soft` giữ lại thay đổi trong staging, `--hard` xóa luôn thay đổi — chỉ nên dùng với commit chưa push. `git stash` cất tạm các thay đổi chưa commit để chuyển sang làm việc khác, sau đó lấy lại bằng `git stash pop`.

**Ví dụ:**

```bash
git revert a1b2c3d          # đảo ngược một commit đã push — an toàn
git reset --soft HEAD~1     # bỏ commit cuối (chưa push), giữ lại thay đổi
git stash                   # cất tạm thay đổi đang làm
git switch main             # chuyển nhánh xử lý việc gấp
git switch -                # quay lại nhánh trước
git stash pop               # lấy lại thay đổi đã cất
```

**Điểm cần nhớ:**
- Đã push → **revert**; chưa push → có thể **reset**. `reset --hard` làm **mất** thay đổi.

---

## 10. Situation-Based Questions

### 10.1. Tình huống trong quy trình Testing

#### SI01. Nếu Requirement không rõ ràng, bạn sẽ làm gì?

**Trả lời mẫu:**
> Em không tự đoán. Đầu tiên em đọc lại các tài liệu liên quan như user story, acceptance criteria, mockup và các chức năng tương tự để chắc chắn mình không bỏ sót thông tin. Nếu vẫn chưa rõ, em ghi lại câu hỏi cụ thể, kèm ví dụ hoặc cách hiểu của em, rồi hỏi BA hoặc PO. Câu trả lời được ghi nhận lại trên Jira hoặc Q&A log để cả team cùng nắm. Trong lúc chờ, em viết test case cho phần đã rõ và đánh dấu pending phần chưa rõ.

**Giải thích:** Tự đoán requirement dễ dẫn đến test sai, log bug sai hoặc bỏ sót bug. Câu hỏi cụ thể kèm ví dụ giúp BA trả lời nhanh hơn.

**Ví dụ:** Requirement: *"Hệ thống hiển thị thông báo khi nhập sai mật khẩu."* → Câu hỏi: *"Nội dung thông báo là gì? Sau bao nhiêu lần sai thì khóa tài khoản? Khóa trong bao lâu?"*

**Điểm cần nhớ:**
- **Không đoán** → đọc lại tài liệu → hỏi BA/PO cụ thể → **ghi nhận bằng văn bản** → làm phần đã rõ trước.

#### SI02. Nếu Developer không đồng ý với Bug Report của bạn, bạn xử lý như thế nào?

**Trả lời mẫu:**
> Em giữ thái độ bình tĩnh và khách quan. Đầu tiên em kiểm tra lại: reproduce lại bug và đối chiếu với requirement, acceptance criteria. Nếu em đúng, em bổ sung thêm bằng chứng như video, log, dữ liệu, môi trường, và trao đổi trực tiếp hoặc demo cho dev xem. Nếu hai bên hiểu requirement khác nhau, em nhờ BA hoặc PO xác nhận. Nếu em sai, em cập nhật lại bug và rút kinh nghiệm. Mục tiêu chung là chất lượng sản phẩm, không phải ai đúng ai sai.

**Giải thích:** Lý do dev thường không đồng ý: không reproduce được (khác môi trường, dữ liệu), cho rằng đúng theo thiết kế, hoặc requirement chưa rõ.

**Điểm cần nhớ:**
- Kiểm tra lại → Bằng chứng → Trao đổi trực tiếp → Nhờ BA/PO khi cần → Tôn trọng kết quả.

#### SI03. Nếu phát hiện Bug ngay trước Release, bạn sẽ làm gì?

**Trả lời mẫu:**
> Em reproduce ngay để xác nhận bug, sau đó đánh giá mức độ ảnh hưởng: có thuộc luồng chính không, ảnh hưởng bao nhiêu người dùng, có cách khắc phục tạm thời không. Em log bug đầy đủ và báo ngay cho Test Lead, PM và dev, không im lặng và cũng không tự quyết định thay team. Em cung cấp đầy đủ thông tin để PO, PM quyết định fix ngay hay release kèm known issue. Nếu bug được fix, em retest và chạy regression nhanh cho các phần liên quan.

**Giải thích:** Tester cung cấp thông tin về rủi ro; **quyết định release thuộc về PO/PM**. Sau release nên xem lại vì sao bug được phát hiện muộn.

**Điểm cần nhớ:**
- Xác nhận → Đánh giá ảnh hưởng → **Báo ngay** → Team quyết định → Retest + Regression.

#### SI04. Nếu không đủ thời gian Test toàn bộ chức năng, bạn ưu tiên như thế nào?

**Trả lời mẫu:**
> Em ưu tiên theo rủi ro. Đầu tiên em chạy smoke test để đảm bảo các chức năng chính hoạt động. Sau đó em ưu tiên các chức năng quan trọng về business, được nhiều người dùng, vừa thay đổi, hay có nhiều bug trước đây, và các test case có priority cao, luồng chính trước, case phụ sau. Quan trọng là em báo sớm cho Test Lead về phần không kịp test để team biết rủi ro, và ghi rõ phạm vi chưa test trong báo cáo, không âm thầm bỏ qua.

**Giải thích:**

| Ưu tiên cao | Ưu tiên thấp hơn |
|---|---|
| Chức năng cốt lõi (login, thanh toán) | Chức năng ít dùng |
| Phần mới thay đổi | Phần ổn định, không thay đổi |
| Module từng nhiều bug | Module ít bug |
| Luồng chính (happy path) | Case hiếm gặp |

**Điểm cần nhớ:**
- **Risk-based**: Smoke → Business critical → Mới thay đổi → Hay lỗi.
- **Minh bạch rủi ro**: báo sớm phần chưa test được.

#### SI05. Nếu Test Case Pass nhưng User vẫn gặp lỗi, bạn xử lý như thế nào?

**Trả lời mẫu:**
> Em thu thập thông tin từ người dùng: các bước thực hiện, trình duyệt, thiết bị, tài khoản, dữ liệu, thời điểm và ảnh chụp màn hình. Sau đó em cố gắng reproduce trong điều kiện giống người dùng nhất và so sánh với điều kiện lúc em test để tìm điểm khác biệt như dữ liệu, quyền, trình duyệt hay phiên bản. Nếu reproduce được thì em log bug. Em cũng xem lại vì sao test case không phát hiện được lỗi để bổ sung test case vào bộ regression.

**Giải thích:** Test case pass chỉ chứng minh **những trường hợp đã test** hoạt động — đúng với nguyên tắc *"Testing shows the presence of defects, not their absence"*.

**Ví dụ:** Em test với tài khoản có 5 đơn hàng → pass. Người dùng có 1.000 đơn hàng → trang lịch sử bị lỗi tải → bổ sung test case với dữ liệu lớn.

**Điểm cần nhớ:**
- Thu thập thông tin → Reproduce → Tìm khác biệt → Log bug → **Bổ sung test case**.

#### SI06. Nếu API Pass nhưng UI hiển thị sai dữ liệu, bạn kiểm tra thế nào?

**Trả lời mẫu:**
> Khi API trả đúng, em khoanh vùng lỗi ở phía frontend. Em mở DevTools, tab Network để xem request mà UI thực sự gửi đi có đúng endpoint, tham số, tài khoản không, và response UI nhận được có giống khi em test bằng Postman không. Nếu UI nhận đúng dữ liệu mà hiển thị sai thì lỗi ở phần frontend xử lý hoặc hiển thị, ví dụ định dạng ngày, tiền tệ, múi giờ. Em cũng kiểm tra cache bằng cách tải lại trang, xem tab Console có lỗi không. Sau đó em log bug cho frontend kèm screenshot UI và response trong tab Network.

**Giải thích:**

```text
DevTools → Network:
- Request UI gửi có giống request trong Postman?  (endpoint, params, token)
  → Khác: lỗi frontend gọi sai API
- Response UI nhận có đúng?
  → Đúng mà hiển thị sai: lỗi frontend render/format
DevTools → Console: có lỗi JavaScript không?
Cache: tải lại trang không dùng cache (Ctrl + Shift + R)
```

**Điểm cần nhớ:**
- API đúng → lỗi frontend. Công cụ chính: **DevTools (Network, Console)**.

#### SI07. Nếu dữ liệu UI, API và Database không khớp nhau, bạn sẽ kiểm tra từ đâu?

**Trả lời mẫu:**
> Em kiểm tra theo luồng dữ liệu, bắt đầu từ nguồn gốc là Database. Thứ nhất, dữ liệu trong Database có đúng với dữ liệu nhập và business rule không. Thứ hai, API response có khớp với Database không. Thứ ba, UI có hiển thị đúng như API trả về không. Chỗ đầu tiên bị lệch chính là nơi có lỗi. Em cũng kiểm tra các yếu tố khác như có đang cùng môi trường không, cache, múi giờ, hoặc dữ liệu được xử lý trễ.

**Giải thích:**

| Database | API | UI | Lỗi nằm ở |
|---|---|---|---|
| Sai | — | — | Bước lưu/xử lý dữ liệu (backend) hoặc dữ liệu test bị sai |
| Đúng | Sai | — | API lấy hoặc trả dữ liệu (backend) |
| Đúng | Đúng | Sai | Frontend hiển thị |

**Ví dụ:** User đổi số điện thoại, UI vẫn hiển thị số cũ. Database đã cập nhật số mới, nhưng API `GET /users/2` trả số cũ → lỗi ở API (có thể do cache) → log bug cho backend kèm response và kết quả SQL.

**Điểm cần nhớ:**
- **DB → API → UI**: chỗ **đầu tiên lệch** là nơi có lỗi.

#### SI08. Nếu được giao Test một chức năng mới nhưng chưa có Test Case, bạn sẽ bắt đầu như thế nào?

**Trả lời mẫu:**
> Em bắt đầu bằng việc đọc requirement, user story, acceptance criteria và design để hiểu chức năng. Những điểm chưa rõ em hỏi BA, PO hoặc dev. Sau đó em liệt kê các test scenario, áp dụng các kỹ thuật như EP, BVA, Decision Table để viết test case gồm positive, negative, boundary, và xác định cần kiểm tra thêm API hay Database không. Em chuẩn bị test data, nhờ lead hoặc đồng nghiệp review test case, rồi mới thực thi. Nếu thời gian gấp, em có thể kết hợp exploratory testing trong lúc hoàn thiện test case.

**Giải thích:**

```text
Đọc requirement → Hỏi điểm chưa rõ → Liệt kê scenario
→ Áp dụng kỹ thuật thiết kế → Viết test case (UI / API / DB)
→ Chuẩn bị test data → Review → Thực thi
```

**Điểm cần nhớ:**
- **Requirement → Scenario → Test Case → Review → Execute.**

#### SI09. Nếu bạn gặp một bug nhưng không reproduce lại được, bạn làm gì?

**Trả lời mẫu:**
> Em ghi lại ngay tất cả thông tin lúc gặp lỗi: thời điểm, môi trường, tài khoản, dữ liệu, các bước đã làm, screenshot, video và log ở Console, Network nếu có. Sau đó em thử lại với các biến thể khác nhau như dữ liệu khác, trình duyệt khác, thao tác nhanh hoặc chậm, tài khoản có quyền khác. Nếu vẫn không reproduce được, em vẫn log bug kèm tần suất xuất hiện và đầy đủ evidence, hoặc trao đổi trước với dev, nhờ dev kiểm tra log server theo thời điểm đã ghi lại.

**Giải thích:** Thói quen tốt: khi thấy hiện tượng lạ, **chụp/quay màn hình ngay** và ghi lại thời điểm.

**Điểm cần nhớ:**
- Ghi lại thông tin ngay → Thử biến thể → Log bug kèm **tần suất** (ví dụ 1/10 lần) và **timestamp**.

#### SI10. Nếu một bug bạn bỏ sót bị phát hiện trên Production, bạn xử lý thế nào?

**Trả lời mẫu:**
> Em nhận trách nhiệm và không đổ lỗi. Trước tiên em hỗ trợ team xử lý nhanh: reproduce, cung cấp thông tin để dev sửa, retest bản sửa lỗi. Sau đó em phân tích vì sao bị bỏ sót: thiếu test case, khác dữ liệu, khác môi trường, hiểu sai requirement hay thiếu thời gian. Cuối cùng em đưa ra hành động cải thiện như bổ sung test case vào bộ regression, cập nhật checklist và chia sẻ với team để tránh lặp lại.

**Điểm cần nhớ:**
- **Nhận trách nhiệm** → Hỗ trợ fix → Phân tích nguyên nhân → **Cải thiện** (bổ sung test case, checklist).

#### SI11. Dev báo đã fix bug nhưng bạn retest vẫn thấy lỗi. Bạn làm gì?

**Trả lời mẫu:**
> Trước tiên em kiểm tra mình đang test trên đúng build có chứa bản fix chưa, và xóa cache trình duyệt. Sau đó em retest đúng các bước trong bug. Nếu vẫn lỗi, em chuyển bug sang Reopen, comment rõ build version, các bước, kèm evidence mới. Nếu lỗi cũ đã hết nhưng phát sinh lỗi khác, em log bug mới và liên kết với bug cũ, thay vì reopen.

**Điểm cần nhớ:**
- Kiểm tra **đúng build** + xóa cache → Retest → Còn lỗi cũ: **Reopen** / Lỗi mới: **log bug mới** và liên kết.

### 10.2. Tình huống Automation — Wait và xử lý lỗi

#### SI12. Nếu Automation Test bị Fail nhưng Manual Test vẫn Pass, bạn xử lý thế nào?

**Trả lời mẫu:**
> Em không vội kết luận mà phân tích nguyên nhân. Em đọc thông báo lỗi, stack trace và screenshot lúc fail, rồi xác định thuộc nhóm nào: do script — như locator thay đổi, thiếu wait, test data hết hạn, expected result cũ; do môi trường — như server chậm, phiên bản trình duyệt; hay là bug thật chỉ xuất hiện khi thao tác nhanh. Em chạy lại và debug từng bước để so sánh với các bước manual. Nếu lỗi do script thì em sửa script; nếu là bug thật thì em log bug.

**Giải thích:**

| Nhóm nguyên nhân | Ví dụ |
|---|---|
| Script | Locator đổi, thiếu wait, test data đã bị dùng, assertion dùng expected cũ |
| Môi trường | Server chậm, môi trường đang deploy, phiên bản trình duyệt/driver |
| Bug thật | Lỗi chỉ xảy ra khi thao tác nhanh mà người thao tác tay không gặp |

**Điểm cần nhớ:**
- **Phân tích trước, kết luận sau.** Không "chạy lại đến khi pass" rồi bỏ qua.

#### SI13. Nếu Automation Script không ổn định (lúc pass lúc fail), bạn tìm nguyên nhân ra sao?

**Trả lời mẫu:**
> Script lúc pass lúc fail gọi là flaky test. Em chạy lại nhiều lần để tìm quy luật, xem log và screenshot những lần fail, chạy riêng từng test để kiểm tra test có phụ thuộc nhau không. Các nguyên nhân thường gặp là dùng Thread.sleep hoặc thiếu wait, locator không ổn định, test phụ thuộc dữ liệu của test khác, dữ liệu dùng chung bị thay đổi, môi trường chậm hoặc popup xuất hiện bất ngờ. Cách khắc phục là dùng Explicit Wait theo điều kiện, chọn locator ổn định, mỗi test độc lập và tự chuẩn bị dữ liệu riêng.

**Giải thích:**

| Nguyên nhân | Cách khắc phục |
|---|---|
| `Thread.sleep()`, thiếu wait | Explicit Wait theo điều kiện |
| Locator không ổn định (absolute XPath, id động) | Dùng id, `data-testid`, CSS ngắn gọn |
| Test phụ thuộc nhau | Mỗi test độc lập, có setup/teardown riêng |
| Dữ liệu dùng chung bị thay đổi | Mỗi test tạo dữ liệu riêng (ví dụ email có timestamp) |
| Popup, animation bất ngờ | Xử lý popup, chờ animation kết thúc |

**Điểm cần nhớ:**
- Flaky thường do **wait, locator, phụ thuộc giữa các test, dữ liệu**.
- Cách xử lý từng lỗi cụ thể: xem SI14–SI27.

#### SI14. Script báo `NoSuchElementException` nhưng kiểm tra trên DevTools vẫn thấy element và locator đúng. Bạn xử lý thế nào?

**Trả lời mẫu:**
> Locator đúng mà vẫn không tìm thấy thường là do **thời điểm** hoặc **ngữ cảnh**. Về thời điểm: element chỉ được tạo ra sau khi trang gọi API, nhưng script tìm ngay lập tức nên chưa có — em thay bằng Explicit Wait chờ element hiển thị. Về ngữ cảnh: element nằm trong iframe hoặc ở tab mới thì phải switch vào trước. Em cũng xem screenshot lúc fail để chắc bước trước đó đã thành công, ví dụ đăng nhập thất bại thì trang Dashboard sẽ không bao giờ xuất hiện.

**Giải thích:**

| Nguyên nhân | Dấu hiệu | Cách xử lý |
|---|---|---|
| Element tải chậm (gọi API, render bằng JavaScript) | Debug từng bước thì pass, chạy liền một mạch thì fail | Explicit Wait `visibilityOfElementLocated` |
| Element nằm trong `<iframe>` | Trên DevTools, element nằm bên trong thẻ `iframe` | `frameToBeAvailableAndSwitchToIt` |
| Element ở tab/cửa sổ mới | Click link mở ra tab mới | Chờ đủ số cửa sổ rồi `switchTo().window()` |
| Bước trước bị lỗi | Screenshot cho thấy vẫn ở trang cũ hoặc có thông báo lỗi | Sửa bước trước hoặc log bug |

**Ví dụ:**

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

// 1. Element xuất hiện sau khi trang gọi API
WebElement result = wait.until(
        ExpectedConditions.visibilityOfElementLocated(By.cssSelector(".search-result")));

// 2. Element nằm trong iframe
wait.until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(By.id("payment-frame")));
driver.findElement(By.id("card-number")).sendKeys("4111111111111111");
driver.switchTo().defaultContent();

// 3. Element ở tab mới: chờ đủ 2 cửa sổ rồi mới switch
wait.until(ExpectedConditions.numberOfWindowsToBe(2));
```

**Điểm cần nhớ:**
- Locator đúng mà không thấy → kiểm tra **thời điểm** (wait) và **ngữ cảnh** (iframe, tab mới).
- Luôn xem **screenshot lúc fail** trước khi sửa script.

#### SI15. Script click nút "Thanh toán" thì báo `ElementClickInterceptedException`. Bạn xử lý thế nào?

**Trả lời mẫu:**
> Lỗi này nghĩa là element đã có trên trang nhưng đang bị một phần tử khác che, nên cú click rơi vào phần tử kia. Em đọc thông báo lỗi — Selenium ghi rõ phần tử nào sẽ nhận click, thường là lớp loading, popup, banner cookie hoặc header cố định. Nếu là loading, em chờ loading biến mất rồi chờ nút có thể click. Nếu là popup hay banner, em đóng nó trước. Nếu nút bị header che, em cuộn nút vào giữa màn hình. Em chỉ dùng JavaScript click khi thật cần, vì cách này bỏ qua hành vi thật của người dùng và có thể che mất bug.

**Giải thích:** Thông báo lỗi thường có dạng:

```text
element click intercepted: Element <button id="pay-btn"> is not clickable at point (640, 520).
Other element would receive the click: <div class="loading-overlay">
```

Phần `Other element would receive the click` cho biết phần tử nào đang che. Lưu ý: `elementToBeClickable` chỉ kiểm tra element **hiển thị** và **enabled**, không kiểm tra có bị che hay không — vì vậy phải chờ lớp loading biến mất trước.

**Ví dụ:**

```java
// Chờ lớp loading biến mất, rồi chờ nút có thể click
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".loading-overlay")));
wait.until(ExpectedConditions.elementToBeClickable(By.id("pay-btn"))).click();

// Nút bị header cố định che: cuộn nút vào giữa màn hình rồi click
WebElement payButton = driver.findElement(By.id("pay-btn"));
((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({block: 'center'});", payButton);
wait.until(ExpectedConditions.elementToBeClickable(payButton)).click();
```

**Điểm cần nhớ:**
- Đọc phần **"Other element would receive the click"** để biết thứ đang che.
- Chờ loading **biến mất** → chờ nút **clickable** → click. JavaScript click là phương án cuối cùng.

#### SI16. Script báo `ElementNotInteractableException` khi nhập liệu hoặc click. Bạn xử lý thế nào?

**Trả lời mẫu:**
> Lỗi này nghĩa là Selenium tìm thấy element trong DOM nhưng không thao tác được, vì element đang bị ẩn, chưa hiển thị hoặc bị khóa. Em kiểm tra ba khả năng. Thứ nhất, locator khớp nhiều element và phần tử đầu tiên là bản bị ẩn — ví dụ trang có cả menu cho desktop và menu cho mobile — em sửa locator để chỉ khớp element đang hiển thị. Thứ hai, element nằm trong menu hoặc dropdown chưa mở — em thao tác mở menu trước. Thứ ba, element chỉ hiện ra hoặc được enable sau một bước khác — em dùng Explicit Wait chờ element visible hoặc clickable.

**Ví dụ:**

```java
// Kiểm tra locator đang khớp bao nhiêu element và element nào đang hiển thị
List<WebElement> buttons = driver.findElements(By.cssSelector(".btn-logout"));
System.out.println("Số element khớp: " + buttons.size());
for (WebElement button : buttons) {
    System.out.println(button.isDisplayed());
}

// Mở menu tài khoản trước, rồi chờ nút Logout trong menu hiển thị
driver.findElement(By.id("account-menu")).click();
wait.until(ExpectedConditions.visibilityOfElementLocated(
        By.cssSelector("#account-dropdown .btn-logout"))).click();
```

**Điểm cần nhớ:**
- **Presence** (có trong DOM) ≠ **visibility** (đang hiển thị) ≠ **clickable** (hiển thị + enabled).
- Locator khớp **nhiều element** là nguyên nhân hay gặp → kiểm tra bằng `findElements(...).size()` hoặc DevTools.

#### SI17. Script báo `StaleElementReferenceException` sau khi tìm kiếm hoặc lọc dữ liệu. Nguyên nhân và cách xử lý?

**Trả lời mẫu:**
> Lỗi này xảy ra khi script giữ tham chiếu tới một element cũ, nhưng trang đã tải lại hoặc vẽ lại phần đó, nên element cũ không còn gắn với DOM. Ví dụ em lấy dòng đầu tiên của bảng, sau đó bấm tìm kiếm, bảng được tải lại và dòng cũ trở thành "stale". Cách xử lý là tìm lại element sau mỗi thao tác làm thay đổi trang và không giữ WebElement quá lâu — trong Page Object em lưu `By` locator thay vì WebElement. Khi cần, em chờ element cũ biến mất bằng `stalenessOf` rồi mới tìm element mới.

**Ví dụ:**

```java
WebElement firstRow = driver.findElement(By.cssSelector("#result-table tbody tr"));

driver.findElement(By.id("keyword")).sendKeys("Phone");
driver.findElement(By.id("search-btn")).click();

// Bảng được tải lại → firstRow cũ đã "stale"
wait.until(ExpectedConditions.stalenessOf(firstRow));

// Tìm lại element mới rồi mới kiểm tra
WebElement newFirstRow = wait.until(
        ExpectedConditions.visibilityOfElementLocated(By.cssSelector("#result-table tbody tr")));
Assert.assertTrue(newFirstRow.getText().contains("Phone"));
```

**Điểm cần nhớ:**
- Trang hoặc bảng **tải lại** → element cũ **stale** → **tìm lại** element.
- Page Object nên lưu **`By` locator** và tìm element tại thời điểm thao tác.

#### SI18. Explicit Wait báo `TimeoutException`. Bạn điều tra nguyên nhân như thế nào?

**Trả lời mẫu:**
> Trước tiên em đọc thông báo lỗi để biết đang chờ điều kiện gì, với locator nào. Sau đó em xem screenshot lúc fail để biết trang đang ở trạng thái nào: vẫn đang loading, đang hiện popup lỗi hay đã sang trang khác. Em kiểm tra locator trên DevTools và xem điều kiện chờ có phù hợp không — ví dụ element có trong DOM nhưng bị ẩn thì chờ `visibility` sẽ không bao giờ đạt. Em thao tác tay để xem thực tế mất bao lâu. Nếu môi trường chậm một cách hợp lý thì tăng timeout vừa phải qua file cấu hình; nếu element không bao giờ xuất hiện thì có thể là bug — em reproduce bằng tay rồi log bug. Em không tăng timeout một cách mù quáng.

**Giải thích:** Thông báo lỗi thường có dạng:

```text
Expected condition failed: waiting for visibility of element located by By.id: welcome
(tried for 10 second(s) with 500 milliseconds interval)
```

→ Điều kiện: **visibility** · Locator: **`By.id: welcome`** · Thời gian chờ: **10 giây**.

**Ví dụ:** Tự động chụp màn hình khi test fail (TestNG) để có bằng chứng phân tích:

```java
@AfterMethod
public void tearDown(ITestResult result) throws IOException {
    try {
        if (result.getStatus() == ITestResult.FAILURE) {
            File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            Path target = Paths.get("screenshots", result.getName() + ".png");
            Files.createDirectories(target.getParent());
            Files.copy(screenshot.toPath(), target, StandardCopyOption.REPLACE_EXISTING);
        }
    } finally {
        driver.quit();
    }
}
```

**Điểm cần nhớ:**
- Đọc lỗi: **chờ điều kiện gì – locator nào – bao lâu**.
- Screenshot lúc fail + thao tác tay → quyết định **sửa script**, **chỉnh timeout** hay **log bug**.

#### SI19. Sau khi áp mã giảm giá, script đọc tổng tiền ngay thì lúc đúng lúc sai. Bạn xử lý thế nào?

**Trả lời mẫu:**
> Nguyên nhân là tổng tiền được cập nhật bất đồng bộ: sau khi bấm áp mã, trang gọi API rồi mới cập nhật số tiền, nên nếu script đọc ngay thì có lúc đọc phải giá trị cũ. Element tổng tiền lúc nào cũng hiển thị, nên chờ `visibility` không giải quyết được — em phải chờ đúng điều kiện là **text đã đổi** thành giá trị mong đợi, hoặc chờ biểu tượng loading biến mất rồi mới đọc. Em không dùng Thread.sleep vì không biết API trả về sau bao lâu.

**Ví dụ:**

```java
driver.findElement(By.id("coupon")).sendKeys("SALE10");
driver.findElement(By.id("apply-coupon")).click();

// Cách 1: chờ text bằng đúng giá trị mong đợi
wait.until(ExpectedConditions.textToBe(By.id("total"), "900.000đ"));

// Cách 2: chờ loading biến mất rồi mới đọc và so sánh
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".total-loading")));
Assert.assertEquals(driver.findElement(By.id("total")).getText(), "900.000đ");
```

Với Playwright, `expect(page.locator("#total")).to_have_text("900.000đ")` tự thử lại cho đến khi đúng hoặc hết thời gian chờ.

**Điểm cần nhớ:**
- Element **luôn hiển thị** nhưng **nội dung thay đổi** → chờ **text/giá trị**, không chờ visibility.
- Không dùng Thread.sleep cho dữ liệu chờ API.

#### SI20. Dropdown "Thành phố" chỉ có dữ liệu sau khi chọn "Quốc gia", hoặc danh sách sản phẩm tải thêm khi cuộn trang. Bạn viết script chờ như thế nào?

**Trả lời mẫu:**
> Cả hai trường hợp đều là dữ liệu được tải động bằng API sau một thao tác, nên em chờ theo **số lượng dữ liệu**. Với dropdown phụ thuộc, sau khi chọn Quốc gia, em chờ đến khi dropdown Thành phố có nhiều hơn một option — option đầu tiên thường là "-- Chọn --" — rồi mới chọn. Với danh sách tải thêm khi cuộn, em ghi lại số sản phẩm hiện tại, cuộn xuống cuối trang, rồi chờ đến khi số sản phẩm lớn hơn số cũ.

**Ví dụ:**

```java
// Dropdown phụ thuộc
new Select(driver.findElement(By.id("country"))).selectByVisibleText("Vietnam");
wait.until(ExpectedConditions.numberOfElementsToBeMoreThan(By.cssSelector("#city option"), 1));
new Select(driver.findElement(By.id("city"))).selectByVisibleText("Nha Trang");

// Danh sách tải thêm khi cuộn (lazy loading)
By productItem = By.cssSelector(".product-item");
int before = driver.findElements(productItem).size();
((JavascriptExecutor) driver).executeScript("window.scrollTo(0, document.body.scrollHeight);");
wait.until(ExpectedConditions.numberOfElementsToBeMoreThan(productItem, before));
```

**Điểm cần nhớ:**
- Dữ liệu tải động sau một thao tác → chờ theo **số lượng** (`numberOfElementsToBeMoreThan`).
- Lazy loading: **đếm trước → cuộn → chờ số lượng tăng**.

#### SI21. Thông báo (toast) "Lưu thành công" chỉ hiện khoảng 2 giây rồi biến mất. Bạn verify bằng automation thế nào?

**Trả lời mẫu:**
> Toast xuất hiện rất ngắn nên em không đặt Thread.sleep trước bước kiểm tra, vì lúc đó toast có thể đã biến mất. Ngay sau khi bấm Lưu, em dùng Explicit Wait chờ toast hiển thị, đọc text và so sánh với kết quả mong đợi. Nếu requirement yêu cầu toast tự ẩn, em kiểm tra thêm bằng cách chờ toast biến mất. Ngoài ra toast chỉ là thông báo trên giao diện, nên với chức năng quan trọng em verify thêm dữ liệu thực sự đã được lưu, ví dụ tải lại trang hoặc kiểm tra database.

**Ví dụ:**

```java
driver.findElement(By.id("save-btn")).click();

// Đọc toast ngay khi xuất hiện — không sleep trước bước này
WebElement toast = wait.until(
        ExpectedConditions.visibilityOfElementLocated(By.cssSelector(".toast-message")));
Assert.assertEquals(toast.getText(), "Lưu thành công");

// Nếu requirement yêu cầu: toast phải tự ẩn
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".toast-message")));
```

**Điểm cần nhớ:**
- Toast hiện ngắn → **chờ hiển thị và đọc ngay**, không sleep.
- Toast "thành công" chưa chắc dữ liệu đã lưu → **verify thêm dữ liệu**.

#### SI22. Bạn cần kiểm tra một element đã biến mất hoặc không tồn tại, nhưng script chạy rất chậm hoặc bị lỗi. Vì sao và xử lý thế nào?

**Trả lời mẫu:**
> Có hai lỗi hay gặp. Thứ nhất, dùng `findElement(...).isDisplayed()` cho element không tồn tại sẽ ném NoSuchElementException thay vì trả về false. Thứ hai, nếu đã đặt Implicit Wait, ví dụ 10 giây, thì khi element không có trên trang, `findElements` và điều kiện chờ "biến mất" đều phải chờ hết 10 giây, làm test rất chậm. Đây cũng là lý do không nên trộn Implicit Wait với Explicit Wait — thời gian chờ thực tế trở nên khó đoán. Cách em làm: để Implicit Wait bằng 0, chỉ dùng Explicit Wait, và dùng `invisibilityOfElementLocated` để kiểm tra element đã biến mất hoặc không còn tồn tại.

**Ví dụ:**

```java
// Chỉ dùng Explicit Wait: tắt Implicit Wait
driver.manage().timeouts().implicitlyWait(Duration.ZERO);

// Sau khi đóng popup: popup phải biến mất
// (trả về true khi element bị ẩn hoặc không còn trong DOM)
driver.findElement(By.cssSelector(".modal .btn-close")).click();
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".modal")));

// Kiểm tra thông báo lỗi KHÔNG xuất hiện
Assert.assertTrue(driver.findElements(By.id("error-message")).isEmpty());
```

**Điểm cần nhớ:**
- Kiểm tra **biến mất**: `invisibilityOfElementLocated`. Kiểm tra **không tồn tại**: `findElements(...).isEmpty()`.
- **Không trộn** Implicit + Explicit Wait → thời gian chờ khó đoán, test chậm.

### 10.3. Tình huống Automation — Locator, dữ liệu và môi trường

#### SI23. Test đăng ký chạy lần đầu thì pass, chạy lần hai thì fail; hoặc test chạy riêng thì pass nhưng chạy cả suite thì fail. Bạn xử lý thế nào?

**Trả lời mẫu:**
> Đây là vấn đề về **dữ liệu test** và **sự phụ thuộc giữa các test**. Lần chạy thứ hai fail vì email đã được đăng ký ở lần chạy trước — em sinh dữ liệu không trùng cho mỗi lần chạy, ví dụ email có gắn timestamp. Test chạy riêng thì pass nhưng chạy cả suite lại fail thường do test đó dùng dữ liệu hoặc trạng thái mà test khác tạo ra hay làm thay đổi — em sửa để mỗi test tự chuẩn bị dữ liệu của mình ở phần setup, dọn dẹp ở teardown khi cần, mở trình duyệt mới cho mỗi test và không phụ thuộc vào thứ tự chạy.

**Ví dụ:**

```java
// Email không trùng cho mỗi lần chạy
String email = "auto_" + System.currentTimeMillis() + "@test.com";
registerPage.register("Auto Tester", email, "Abc@1234");

// Mỗi test có trình duyệt và dữ liệu riêng
@BeforeMethod
public void setUp() {
    driver = new ChromeDriver();   // phiên mới, không dính cookie/session của test trước
    // chuẩn bị dữ liệu riêng cho test này (qua UI, API hoặc SQL trên môi trường test)
}
```

**Điểm cần nhớ:**
- Mỗi test **độc lập**: tự tạo dữ liệu, không dựa vào thứ tự chạy hay kết quả của test khác.
- Dữ liệu có ràng buộc **unique** (email, username) → sinh giá trị mới cho mỗi lần chạy.

#### SI24. Sau khi có build mới, hàng loạt test cùng fail vì không tìm thấy một element; hoặc locator dùng id thay đổi mỗi lần tải trang. Bạn xử lý thế nào?

**Trả lời mẫu:**
> Khi nhiều test cùng fail ở một element sau build mới, em kiểm tra thay đổi giao diện đó có phải thay đổi chủ đích theo requirement không. Nếu đúng là chủ đích, em chỉ cần cập nhật locator trong Page Object — nhờ POM nên chỉ phải sửa một chỗ. Nếu là thay đổi ngoài ý muốn thì có thể là bug, em báo cho dev. Với id động như `input-8472` thay đổi mỗi lần tải trang, em không dùng id đó mà chọn thuộc tính ổn định khác như `name`, `data-testid`, hoặc XPath dựa vào nhãn hiển thị; nếu cần em đề nghị dev thêm `data-testid` cho các element quan trọng.

**Ví dụ:**

```html
<label for="input-8472">Email</label>
<input id="input-8472" name="email" type="text">
```

```java
By emailById      = By.id("input-8472");                       // KHÔNG nên: id đổi mỗi lần tải trang
By emailByName    = By.name("email");                          // thuộc tính ổn định
By emailByTestId  = By.cssSelector("[data-testid='email-input']");   // nếu dev thêm data-testid
By emailByLabel   = By.xpath("//label[text()='Email']/following-sibling::input");
```

**Điểm cần nhớ:**
- Nhiều test fail cùng chỗ → xác nhận **thay đổi chủ đích hay bug** → sửa locator **một chỗ** trong Page Object.
- Tránh id động; ưu tiên `name`, `data-testid` hoặc locator dựa vào nhãn.

#### SI25. Test chạy trên máy bạn thì pass, nhưng chạy ở chế độ headless hoặc trên máy khác/CI thì fail. Bạn tìm nguyên nhân thế nào?

**Trả lời mẫu:**
> Em so sánh khác biệt giữa hai môi trường. Hay gặp nhất là kích thước cửa sổ: khi chạy headless, cửa sổ mặc định thường nhỏ hơn màn hình thật, giao diện chuyển sang dạng responsive, menu bị gom vào nút ☰ nên element bị ẩn. Thứ hai là tốc độ: máy CI thường chậm hơn nên những chỗ thiếu wait sẽ lộ ra. Ngoài ra có thể do phiên bản trình duyệt, dữ liệu hoặc cấu hình môi trường khác nhau. Cách làm của em: đặt kích thước cửa sổ cố định, dùng Explicit Wait đầy đủ, chụp screenshot khi fail để xem giao diện lúc đó, và chạy thử headless trên máy mình để tái hiện lỗi.

**Ví dụ:**

```java
ChromeOptions options = new ChromeOptions();
options.addArguments("--headless=new");
options.addArguments("--window-size=1920,1080");   // cố định kích thước cửa sổ
WebDriver driver = new ChromeDriver(options);
```

**Điểm cần nhớ:**
- Khác biệt hay gặp: **kích thước cửa sổ, tốc độ, phiên bản trình duyệt, dữ liệu**.
- Cố định window size + Explicit Wait + screenshot khi fail.

#### SI26. Chức năng cần automation có CAPTCHA hoặc mã OTP gửi qua SMS/email. Bạn xử lý thế nào?

**Trả lời mẫu:**
> CAPTCHA được thiết kế để chặn máy tự động, nên em không tìm cách vượt qua nó. Em trao đổi với dev hoặc lead để có giải pháp riêng cho môi trường test, ví dụ tắt CAPTCHA bằng cấu hình, dùng tài khoản test có OTP cố định, hoặc lấy OTP qua API hay database của môi trường test. Nếu không có giải pháp nào, em giữ bước CAPTCHA/OTP là test manual và automation các bước còn lại.

**Ví dụ:** Trên môi trường test, CAPTCHA được tắt bằng cấu hình; tài khoản `autotest01` luôn nhận OTP cố định để script đăng nhập được.

**Điểm cần nhớ:**
- Không "phá" CAPTCHA → đề nghị **cấu hình riêng cho môi trường test**.
- Không có giải pháp → **manual** cho bước đó, automation phần còn lại.

#### SI27. Script Playwright báo "strict mode violation", hoặc vẫn bị Timeout dù Playwright có auto-wait. Bạn xử lý thế nào?

**Trả lời mẫu:**
> "Strict mode violation" nghĩa là locator khớp nhiều hơn một element nên Playwright không biết thao tác với cái nào — em làm locator cụ thể hơn, ví dụ dùng `get_by_role` kèm tên, hoặc giới hạn trong một vùng cha như một dòng của bảng. Còn Timeout khi đã có auto-wait nghĩa là element không đạt điều kiện để thao tác trong thời gian chờ: không hiển thị, bị disable hoặc bị phần tử khác che. Em đọc phần call log trong thông báo lỗi — Playwright ghi rõ đang chờ điều kiện nào và phần tử nào đang chặn — rồi xử lý đúng nguyên nhân. Em tránh dùng `force=True` hay `wait_for_timeout`, vì chúng che mất vấn đề thật.

**Ví dụ:**

```python
# Lỗi: trang có nhiều nút "Delete" → strict mode violation
page.get_by_role("button", name="Delete").click()

# Sửa: giới hạn trong đúng dòng của sản phẩm "Phone X"
row = page.get_by_role("row").filter(has_text="Phone X")
row.get_by_role("button", name="Delete").click()

# Call log: "<div class="cookie-banner"> intercepts pointer events"
# → banner đang che nút, phải đóng banner trước
page.get_by_role("button", name="Đồng ý").click()
page.get_by_role("button", name="Thanh toán").click()
```

**Điểm cần nhớ:**
- Strict mode → locator **cụ thể hơn** (role + name, lọc theo vùng cha).
- Timeout dù có auto-wait → đọc **call log** để biết điều kiện nào chưa đạt; tránh `force=True`, `wait_for_timeout`.

---

## 11. Experience, Working Mindset & Soft Skills

### 11.1. Kinh nghiệm & định hướng

#### EX01. Bạn đã làm những công việc gì trong dự án?

**Trả lời mẫu:**
> Em vào FPT Software Nha Trang với vị trí Intern, sau đó trở thành Fresher Full Stack Tester, và đến nay đã có khoảng 4 tháng làm việc trong dự án thực tế. Dự án của em là [domain dự án, nếu được phép chia sẻ], em phụ trách test [module/chức năng chính]. Công việc của em gồm bốn phần chính: thứ nhất, phân tích requirement và đặt câu hỏi khi chưa rõ; thứ hai, thiết kế test case; thứ ba, thực thi test và log bug trên Jira với đầy đủ steps to reproduce, expected result, actual result và evidence; thứ tư, test API bằng Postman và dùng SQL để kiểm tra dữ liệu trong database. Team em làm việc theo mô hình Agile/Scrum.

**Điểm cần nhớ:**
- Mở đầu khớp phần giới thiệu: Intern → Fresher → khoảng 4 tháng dự án thực tế.
- Kể 4 việc chính theo thứ tự: Requirement → Test case → Execute & log bug → API & SQL.
- Câu hỏi nối tiếp hay gặp: dự án về gì, module nào, một bug tiêu biểu em đã tìm được.

#### EX02. Một ngày làm việc của bạn diễn ra như thế nào?

**Trả lời mẫu:**
> Đầu ngày, em kiểm tra task và bug được giao trên Jira [và tham gia daily meeting để báo cáo tiến độ, vấn đề đang gặp]. Sau đó em đọc requirement của task, viết hoặc cập nhật test case, rồi thực thi test trên môi trường test. Khi phát hiện lỗi, em reproduce lại để chắc chắn rồi log bug trên Jira; với những bug dev đã fix, em retest để xác nhận. Với các chức năng có API, em kiểm tra bằng Postman và dùng SQL để verify dữ liệu trong database. Cuối ngày, em cập nhật trạng thái task và kết quả test để team nắm được tiến độ.

**Điểm cần nhớ:**
- Đầu ngày: Jira [+ daily meeting].
- Trong ngày: Requirement → Test case → Execute → Log bug / Retest → API & SQL.
- Cuối ngày: cập nhật trạng thái task và kết quả test.

#### EX03. Bạn thường thiết kế Test Case như thế nào?

**Trả lời mẫu:**
> Em đọc requirement và acceptance criteria, liệt kê các test scenario, sau đó với từng scenario em áp dụng kỹ thuật như Equivalence Partitioning, Boundary Value Analysis, Decision Table để chọn dữ liệu test. Em viết test case bao gồm các trường hợp positive, negative và boundary. Mỗi test case có ID, tiêu đề, điều kiện tiên quyết, các bước, dữ liệu test và kết quả mong đợi rõ ràng. Với các chức năng có lưu dữ liệu, em thêm bước kiểm tra API hoặc database. [Nếu có: test case được lead/đồng nghiệp review trước khi thực thi.]

**Ví dụ:** Với ô số điện thoại 10 chữ số: positive — 10 chữ số hợp lệ; negative — có chữ cái, ký tự đặc biệt, để trống; boundary — 9 và 11 chữ số.

**Điểm cần nhớ:**
- Requirement → Scenario → Kỹ thuật → Positive/Negative/Boundary → Kiểm tra API/DB.

#### EX04. Bạn viết Bug Report như thế nào?

**Trả lời mẫu:**
> Trước khi log bug, em reproduce lại để chắc chắn và tìm trên Jira xem đã có bug tương tự chưa. Bug report của em gồm: tiêu đề ngắn gọn theo dạng tên module, vấn đề và điều kiện; môi trường và build version; điều kiện tiên quyết; các bước tái hiện rõ ràng; dữ liệu test; kết quả mong đợi; kết quả thực tế; severity, priority; và bằng chứng như screenshot, video, hoặc request/response và kết quả SQL nếu lỗi liên quan tới API hay dữ liệu. Mục tiêu là dev đọc xong có thể reproduce ngay mà không cần hỏi lại.

**Ví dụ (mẫu định dạng):**

```text
Summary     : [Register] Hệ thống cho phép đăng ký với email đã tồn tại
Environment : QA - Chrome (Windows 11) - Build [x.y.z]
Precondition: Email an@gmail.com đã được đăng ký
Steps       : 1. Mở trang Register
              2. Nhập Email: an@gmail.com, Password: Abc@1234
              3. Click "Register"
Expected    : Hiển thị lỗi "Email already exists", không tạo tài khoản mới
Actual      : Đăng ký thành công; database có 2 bản ghi cùng email
Severity    : Major | Priority: High
Evidence    : Video, screenshot, response API, kết quả SQL
```

**Điểm cần nhớ:**
- Reproduce + kiểm tra trùng → Summary rõ → Steps → Expected/Actual → Evidence.

#### EX05. Bạn sử dụng Jira như thế nào trong công việc?

**Trả lời mẫu:**
> Em dùng Jira chủ yếu để log bug và theo dõi trạng thái bug theo workflow của dự án: tạo bug với đầy đủ thông tin và bằng chứng, gán cho dev hoặc người phụ trách, trao đổi qua comment khi cần thêm thông tin, retest khi bug chuyển sang trạng thái đã fix rồi Close hoặc Reopen. [Bổ sung nếu đúng thực tế: em xem task được giao trên board của sprint, liên kết bug với user story, dùng filter để theo dõi các bug của mình.]

**Điểm cần nhớ:**
- Log bug → Assign → Comment → Retest → Close/Reopen.

#### EX06. Bạn đã test API bằng Postman như thế nào?

**Trả lời mẫu:**
> Em đọc tài liệu API để nắm endpoint, method, request và response mong đợi. Trong Postman, em tạo request, nhập URL, header, token và body JSON, sau đó gửi request và kiểm tra status code, dữ liệu trả về. Em test cả trường hợp hợp lệ và không hợp lệ như thiếu trường bắt buộc, sai định dạng, không có token. Sau đó em dùng SQL để kiểm tra dữ liệu đã được lưu đúng trong database. [Bổ sung nếu đúng thực tế: em dùng Environment và biến cho baseUrl, token; viết script Tests để kiểm tra status code; dùng Collection Runner.]

**Điểm cần nhớ:**
- Đọc tài liệu → Tạo request → Kiểm tra status & body → Negative cases → Verify DB.

#### EX07. Bạn sử dụng SQL trong Testing như thế nào?

**Trả lời mẫu:**
> Em dùng SQL ở mức cơ bản để kiểm tra dữ liệu trong database. Sau khi thực hiện thao tác trên UI hoặc gọi API, như tạo mới, cập nhật hoặc xóa, em query để kiểm tra dữ liệu được lưu đúng, các trường không liên quan không bị thay đổi. Em chủ yếu dùng SELECT với WHERE, ORDER BY, các hàm như COUNT, và JOIN để kiểm tra dữ liệu giữa các bảng. Em cũng dùng SQL để tìm test data phù hợp. [Bổ sung ví dụ thực tế nếu có.]

**Ví dụ:**

```sql
-- Kiểm tra user vừa đăng ký
SELECT id, full_name, email, status, created_at
FROM users
WHERE email = 'test_0601@gmail.com';
```

**Điểm cần nhớ:**
- Verify **tạo / sửa / xóa**; dùng `SELECT`, `WHERE`, `COUNT`, `JOIN`; tìm test data.

#### EX08. Bạn đang học Automation Testing như thế nào?

**Trả lời mẫu:**
> Hiện tại em đang học Selenium WebDriver với Java. Em đã nắm các kiến thức nền như locator, các thao tác với element, các loại wait, và đang tìm hiểu cách tổ chức code theo Page Object Model với TestNG. Em học qua [nguồn học thực tế của bạn: khóa học / tài liệu chính thức selenium.dev / ...] và luyện tập bằng cách viết script cho các chức năng cơ bản như đăng nhập [trên trang web demo bạn đã luyện tập]. Mục tiêu tiếp theo của em là [mục tiêu cụ thể của bạn, ví dụ: hoàn thiện một project mẫu theo POM].

**Điểm cần nhớ:**
- Đang học gì → Đã nắm gì → Luyện tập thế nào → Mục tiêu tiếp theo.

#### EX09. Bạn đã sử dụng Selenium hoặc Playwright trong project nào?

**Trả lời mẫu:**
> Với Playwright, em đã sử dụng Playwright với Python trong graduation project. [Mô tả ngắn phạm vi bạn thực sự làm — ví dụ: viết script cho những luồng nào, dùng loại locator và assertion nào, chạy bằng pytest hay không.] Với Selenium WebDriver và Java, em đang trong quá trình tự học và luyện tập, chưa áp dụng trong dự án thực tế tại công ty. Em mong muốn có cơ hội áp dụng Automation vào dự án khi kỹ năng đủ vững.

**Điểm cần nhớ:**
- Playwright Python: **graduation project** (nói cụ thể phạm vi thật).
- Selenium Java: **đang học**, chưa dùng trong dự án thực tế.

#### EX10. Điểm mạnh của bạn là gì?

**Trả lời mẫu:**
> Điểm mạnh đầu tiên của em là sự cẩn thận khi viết bug report: em luôn cung cấp đầy đủ các bước tái hiện, kết quả mong đợi, kết quả thực tế và bằng chứng để dev có thể reproduce ngay. Thứ hai, em có thể kiểm tra ở nhiều tầng — giao diện, API bằng Postman và dữ liệu bằng SQL — nên có thể hỗ trợ khoanh vùng lỗi tốt hơn. Thứ ba là tinh thần học hỏi: từ Intern em đã lên Fresher và hiện đang chủ động học thêm Automation Testing.

**Điểm cần nhớ:**
- Điểm mạnh + **dẫn chứng** cụ thể.

#### EX11. Điểm yếu của bạn là gì?

**Trả lời mẫu:**
> Điểm em cần cải thiện nhất là kinh nghiệm Automation Testing trong dự án thực tế còn hạn chế. Để cải thiện, em đang học Selenium WebDriver với Java [mỗi ngày/mỗi tuần bao nhiêu thời gian], luyện viết script cho các chức năng cơ bản và tìm hiểu cách tổ chức code theo Page Object Model. Em cũng tận dụng kinh nghiệm dùng Playwright Python trong graduation project để hiểu nhanh hơn các khái niệm chung của Automation.

**Điểm cần nhớ:**
- Không nói "em không có điểm yếu" hoặc điểm yếu giả kiểu "em quá cầu toàn".

#### EX12. Bạn gặp khó khăn gì khi Testing và vượt qua như thế nào?

**Trả lời mẫu:**
> [Khó khăn thật bạn đã gặp — ví dụ: requirement chưa rõ hoặc thay đổi trong sprint / làm quen với nghiệp vụ mới / chuẩn bị test data.] Để vượt qua, em [hành động cụ thể — ví dụ: chủ động đặt câu hỏi sớm cho BA và ghi nhận câu trả lời trên Jira / đọc tài liệu và hỏi đồng nghiệp có kinh nghiệm / dùng SQL hoặc API để tạo test data]. Kết quả là [kết quả và bài học rút ra].

**Điểm cần nhớ:**
- Khó khăn thật → Hành động cụ thể → Kết quả → Bài học.

#### EX13. Bạn xử lý deadline như thế nào?

**Trả lời mẫu:**
> Khi nhận task, em chia nhỏ công việc và ước lượng thời gian cho từng phần. Em ưu tiên các phần quan trọng và có rủi ro cao trước. Trong quá trình làm, em cập nhật tiến độ thường xuyên; nếu thấy có nguy cơ trễ, em báo sớm cho lead để cùng điều chỉnh phạm vi hoặc hỗ trợ, thay vì để đến sát deadline mới báo. Em không bỏ qua bước test quan trọng mà không thông báo, vì chất lượng vẫn là ưu tiên.

**Điểm cần nhớ:**
- Chia nhỏ → Ước lượng → Ưu tiên theo rủi ro → **Báo sớm** khi có nguy cơ trễ.

#### EX14. Bạn muốn phát triển theo hướng nào trong 2–3 năm tới?

**Trả lời mẫu:**
> Trong năm đầu, em muốn củng cố vững nền tảng manual testing, API testing, SQL và hiểu sâu nghiệp vụ của dự án, đồng thời hoàn thành phần học Selenium với Java và áp dụng vào dự án khi có cơ hội. Trong 2–3 năm tới, em muốn trở thành một Full Stack Tester vững cả manual và automation, có thể viết và bảo trì automation script trong framework của dự án, và hiểu cách automation được tích hợp vào CI/CD. [Nếu có kế hoạch thật: thi chứng chỉ ISTQB Foundation.]

**Điểm cần nhớ:**
- Mục tiêu **thực tế, từng bước**, gắn với vị trí Full Stack Tester.

#### EX15. Vì sao bạn muốn tham gia dự án này?

**Trả lời mẫu:**
> Em muốn tham gia dự án này vì [điểm cụ thể của dự án — domain, công nghệ, quy trình]. Công việc của dự án phù hợp với những kỹ năng em đang có như test UI, API bằng Postman và kiểm tra dữ liệu bằng SQL. Đồng thời em thấy dự án có [cơ hội học hỏi / áp dụng Automation / làm việc với team có kinh nghiệm], phù hợp với định hướng phát triển thành Full Stack Tester của em.

**Điểm cần nhớ:**
- **Phù hợp kỹ năng hiện tại** + **cơ hội phát triển** + **điểm cụ thể của dự án**.

#### EX16. Vì sao bạn muốn phát triển theo hướng Automation Testing?

**Trả lời mẫu:**
> Trong quá trình làm việc, em thấy regression testing phải lặp lại nhiều lần qua mỗi sprint và tốn nhiều thời gian; automation giúp việc này nhanh hơn, ổn định hơn và cho phản hồi sớm cho team. Em có nền tảng Computer Science và đã dùng thử Playwright với Python trong graduation project, nên em thấy mình phù hợp và hứng thú với hướng này. Tuy vậy em vẫn coi trọng manual testing, vì tư duy test và thiết kế test case tốt là nền tảng để viết automation hiệu quả.

**Điểm cần nhớ:**
- Lý do **từ công việc thực tế** + **nền tảng phù hợp** + vẫn **coi trọng manual testing**.

#### EX17. Bạn có câu hỏi gì không?

**Trả lời mẫu:**
> - Quy trình test của dự án hiện tại như thế nào, và Fresher thường đảm nhận những phần việc nào?
> - Dự án có đang áp dụng Automation không, và em có thể tham gia ở mức nào khi kỹ năng đủ vững?
> - Anh/chị kỳ vọng gì ở một Fresher Tester trong 3–6 tháng đầu?
> - Anh/chị có góp ý gì cho em sau buổi Audit hôm nay để em cải thiện không ạ?

**Điểm cần nhớ:**
- Không trả lời "Em không có câu hỏi". Hỏi về **công việc, kỳ vọng, cơ hội học hỏi**, tránh hỏi về lương/phúc lợi trong buổi Audit kỹ thuật.

### 11.2. Working Mindset & Soft Skills

#### SK01. Theo bạn, thái độ làm việc (working mindset) tốt của một tester là gì?

**Trả lời mẫu:**
> Theo em gồm: chủ động — tự tìm hiểu requirement, hỏi sớm khi chưa rõ, báo rủi ro sớm; có trách nhiệm với chất lượng — không bỏ qua bước test quan trọng, theo dõi bug đến khi đóng; cẩn thận và kiên nhẫn với những việc lặp lại; và tinh thần học hỏi — từ Intern lên Fresher em vẫn tiếp tục tự học Selenium và TestNG để làm được nhiều việc hơn. Em cũng cam kết với deadline: nếu có nguy cơ trễ thì báo sớm và đề xuất cách xử lý.

**Điểm cần nhớ:**
- **Chủ động – Trách nhiệm – Cẩn thận – Học hỏi – Cam kết deadline**, mỗi ý kèm một ví dụ thật.

#### SK02. Khi hoàn thành task sớm hoặc đang chờ build mới, bạn làm gì?

**Trả lời mẫu:**
> Em báo lead là đã xong để nhận việc tiếp theo. Trong lúc chờ, em làm những việc có ích cho team: rà lại và bổ sung test case cho các phần sắp test, chuẩn bị test data, retest các bug đang chờ, exploratory test thêm những chức năng hay lỗi, hoặc tự học những kỹ năng áp dụng được vào dự án như viết script automation cho các test case regression.

**Điểm cần nhớ:**
- Báo lead → bổ sung test case / test data → retest → exploratory → tự học.

#### SK03. Bạn trao đổi một bug nghiêm trọng với developer và lead như thế nào? (Communication)

**Trả lời mẫu:**
> Em reproduce lại để chắc chắn, rồi log bug đầy đủ với các bước, kết quả mong đợi, kết quả thực tế và evidence. Với bug nghiêm trọng, em không chỉ log rồi chờ mà nhắn trực tiếp cho dev phụ trách và báo lead, nói ngắn gọn: bug gì, ảnh hưởng thế nào, kèm link Jira. Khi trao đổi, em tập trung vào sự việc và dữ liệu, không đổ lỗi, và sẵn sàng hỗ trợ dev reproduce. Khi bug được fix, em retest ngay và cập nhật trạng thái.

**Điểm cần nhớ:**
- **Đúng người – Đúng lúc – Ngắn gọn, có evidence – Không đổ lỗi**.

#### SK04. Kể về một vấn đề bạn đã giải quyết trong công việc. (Problem solving)

**Trả lời mẫu:**
> **Situation:** [Bối cảnh thật — ví dụ: một chức năng có lỗi chỉ xảy ra với một số tài khoản.]
>
> **Task:** [Nhiệm vụ của em — ví dụ: tìm điều kiện để reproduce và báo cho dev.]
>
> **Action:** [Các bước em đã làm — ví dụ: so sánh dữ liệu giữa tài khoản lỗi và tài khoản bình thường bằng SQL, kiểm tra response API để khoanh vùng nguyên nhân.]
>
> **Result:** [Kết quả — ví dụ: tìm ra điều kiện gây lỗi, dev sửa nhanh; bài học em rút ra.]

**Điểm cần nhớ:**
- Dùng **STAR** với câu chuyện **thật**, nhấn mạnh phần **Action** của chính mình; nói khoảng 1 phút.
- Tư duy khoanh vùng lỗi theo luồng dữ liệu UI → API → DB (xem SI07).

#### SK05. Khi trong team có bất đồng ý kiến hoặc đồng đội chậm tiến độ làm ảnh hưởng tới phần việc của bạn, bạn xử lý thế nào? (Teamwork)

**Trả lời mẫu:**
> Với bất đồng ý kiến, em lắng nghe lý do của người kia, đưa ra quan điểm dựa trên dữ liệu và requirement; nếu vẫn chưa thống nhất thì nhờ BA hoặc lead quyết định — mục tiêu chung là sản phẩm tốt chứ không phải ai đúng ai sai. Khi đồng đội chậm tiến độ làm ảnh hưởng phần việc của em, em hỏi trực tiếp xem bạn có khó khăn gì, đề nghị hỗ trợ nếu em làm được, đồng thời báo lead sớm để điều chỉnh kế hoạch, không để đến sát deadline.

**Điểm cần nhớ:**
- **Lắng nghe – Dựa trên dữ liệu – Hỗ trợ – Báo sớm – Mục tiêu chung**.

#### SK06. Bạn tự học kiến thức mới như thế nào?

**Trả lời mẫu:**
> Em học theo từng bước: đọc tài liệu chính thức hoặc theo một khóa học để nắm khái niệm, rồi thực hành ngay bằng bài tập nhỏ [ví dụ thật của bạn: viết script Selenium cho chức năng đăng nhập], và ghi chú lại thành tài liệu ôn tập của riêng mình. Em cũng dùng AI để hỏi khi chưa hiểu và tạo câu hỏi tự kiểm tra, nhưng luôn đối chiếu lại với tài liệu chính thức. [Bổ sung nguồn học thật của bạn.]

**Điểm cần nhớ:**
- **Học khái niệm → thực hành ngay → ghi chú → tự kiểm tra**.

---

## 12. Phụ lục — Playwright (Nice to know)

#### PW01. Playwright là gì?

**Trả lời mẫu:**
> Playwright là framework mã nguồn mở do Microsoft phát triển, dùng để tự động hóa kiểm thử ứng dụng web. Playwright hỗ trợ nhiều ngôn ngữ như JavaScript/TypeScript, Python, Java, .NET và điều khiển được các trình duyệt Chromium, Firefox, WebKit. Điểm nổi bật là cơ chế auto-wait, assertion tự chờ, và khái niệm browser context giúp mỗi test chạy độc lập. Em đã sử dụng Playwright với Python trong graduation project.

**Điểm cần nhớ:**
- Microsoft, open-source, đa ngôn ngữ, 3 engine trình duyệt, **auto-wait**.

#### PW02. Playwright và Selenium khác nhau như thế nào?

**Trả lời mẫu:**
> Cả hai đều dùng để tự động hóa trình duyệt web. Khác biệt lớn nhất là Playwright có sẵn auto-wait và assertion tự chờ, nên ít phải viết code chờ thủ công và test ổn định hơn; trong khi Selenium cần dùng Explicit Wait. Playwright cài đặt nhanh, có sẵn các công cụ như ghi lại thao tác, trace viewer, và browser context để cô lập từng test. Selenium thì lâu đời hơn, cộng đồng rất lớn, hỗ trợ nhiều ngôn ngữ và trình duyệt, nhiều dự án đang sử dụng và có Selenium Grid để chạy phân tán.

**Giải thích:**

| Tiêu chí | Selenium | Playwright |
|---|---|---|
| Phát triển bởi | Cộng đồng (SeleniumHQ) | Microsoft |
| Ngôn ngữ | Java, Python, C#, JavaScript, Ruby... | JS/TS, Python, Java, .NET |
| Trình duyệt | Chrome, Firefox, Edge, Safari... | Chromium, Firefox, WebKit |
| Cơ chế chờ | Tự viết Implicit/Explicit Wait | **Auto-wait** có sẵn |
| Assertion | Dùng TestNG/JUnit... | Có sẵn `expect` tự chờ |
| Cách giao tiếp | Qua Browser Driver theo chuẩn W3C WebDriver | Điều khiển trình duyệt qua kết nối trực tiếp, liên tục |
| Công cụ đi kèm | Selenium IDE, Selenium Grid | Codegen, Trace Viewer, Browser Context |
| Cộng đồng | Rất lớn, lâu đời | Phát triển nhanh |

**Điểm cần nhớ:**
- Playwright: **auto-wait, setup nhanh, công cụ debug tốt**.
- Selenium: **lâu đời, cộng đồng lớn, nhiều ngôn ngữ, nhiều dự án đang dùng**.

#### PW03. Auto Wait trong Playwright là gì? Vì sao Playwright có Auto Wait?

**Trả lời mẫu:**
> Auto Wait là cơ chế Playwright tự động chờ element sẵn sàng trước khi thực hiện thao tác. Ví dụ trước khi click, Playwright kiểm tra element đã gắn vào trang, đang hiển thị, đứng yên không chuyển động, không bị phần tử khác che và đang được enable. Playwright có Auto Wait vì các trang web hiện đại tải nội dung động, nếu thao tác quá sớm sẽ lỗi. Nhờ Auto Wait, code ngắn hơn, không cần viết wait thủ công hay sleep, và test ổn định hơn.

**Giải thích:** Các kiểm tra trước khi thao tác (actionability checks):

| Kiểm tra | Ý nghĩa |
|---|---|
| Attached | Element có trong DOM |
| Visible | Element đang hiển thị |
| Stable | Element không đang chạy animation |
| Receives events | Element không bị phần tử khác che |
| Enabled | Element không bị disable |
| Editable | (Với `fill`) element cho phép nhập |

Nếu hết timeout (mặc định 30 giây cho thao tác) mà element chưa sẵn sàng → báo lỗi.

**Ví dụ:** Sau khi click "Search", nút "Add to cart" xuất hiện sau 2 giây. Với Playwright chỉ cần viết `page.get_by_role("button", name="Add to cart").click()` — Playwright tự chờ. Với Selenium cần thêm Explicit Wait.

**Điểm cần nhớ:**
- Auto Wait = tự chờ element **sẵn sàng** trước khi thao tác → **ít flaky**, không cần `sleep`.

#### PW04. Hãy mô tả một test UI cơ bản bằng Playwright Python.

**Trả lời mẫu:**
> Em dùng pytest-playwright, thư viện này cung cấp sẵn fixture `page`. Mỗi test là một hàm bắt đầu bằng `test_`, nhận tham số `page`. Trong test em mở trang, điền thông tin, click nút, sau đó dùng `expect` để kiểm tra URL, text hiển thị hoặc thông báo lỗi. Chạy test bằng lệnh `pytest`, có thể thêm `--headed` để xem trình duyệt hoặc `--browser firefox` để đổi trình duyệt.

**Ví dụ:**

```python
# test_login.py
import re
from playwright.sync_api import Page, expect

BASE_URL = "https://qa.example.com"


def test_login_success(page: Page):
    page.goto(f"{BASE_URL}/login")
    page.get_by_label("Username").fill("tester01")
    page.get_by_label("Password").fill("Abc@1234")
    page.get_by_role("button", name="Login").click()

    expect(page).to_have_url(re.compile(r".*/dashboard"))
    expect(page.get_by_text("Welcome, tester01")).to_be_visible()


def test_login_wrong_password(page: Page):
    page.goto(f"{BASE_URL}/login")
    page.get_by_label("Username").fill("tester01")
    page.get_by_label("Password").fill("WrongPass")
    page.get_by_role("button", name="Login").click()

    expect(page.locator("#error-message")).to_have_text("Invalid username or password")
    expect(page).to_have_url(re.compile(r".*/login"))
```

```bash
pytest                       # chạy headless trên Chromium
pytest --headed              # hiện trình duyệt
pytest --browser firefox     # chạy trên Firefox
```

**Các kiểm tra UI cơ bản:** hiển thị (`to_be_visible`), nội dung (`to_have_text`), URL/tiêu đề, trạng thái enable/disable, số lượng phần tử (`to_have_count`), giá trị ô input (`to_have_value`), thuộc tính (`to_have_attribute`), chụp màn hình (`page.screenshot(path="login.png")`).

**Điểm cần nhớ:**
- pytest-playwright → fixture `page` → `goto` → thao tác → `expect`.

---

## 13. Quick Review

### 13.1. Các khái niệm Testing cần nhớ

| Khái niệm | Nhớ trong 1 câu | Mã |
|---|---|---|
| Software Testing | Kiểm tra + đánh giá chất lượng, tìm lỗi sớm; gồm Static và Dynamic | T01 |
| QA vs QC | QA = quy trình, phòng ngừa; QC = sản phẩm, phát hiện; Testing thuộc QC | T03 |
| Verification vs Validation | Build the product **right** (đúng spec) vs build the **right** product (đúng nhu cầu) | T04 |
| Error → Defect → Failure | Con người sai → lỗi trong code → kết quả sai khi chạy; Bug = Defect | T05 |
| Test Scenario vs Test Case | What to test (tổng quát) vs How to test (chi tiết) | T07 |
| Test Plan | Scope, Approach, Resources, Schedule, Environment, Entry/Exit, Risks | T08 |
| Expected vs Actual | Expected viết trước theo requirement; khác Actual → Fail → log bug | T11 |
| Test Coverage | Số requirement có test case / tổng requirement; theo dõi bằng RTM | T12 |
| STLC | Requirement Analysis → Planning → Test Case Dev → Env Setup → Execution → Closure | T14 |
| Bug Report | Summary, Env, Precondition, Steps, Data, Expected, Actual, Severity, Priority, Evidence | T19 |
| Severity vs Priority | Mức độ ảnh hưởng (Tester) vs Mức độ khẩn cấp (PO/PM) | T20 |
| Defect Life Cycle | New → Assigned → Open → Fixed → Retest → Closed / Reopened | T21 |
| 7 nguyên tắc | Có lỗi ≠ hết lỗi; không test hết được; test sớm; lỗi tập trung; tests wear out; theo ngữ cảnh; hết lỗi ≠ đúng nhu cầu | T13 |

### 13.2. Các Testing Types dễ bị nhầm lẫn

| Cặp | Khác biệt chính | Ví dụ nhanh |
|---|---|---|
| **Smoke vs Sanity** | Rộng – nông – build mới vs Hẹp – sâu – phần vừa sửa | Smoke: login, search, checkout cơ bản. Sanity: chỉ kiểm tra mã giảm giá vừa fix |
| **Retest vs Regression** | Bug đã fix chưa? vs Có lỗi mới ở chức năng cũ không? | Retest đúng steps của bug; regression giỏ hàng, checkout liên quan |
| **Functional vs Non-functional** | Làm gì vs Làm tốt thế nào | Search đúng kết quả vs Search dưới 2 giây |
| **System vs UAT** | Tester kiểm tra đúng requirement vs Khách hàng kiểm tra đúng nhu cầu business | E2E trên môi trường QA vs Phòng kế toán dùng thử trên UAT |
| **Positive vs Negative** | Dữ liệu hợp lệ → xử lý đúng vs Dữ liệu không hợp lệ → báo lỗi hợp lý | SĐT 10 số vs SĐT có chữ cái |
| **Exploratory vs Ad-hoc** | Có mục tiêu, time-box, ghi chép vs Ngẫu nhiên, không cấu trúc | 45 phút khám phá trang Checkout |
| **Black-box vs White-box** | Không cần biết code vs Dựa trên code; Grey-box = biết một phần (API, DB) | Full Stack Tester thường làm Grey-box |

**Test Design Techniques:**

| Kỹ thuật | Dùng khi | Ví dụ (tuổi 18–60) |
|---|---|---|
| EP | Chia nhóm xử lý giống nhau | 10 (invalid), 35 (valid), 70 (invalid) |
| BVA | Kiểm tra tại biên | 17, 18, 60, 61 |
| Decision Table | Nhiều điều kiện kết hợp | VIP × Đơn ≥ 500k → 4 rule |
| State Transition | Có trạng thái, phụ thuộc lịch sử | Sai password 3 lần → Locked |

### 13.3. Các SQL Query cơ bản

```sql
-- Lọc, sắp xếp, giới hạn
SELECT id, full_name, email FROM users
WHERE status = 'ACTIVE' AND email LIKE '%@gmail.com'
ORDER BY created_at DESC
LIMIT 10;                                      -- SQL Server: SELECT TOP 10 ...

-- IN, BETWEEN (bao gồm biên), IS NULL
SELECT * FROM orders   WHERE status IN ('PENDING', 'CANCELLED');
SELECT * FROM products WHERE price BETWEEN 1000000 AND 15000000;
SELECT * FROM users    WHERE phone IS NULL;     -- KHÔNG dùng = NULL

-- Aggregate: COUNT(*) đếm mọi dòng, COUNT(col) bỏ qua NULL
SELECT COUNT(*), SUM(total_amount), AVG(total_amount), MIN(total_amount), MAX(total_amount)
FROM orders WHERE status = 'COMPLETED';

-- GROUP BY + HAVING (WHERE lọc dòng trước, HAVING lọc nhóm sau)
SELECT user_id, SUM(total_amount) AS total_spent
FROM orders
WHERE status = 'COMPLETED'
GROUP BY user_id
HAVING SUM(total_amount) > 5000000;

-- Tìm dữ liệu trùng
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;

-- INNER JOIN: chỉ phần khớp
SELECT u.full_name, o.id, o.total_amount
FROM users u INNER JOIN orders o ON u.id = o.user_id;

-- LEFT JOIN + IS NULL: tìm dữ liệu không có liên kết
SELECT u.* FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.id IS NULL;

-- JOIN 3 bảng
SELECT o.id, u.full_name, p.name, o.quantity, o.total_amount
FROM orders o
JOIN users u    ON o.user_id = u.id
JOIN products p ON o.product_id = p.id;

-- Subquery
SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);
```

**Thứ tự thực thi:** `FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`

**Data Validation:** Tạo mới (tồn tại, đúng dữ liệu, đúng mặc định, không trùng) — Cập nhật (trước/sau, trường khác giữ nguyên, `updated_at`) — Xóa (hard/soft delete, dữ liệu liên quan) — Toàn vẹn (PK, FK, NOT NULL, UNIQUE, phạm vi hợp lệ). **Luôn `SELECT` trước khi `UPDATE`/`DELETE`, luôn có `WHERE`.**

### 13.4. HTTP Methods và Status Codes quan trọng

| Method | Mục đích | Idempotent |
|---|---|---|
| GET | Lấy dữ liệu | Có |
| POST | Tạo mới / hành động (login) | **Không** |
| PUT | Cập nhật **toàn bộ** | Có |
| PATCH | Cập nhật **một phần** | Không đảm bảo |
| DELETE | Xóa | Có |

| Code | Ý nghĩa | Nhớ nhanh |
|---|---|---|
| 200 | OK | Thành công, có dữ liệu |
| 201 | Created | Tạo mới thành công (POST) |
| 204 | No Content | Thành công, không có body |
| 400 | Bad Request | Sai **hình thức**: thiếu trường, sai kiểu, JSON lỗi |
| 401 | Unauthorized | Chưa **xác thực**: thiếu/sai/hết hạn token |
| 403 | Forbidden | Không có **quyền** |
| 404 | Not Found | Không tìm thấy resource |
| 409 | Conflict | **Xung đột**: email đã tồn tại |
| 422 | Unprocessable Content | Sai **nghiệp vụ**: tuổi âm |
| 500 | Internal Server Error | Lỗi server → gần như luôn là bug |

### 13.5. Các khái niệm API Testing cần nhớ

- **Request** = Method + URL + Headers + Body. **Response** = Status Code + Headers + Body.
- **Path param** xác định resource (`/users/2`); **Query param** lọc/sắp xếp/phân trang (`?page=1&limit=10`).
- **Authentication** (bạn là ai → 401) vs **Authorization** (bạn được làm gì → 403).
- **Bearer Token**: `Authorization: Bearer <token>`; test: không token, token sai, hết hạn, sai chủ sở hữu.
- **API Contract** (Swagger/OpenAPI) = requirement của API Testing.
- **Status 200 chưa chắc Pass** → kiểm tra body, headers, response time, dữ liệu nhạy cảm, database.
- **Input sai phải trả 4xx, không được trả 500.**
- **Công cụ:** cURL (`-X`, `-H`, `-d`, `-i`), Hoppscotch (biến `<<token>>`, Pre-request Script, Tests), JMeter (Thread Group, HTTP Request, CSV Data Set Config, Assertion, Report) — xem bảng 13.14.
- **Công thức test một API:** Positive → Negative → Validation (EP/BVA) → Auth (401/403) → Verify DB → Bảo mật dữ liệu trả về.

### 13.6. Các Locator trong Selenium

| Ưu tiên | Locator | Ví dụ |
|---|---|---|
| 1 | ID | `By.id("username")` |
| 2 | Name | `By.name("password")` |
| 3 | CSS Selector | `By.cssSelector("button[type='submit']")` |
| 4 | XPath (relative) | `By.xpath("//button[text()='Login']")` |
| — | Link Text / Partial Link Text | `By.linkText("Forgot your password?")` |
| — | Class Name / Tag Name | `By.className("btn-primary")`, `By.tagName("a")` |

- **CSS vs XPath:** CSS ngắn, nhanh; XPath tìm được theo **text** và **đi lên phần tử cha**.
- **Tránh:** Absolute XPath, index, id/class sinh động.
- **findElement** → 1 element / `NoSuchElementException`. **findElements** → List / rỗng.
- **Alert:** `switchTo().alert()` → `accept()` / `dismiss()`. **iframe:** `switchTo().frame()` → `defaultContent()`. **Window:** `getWindowHandles()` → `switchTo().window()`. **Dropdown `<select>`:** class `Select`.

### 13.7. Các loại Wait

| Loại | Đặc điểm | Khi nào dùng |
|---|---|---|
| Implicit Wait | Global, chờ element có trong DOM | Thiết lập đơn giản |
| **Explicit Wait** | `WebDriverWait` + `ExpectedConditions`, chờ điều kiện cụ thể | **Ưu tiên**: element sau AJAX, loading, clickable, URL đổi |
| Fluent Wait | Explicit + tùy chỉnh polling, ignoring | Chờ lâu, polling riêng |
| Thread.sleep() | Chờ cứng, không điều kiện | Hạn chế (chậm + flaky) |

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("welcome")));
```

- **Timeout** = thời gian chờ tối đa → hết giờ: Implicit → `NoSuchElementException`; Explicit → `TimeoutException`.
- **Không trộn** Implicit và Explicit Wait.

### 13.8. Những kiến thức Automation Testing cần nhớ

- **Nên automation:** lặp lại nhiều (regression, smoke), ổn định, luồng quan trọng, nhiều dữ liệu/trình duyệt.
- **Không nên:** chạy 1–2 lần, exploratory, UX, chức năng thay đổi liên tục, CAPTCHA/OTP.
- **Automation không thay thế hoàn toàn Manual** — bổ trợ nhau.
- **CI/CD:** push code → build → chạy automation → report → deploy; automation là quality gate.
- **Java cho Selenium:** Class/Object, Constructor, Inheritance (`BaseTest`), Encapsulation (`private` locator), Interface (`WebDriver driver = new ChromeDriver()`), `try-catch`, List/Set/Map, `equals()` để so sánh chuỗi.
- **Framework:** POM (Page = locator + action; Test = kịch bản + assertion), Test Data & Config tách khỏi code, Assertion, TestNG (`@BeforeMethod`, `@Test`, `@AfterMethod`), Report, Reusable Method (`BasePage`).
- **Playwright:** Microsoft; Chromium/Firefox/WebKit; **Auto-wait**; `expect` tự retry; Browser → Context (như ẩn danh) → Page (tab); locator `get_by_role`, `get_by_label`, `get_by_text`, `get_by_test_id`.

### 13.9. Các câu hỏi tình huống quan trọng — công thức 1 dòng

| Tình huống | Công thức |
|---|---|
| Requirement không rõ | Không đoán → đọc lại → hỏi BA/PO cụ thể → ghi nhận văn bản → làm phần đã rõ |
| Dev không đồng ý bug | Reproduce lại → đối chiếu requirement → thêm evidence → trao đổi → nhờ BA/PO |
| Bug trước release | Xác nhận → đánh giá ảnh hưởng → báo ngay → team quyết định → retest + regression |
| Thiếu thời gian | Risk-based: smoke → business critical → mới đổi → hay lỗi; báo sớm phần chưa test |
| TC pass, user vẫn lỗi | Thu thập thông tin → reproduce → tìm khác biệt → log bug → bổ sung test case |
| API đúng, UI sai | DevTools Network/Console → lỗi frontend → log bug kèm response |
| UI/API/DB lệch | DB → API → UI; chỗ đầu tiên lệch là nơi có lỗi |
| Auto fail, manual pass | Phân tích log/screenshot → script / môi trường / bug thật |
| Script flaky | Wait, locator, phụ thuộc giữa test, dữ liệu dùng chung |
| Chức năng mới chưa có TC | Requirement → hỏi → scenario → test case → review → execute |

### 13.10. Lỗi Automation thường gặp

| Lỗi / hiện tượng | Nguyên nhân thường gặp | Cách xử lý | Mã |
|---|---|---|---|
| `NoSuchElementException` | Element tải chậm, nằm trong iframe/tab mới, bước trước bị lỗi | Explicit Wait, switch frame/window, xem screenshot | SI14 |
| `ElementClickInterceptedException` | Loading, popup, banner, header cố định che element | Chờ loading biến mất → `elementToBeClickable`; đóng popup; cuộn element | SI15 |
| `ElementNotInteractableException` | Element bị ẩn/disable, locator khớp bản ẩn, menu chưa mở | Locator chỉ khớp element hiển thị; mở menu; chờ visible/clickable | SI16 |
| `StaleElementReferenceException` | Trang/bảng tải lại sau khi đã lấy element | Tìm lại element; Page Object lưu `By`; `stalenessOf` | SI17 |
| `TimeoutException` | Locator sai, điều kiện chờ không phù hợp, môi trường chậm, bug | Đọc lỗi + screenshot; kiểm tra locator/điều kiện; chỉnh timeout hợp lý hoặc log bug | SI18 |
| Đọc phải giá trị cũ | Text cập nhật bất đồng bộ sau thao tác | `textToBe`, chờ loading biến mất | SI19 |
| Dữ liệu tải động | Dropdown phụ thuộc, lazy loading khi cuộn | `numberOfElementsToBeMoreThan` | SI20 |
| Toast biến mất trước khi kiểm tra | Đọc quá muộn (do sleep) | Chờ hiển thị và đọc ngay | SI21 |
| Kiểm tra "biến mất" rất chậm | Trộn Implicit + Explicit Wait | Implicit = 0, `invisibilityOfElementLocated` | SI22 |
| Lần 2 fail / chạy cả suite fail | Dữ liệu trùng, test phụ thuộc nhau | Dữ liệu unique, test độc lập | SI23 |
| Nhiều test fail cùng một element | UI thay đổi, id động | Xác nhận thay đổi; sửa locator trong Page Object | SI24 |
| Pass trên máy, fail headless/CI | Kích thước cửa sổ, tốc độ, phiên bản trình duyệt | Cố định window size, Explicit Wait, screenshot | SI25 |
| Playwright strict mode / Timeout | Locator khớp nhiều element; element bị che/ẩn | Locator cụ thể hơn; đọc call log | SI27 |

### 13.11. Java & OOP

| Chủ đề | Nhớ nhanh |
|---|---|
| JDK / JRE / JVM | JDK (phát triển, có `javac`) ⊃ JRE (chạy) ⊃ JVM (máy ảo chạy bytecode) |
| Kiểu dữ liệu | 8 kiểu nguyên thủy: byte, short, int, long, float, double, char, boolean; String là kiểu tham chiếu |
| `==` vs `equals()` | `==` so sánh tham chiếu; `equals()` so sánh nội dung |
| Array vs ArrayList | Cố định, `length` / tự mở rộng, `size()` |
| `static` / `final` | Thuộc class / không thay đổi được |
| Checked vs Unchecked | Bắt buộc xử lý (IOException) / kế thừa RuntimeException (NullPointerException, NoSuchElementException) |
| 4 tính chất OOP | Encapsulation (locator `private`), Inheritance (`LoginTest extends BaseTest`), Polymorphism (`WebDriver driver = new ChromeDriver()`), Abstraction (abstract `BasePage`, interface `WebDriver`) |
| Overloading vs Overriding | Cùng class, khác tham số / class con viết lại, cùng tham số, `@Override` |
| Abstract class vs Interface | Có code chung, `extends` một / hợp đồng, `implements` nhiều |

### 13.12. TestNG

```text
@BeforeSuite → @BeforeTest → @BeforeClass → @BeforeMethod → @Test → @AfterMethod → @AfterClass → @AfterTest → @AfterSuite
```

| Tính năng | Cách dùng |
|---|---|
| Hard / Soft Assert | `Assert` (dừng ngay) / `SoftAssert` + `assertAll()` |
| Data-driven | `@DataProvider` trả `Object[][]` + `@Test(dataProvider = "...")` |
| Parameterized | `@Parameters` + `<parameter>` trong testng.xml, `@Optional` |
| Groups / Filter | `@Test(groups = "smoke")` + `include` / `exclude` |
| Exception | `@Test(expectedExceptions = ...)`, `Assert.assertThrows` |
| Timeout / Retry | `@Test(timeOut = 30000)` / `IRetryAnalyzer` + `retryAnalyzer` |
| Parallel | `parallel="methods"` + `thread-count`, `ThreadLocal<WebDriver>` |
| ITestContext | Chia sẻ dữ liệu trong `<test>`: `setAttribute` / `getAttribute` |
| Listener | `ITestListener.onTestFailure` → chụp screenshot |

### 13.13. PostgreSQL: ER, DDL, DML

- **ER:** Entity → bảng, Attribute → cột, Relationship → khóa ngoại; n-n cần **bảng trung gian**.
- **Nhóm lệnh:** DDL (CREATE, ALTER, DROP, TRUNCATE) · DML (INSERT, UPDATE, DELETE) · DQL (SELECT) · DCL (GRANT, REVOKE) · TCL (BEGIN, COMMIT, ROLLBACK).
- **Constraints:** PRIMARY KEY, REFERENCES, NOT NULL, UNIQUE, CHECK, DEFAULT.
- **DELETE** (theo WHERE) · **TRUNCATE** (xóa hết, giữ bảng) · **DROP** (xóa cả bảng).
- **PostgreSQL:** cổng 5432, tài khoản `postgres`, pgAdmin / psql; `LIKE` phân biệt hoa/thường → `ILIKE`; nối chuỗi `||`; `RETURNING`; tiền dùng `NUMERIC`.

```sql
CREATE TABLE users (
    id     INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email  VARCHAR(100) NOT NULL UNIQUE
);
INSERT INTO users (email) VALUES ('auto1@test.com') RETURNING id;
UPDATE users SET email = 'auto2@test.com' WHERE email = 'auto1@test.com';
DELETE FROM users WHERE email LIKE 'auto%@test.com';
```

### 13.14. cURL, Hoppscotch, JMeter

```bash
curl -i -X POST "https://api.example.com/api/v1/login" -H "Content-Type: application/json" -d '{"email": "an@gmail.com", "password": "Abc@1234"}'
curl -b "sessionId=abc123" "https://api.example.com/api/v1/profile"     # gửi cookie
```

- **Cookie:** server gửi `Set-Cookie`, client gửi lại `Cookie`; thuộc tính HttpOnly, Secure, Expires, SameSite.
- **Hoppscotch:** biến `<<token>>`; Pre-request Script chạy trước, Tests chạy sau; `pw.test`, `pw.expect(pw.response.status).toBe(200)`, `pw.env.set("token", pw.response.body.token)`.
- **JMeter:** Thread Group → HTTP Request; Header / Cookie Manager; CSV Data Set Config (`${email}`); JSON Extractor (`$.token`); Response / JSON Assertion (case 4xx: tick Ignore Status); View Results Tree, Summary Report; `jmeter -n -t plan.jmx -l results.jtl -e -o report/`.

### 13.15. Git

```text
Working Directory --add--> Staging --commit--> Local Repository --push--> Remote
```

| Lệnh | Ý nghĩa |
|---|---|
| `clone` / `status` / `add` / `commit` / `push` / `pull` | Lấy repo / xem thay đổi / đưa vào staging / tạo commit / đẩy lên / kéo về |
| `fetch` vs `pull` | Chỉ tải về / tải về + merge |
| `switch -c` | Tạo và chuyển sang nhánh mới |
| `revert` vs `reset` | Commit đảo ngược (an toàn khi đã push) / đưa nhánh về commit cũ (chỉ khi chưa push) |
| `stash` / `stash pop` | Cất tạm / lấy lại thay đổi |

- **Conflict:** đọc phần giữa `<<<<<<<` `=======` `>>>>>>>` → giữ nội dung đúng → `add` → `commit` → chạy lại test.
- **Quy trình:** nhánh riêng → push → Pull Request → review → merge.

### 13.16. AI for Tester

- **LLM:** prompt → nội dung; token, context window.
- **Prompt tốt:** Vai trò – Bối cảnh – Nhiệm vụ – Ràng buộc – Định dạng. Kỹ thuật: zero-shot, few-shot, làm từng bước, chia nhỏ, lặp lại.
- **Ứng dụng:** phân tích requirement, test case & test data, SQL, API (cURL, script), automation (locator, script, giải thích lỗi), phân tích lỗi, báo cáo chất lượng.
- **Rủi ro:** hallucination → review và chạy thử; bảo mật/NDA → không đưa dữ liệu thật vào AI công cộng.

---

## 14. Mock Audit

### Vòng 1 — Khởi động

1. Please introduce yourself.
2. Theo bạn, Software Testing là gì? Mục đích của Testing là gì?
3. Một Test Case gồm những thành phần nào?
4. Smoke Testing và Sanity Testing khác nhau như thế nào?
5. Retesting và Regression Testing khác nhau như thế nào?
6. Severity và Priority khác nhau ra sao? Cho một ví dụ bug có Severity thấp nhưng Priority cao.

### Vòng 2 — Kiến thức nền

7. STLC gồm những giai đoạn nào? Trong mỗi giai đoạn Tester làm gì?
8. Ô nhập tuổi chỉ chấp nhận từ 18 đến 60. Bạn áp dụng Equivalence Partitioning và Boundary Value Analysis như thế nào?
9. Decision Table Testing được dùng khi nào? Cho ví dụ.
10. Một Bug Report tốt cần có những thông tin gì?

### Vòng 3 — SQL

11. Primary Key và Foreign Key khác nhau như thế nào?
12. Viết câu query lấy danh sách user có email đuôi `@gmail.com`, sắp xếp theo ngày tạo mới nhất.
13. WHERE và HAVING khác nhau như thế nào?
14. INNER JOIN và LEFT JOIN khác nhau như thế nào? Viết query tìm những user chưa có đơn hàng nào.
15. Viết query tìm những email bị trùng lặp trong bảng `users`.

### Vòng 4 — API Testing

16. PUT và PATCH khác nhau như thế nào?
17. Status code 401 và 403 khác nhau như thế nào?
18. Bạn sẽ test API Login như thế nào?
19. Trong Hoppscotch, bạn viết script kiểm tra status code và lưu token vào biến để dùng cho request khác như thế nào?
20. API trả về 200 nhưng dữ liệu trả về sai, bạn xử lý như thế nào?

### Vòng 5 — Automation, Selenium, Playwright

21. Những test case nào nên và không nên Automation?
22. Selenium có những loại locator nào? Bạn ưu tiên loại nào, vì sao?
23. Phân biệt Implicit Wait, Explicit Wait và Thread.sleep().
24. Page Object Model là gì? Vì sao cần tách Page và Test?
25. `findElement` và `findElements` khác nhau như thế nào?
26. Playwright khác Selenium ở những điểm nào? Auto-wait là gì?

### Vòng 6 — Tình huống và định hướng

27. Nếu requirement không rõ ràng, bạn sẽ làm gì?
28. Nếu dữ liệu trên UI, API và Database không khớp nhau, bạn sẽ bắt đầu kiểm tra từ đâu?
29. Automation test bị fail nhưng khi test thủ công thì pass. Bạn xử lý thế nào?
30. Nếu không đủ thời gian test toàn bộ chức năng, bạn ưu tiên như thế nào?
31. Điểm yếu của bạn là gì và bạn đang cải thiện như thế nào?
32. Bạn muốn phát triển như thế nào trong 2–3 năm tới?

### Vòng 7 — Java, TestNG, SQL, AI, Git

33. JDK, JRE, JVM khác nhau thế nào? `==` và `equals()` khác nhau thế nào khi so sánh String?
34. OOP có 4 tính chất nào? Overloading và Overriding khác nhau thế nào?
35. TestNG có những annotation nào và thứ tự chạy ra sao?
36. Soft Assert và Hard Assert khác nhau thế nào? Làm sao chạy một test với nhiều bộ dữ liệu trong TestNG?
37. Viết câu lệnh tạo bảng `users` có khóa chính và email không được trùng. DELETE, TRUNCATE và DROP khác nhau thế nào?
38. Bạn dùng AI hỗ trợ công việc testing như thế nào và cần lưu ý gì?
39. `git pull` và `git fetch` khác nhau thế nào? Bạn xử lý merge conflict ra sao?
40. Viết lệnh cURL gọi API đăng nhập. Trong JMeter, làm sao chạy API với nhiều bộ dữ liệu từ file CSV?

**Thang tự chấm:** 2 = đúng, đủ ý, có ví dụ · 1 = đúng một phần · 0 = sai hoặc không trả lời được. Đạt từ 64/80 là sẵn sàng.

---

## 15. Mock Audit Answer Key

**1. Self Introduction** *(Mục 1)*
3 đoạn: **Bản thân** (tên, Fresher Full Stack Tester tại FPT Software Nha Trang, ngành Computer Science, Intern → Fresher, 4 tháng kinh nghiệm dự án thực tế) → **Kinh nghiệm** (requirement, test case, execution, Jira bug report, Postman, SQL, Agile/Scrum) → **Định hướng** (đang học Selenium Java, mục tiêu vững cả manual và automation). Khoảng 45–60 giây, nói chậm, rõ.

**2. Software Testing và mục đích** *(T01, T02)*
Quá trình kiểm tra, đánh giá phần mềm có đúng requirement không và tìm lỗi trước khi đến tay người dùng; gồm Static và Dynamic Testing. Mục đích: tìm defect sớm, xác nhận requirement, giảm rủi ro, cung cấp thông tin để ra quyết định release, ngăn ngừa defect.

**3. Thành phần Test Case** *(T06)*
Test Case ID, Title, Requirement ID, Precondition, Test Data, Test Steps, Expected Result, Actual Result, Status, Priority. Mỗi test case một mục tiêu; Expected Result cụ thể, đo được.

**4. Smoke vs Sanity** *(T24, T25)*
Smoke: rộng, nông, trên build mới, quyết định build có test tiếp được không (Build Verification). Sanity: hẹp, sâu hơn, tập trung vào phần vừa sửa/thay đổi nhỏ.

**5. Retest vs Regression** *(T27)*
Retest: chạy lại đúng các bước của bug để xác nhận đã fix. Regression: kiểm tra các chức năng cũ/liên quan có bị ảnh hưởng bởi thay đổi. Retest trước, regression sau.

**6. Severity vs Priority** *(T20)*
Severity = mức độ ảnh hưởng (thường tester đánh giá). Priority = mức độ cần sửa gấp (PO/PM quyết định theo business). Ví dụ Severity thấp – Priority cao: sai logo/tên công ty ở trang chủ.

**7. STLC** *(T14)*
Requirement Analysis (đọc hiểu, đặt câu hỏi) → Test Planning (scope, estimate, rủi ro) → Test Case Development (test case, test data, review) → Test Environment Setup (môi trường, smoke) → Test Execution (chạy test, log bug, retest, regression) → Test Cycle Closure (exit criteria, test summary report, lessons learned).

**8. EP + BVA cho tuổi 18–60** *(T35, T36, T39)*
EP: < 18 (invalid, ví dụ 10), 18–60 (valid, ví dụ 35), > 60 (invalid, ví dụ 70), không phải số, để trống. BVA: 17, 18, 60, 61 (thêm 19, 59 nếu 3-value).

**9. Decision Table** *(T37)*
Dùng khi kết quả phụ thuộc tổ hợp nhiều điều kiện (business rule). Số tổ hợp tối đa 2ⁿ. Ví dụ: VIP? × Đơn ≥ 500k? → 4 rule: 15%, 10%, 5%, 0%.

**10. Bug Report tốt** *(T19, EX04)*
Summary theo dạng [Module] + vấn đề + điều kiện; Environment/Build; Precondition; Steps to Reproduce; Test Data; Expected; Actual; Severity; Priority; Evidence (screenshot, video, log, request/response, SQL). Reproduce trước khi log, kiểm tra trùng, 1 bug = 1 report.

**11. Primary Key vs Foreign Key** *(SQL03, SQL04)*
PK: xác định duy nhất bản ghi, unique, not null, 1 PK/bảng. FK: tham chiếu PK bảng khác, được trùng, đảm bảo toàn vẹn tham chiếu; là căn cứ để JOIN.

**12. Query email @gmail.com** *(SQL12, SQL09)*

```sql
SELECT * FROM users
WHERE email LIKE '%@gmail.com'
ORDER BY created_at DESC;
```

**13. WHERE vs HAVING** *(SQL19)*
WHERE lọc từng dòng trước GROUP BY, không dùng hàm tổng hợp. HAVING lọc nhóm sau GROUP BY, dùng với hàm tổng hợp. Thứ tự: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.

**14. INNER vs LEFT JOIN + user chưa có đơn** *(SQL21, SQL22)*
INNER JOIN: chỉ phần khớp ở cả hai bảng. LEFT JOIN: toàn bộ bảng trái + phần khớp, không khớp là NULL.

```sql
SELECT u.id, u.full_name
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.id IS NULL;
```

**15. Email trùng lặp** *(SQL18, SQL34)*

```sql
SELECT email, COUNT(*) AS so_lan
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
```

**16. PUT vs PATCH** *(API10)*
PUT cập nhật toàn bộ resource (gửi đủ các trường, trường thiếu có thể bị ghi đè). PATCH cập nhật một phần (chỉ gửi trường cần đổi). Test PATCH: các trường không gửi phải giữ nguyên.

**17. 401 vs 403** *(API15)*
401: chưa xác thực — thiếu/sai/hết hạn token ("Bạn là ai?"). 403: đã xác thực nhưng không có quyền ("Bạn không được phép").

**18. Test API Login** *(API31)*
Positive: đúng thông tin → 200 + token, token dùng được. Negative: sai password / email không tồn tại → 401, message chung. Validation: thiếu trường, để trống, sai định dạng → 400. Tài khoản bị khóa/chưa kích hoạt, khóa sau nhiều lần sai (nếu có rule). Response không chứa password; response time.

**19. Hoppscotch: kiểm tra status và lưu token** *(API26)*

```javascript
pw.test("Status code is 200", () => {
  pw.expect(pw.response.status).toBe(200);
});
pw.env.set("token", pw.response.body.token);
```

Các request sau dùng header `Authorization: Bearer <<token>>`.

**20. Status 200 nhưng dữ liệu sai** *(API37)*
Xác nhận expected theo requirement/contract → kiểm tra request (môi trường, token, tham số) → đối chiếu DB (DB đúng – response sai: lỗi API; DB sai: lỗi lưu/xử lý) → reproduce, thử dữ liệu khác → log bug kèm request, response, SQL. Status 200 không có nghĩa là Pass.

**21. Nên / không nên automation** *(AT05, AT06)*
Nên: regression, smoke, lặp lại nhiều, ổn định, luồng quan trọng, nhiều dữ liệu/trình duyệt. Không nên: chạy 1–2 lần, exploratory, UX/giao diện, chức năng thay đổi liên tục, CAPTCHA/OTP.

**22. Locator** *(SE04, SE08)*
8 loại: ID, Name, Class Name, Tag Name, Link Text, Partial Link Text, CSS Selector, XPath. Ưu tiên ID → Name → CSS → Relative XPath vì tiêu chí **duy nhất và ổn định**; tránh absolute XPath, index, id/class sinh động.

**23. Implicit vs Explicit vs Thread.sleep** *(SE17–SE21)*
Implicit: global, chờ element có trong DOM cho mọi findElement. Explicit: `WebDriverWait` + `ExpectedConditions`, chờ điều kiện cụ thể (visible, clickable) — ưu tiên dùng. Thread.sleep: chờ cứng, không điều kiện → chậm, flaky. Không trộn Implicit với Explicit.

**24. POM** *(SE24, SE25)*
Mỗi trang là một class chứa locator + action; test class chỉ gọi method và assert. Lợi ích: locator đổi chỉ sửa một chỗ, tái sử dụng, dễ đọc, giảm trùng lặp.

**25. findElement vs findElements** *(SE09)*
findElement: trả 1 WebElement, không thấy → NoSuchElementException. findElements: trả List, không thấy → List rỗng; dùng để đếm hoặc kiểm tra element không tồn tại.

**26. Playwright vs Selenium, Auto-wait** *(PW02, PW03)*
Playwright (Microsoft): auto-wait, `expect` tự retry, setup nhanh, Browser Context, công cụ debug (codegen, trace). Selenium: lâu đời, cộng đồng lớn, nhiều ngôn ngữ, cần Explicit Wait. Auto-wait: tự kiểm tra element attached, visible, stable, nhận sự kiện, enabled trước khi thao tác → ít flaky.

**27. Requirement không rõ** *(SI01)*
Không tự đoán → đọc lại tài liệu liên quan → ghi câu hỏi cụ thể kèm ví dụ, hỏi BA/PO → ghi nhận câu trả lời trên Jira/Q&A log → viết test case phần đã rõ, đánh dấu pending phần chưa rõ.

**28. UI/API/DB không khớp** *(SI07)*
Đi theo luồng dữ liệu: DB (đúng với input và rule?) → API (khớp DB?) → UI (khớp API?). Chỗ đầu tiên lệch là nơi có lỗi. Kiểm tra thêm môi trường, cache, múi giờ.

**29. Automation fail, manual pass** *(SI12)*
Đọc lỗi, stack trace, screenshot → phân loại: script (locator, wait, data, expected cũ) / môi trường / bug thật khi thao tác nhanh → debug từng bước → sửa script hoặc log bug. Không chạy lại đến khi pass rồi bỏ qua.

**30. Thiếu thời gian** *(SI04)*
Risk-based: smoke → chức năng business critical → phần mới thay đổi → module hay lỗi → test case priority cao, luồng chính trước. Báo sớm cho lead phần không kịp test, ghi rõ trong báo cáo.

**31. Điểm yếu** *(EX11)*
Điểm yếu thật + hành động cải thiện cụ thể. Ví dụ: kinh nghiệm Automation trong dự án thực tế còn hạn chế → đang học Selenium Java theo kế hoạch, luyện viết script, tìm hiểu POM.

**32. Định hướng 2–3 năm** *(EX14)*
Năm đầu: vững manual, API, SQL, nghiệp vụ dự án; hoàn thành Selenium Java và áp dụng khi có cơ hội. 2–3 năm: Full Stack Tester vững cả manual và automation, viết và bảo trì script trong framework dự án, hiểu automation trong CI/CD.

**33. JDK/JRE/JVM, `==` và `equals()`** *(J01, J05)*
JDK (bộ phát triển, có `javac`) ⊃ JRE (môi trường chạy) ⊃ JVM (máy ảo chạy bytecode). `==` so sánh tham chiếu; `equals()` so sánh nội dung — so sánh text luôn dùng `equals()`.

**34. 4 tính chất OOP, Overloading và Overriding** *(OOP01, OOP02)*
Encapsulation, Inheritance, Polymorphism, Abstraction — mỗi tính chất kèm một ví dụ trong framework. Overloading: cùng class, cùng tên, khác tham số. Overriding: class con viết lại method của class cha, cùng tham số, đánh dấu `@Override`.

**35. Annotation TestNG** *(TNG02)*
@BeforeSuite → @BeforeTest → @BeforeClass → @BeforeMethod → @Test → @AfterMethod → @AfterClass → @AfterTest → @AfterSuite. @BeforeMethod/@AfterMethod chạy quanh mỗi @Test (mở/đóng trình duyệt); @BeforeTest gắn với thẻ `<test>` trong testng.xml.

**36. Soft/Hard Assert, Data-driven** *(TNG03, TNG05)*
Hard Assert dừng ngay khi fail; Soft Assert chạy tiếp và tổng hợp bằng `assertAll()`. Data-driven: `@DataProvider` trả về `Object[][]`, `@Test(dataProvider = "...")` chạy test một lần cho mỗi hàng dữ liệu.

**37. CREATE TABLE, DELETE/TRUNCATE/DROP** *(SQL41, SQL42)*

```sql
CREATE TABLE users (
    id     INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email  VARCHAR(100) NOT NULL UNIQUE
);
```

DELETE (DML): xóa các dòng theo WHERE. TRUNCATE (DDL): xóa toàn bộ dữ liệu, giữ cấu trúc. DROP (DDL): xóa cả bảng.

**38. AI trong testing** *(AI01, AI02, AI03, AI09)*
Dùng để phân tích requirement, gợi ý test case và test data, viết SQL, sinh request/script API, hỗ trợ script automation, phân tích log, soạn báo cáo. Prompt gồm vai trò, bối cảnh, nhiệm vụ, ràng buộc, định dạng. Lưu ý: hallucination → luôn review và chạy thử; không đưa dữ liệu dự án/khách hàng vào AI công cộng.

**39. pull và fetch, merge conflict** *(GIT05, GIT06)*
`fetch`: tải về, chưa gộp; `pull` = `fetch` + `merge`. Conflict: đọc phần giữa `<<<<<<<`, `=======`, `>>>>>>>` → giữ nội dung đúng (trao đổi với người sửa nếu cần) → xóa ký hiệu → `add` → `commit` → chạy lại test.

**40. cURL, JMeter với CSV** *(API23, API29)*

```bash
curl -i -X POST "https://api.example.com/api/v1/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "an@gmail.com", "password": "Abc@1234"}'
```

JMeter: CSV Data Set Config (file, tên biến) → dùng `${email}`, `${password}` trong HTTP Request → Response Assertion kiểm tra kết quả (case mong đợi 4xx tick Ignore Status) → Loop Count bằng số dòng dữ liệu.

---

## 16. Study Priority

### Trọng số chấm điểm (Interview Evaluation)

| Nhóm | Tiêu chí | Trọng số | Mục ôn |
|---|---|---|---|
| Software Technology | Basic Java | 10% | Mục 3 |
| | Unit Test – TestNG | 10% | Mục 4 |
| | SQL (ER Model, DML, DDL) | 10% | Mục 5 |
| | AI for Tester | 7% | Mục 6 |
| | Software Testing Foundation | 10% | Mục 2 |
| Design | OOP · Page Object Model | 5% · 5% | Mục 3 · Mục 7 |
| Experience | Web Automation Test · API Testing · Git | 10% · 10% · 5% | Mục 7 · Mục 8 · Mục 9 |
| Work Hard | Working mindset | 5% | Mục 11 |
| Soft skill | Communication · Problem solving · Teamwork | 3% · 3% · 3% | Mục 10 · Mục 11 |
| Language | English (Listening, Speaking, Writing, Reading) | 4% | Mục 1 |

### Priority 1 — Must Know (chắc chắn cần nắm)

| Nhóm | Nội dung | Mã |
|---|---|---|
| Self Introduction & English | Bài giới thiệu, trả lời tiếng Anh, bug report tiếng Anh | EN01–EN05 |
| Software Testing Foundation | Khái niệm cơ bản, STLC, Bug Report, Severity/Priority, Defect Life Cycle, Testing Types, EP/BVA | T01–T07, T11, T14, T19–T21, T23–T27, T32, T35–T36, T39 |
| Java | JDK/JRE/JVM, kiểu dữ liệu, vòng lặp, Array/ArrayList, `==`/`equals()`, static/final, exception, bài tập code | J01–J08 |
| OOP | 4 tính chất, Overloading/Overriding, Abstract class/Interface | OOP01–OOP03 |
| TestNG | Annotation & thứ tự, Assertion, testng.xml, DataProvider, Parameters, Groups, Timeout & Retry | TNG01–TNG07, TNG09 |
| SQL | Query cơ bản, JOIN, GROUP BY/HAVING, PK/FK; ER Model, PostgreSQL, DDL, DML | SQL03–SQL04, SQL06–SQL09, SQL12–SQL13, SQL15–SQL22, SQL36–SQL43 |
| AI for Tester | GenAI, rủi ro, Prompt Engineering, ứng dụng cho SQL/API/Automation, trải nghiệm thật | AI01–AI03, AI07–AI09 |
| Selenium & POM | Automation cơ bản, Locator, thao tác, Wait, POM | AT01, AT04–AT07, SE04, SE08–SE10, SE16–SE21, SE24–SE25 |
| API | Fundamentals, HTTP Methods, Status Codes, Auth; cURL, Cookie, Hoppscotch, thiết kế test case, JMeter; Login/CRUD | API01–API02, API05, API09–API10, API12–API16, API21, API23–API29, API31–API38 |
| Git | Khái niệm, lệnh cơ bản, branch & Pull Request, pull/fetch, conflict | GIT01–GIT06 |
| Tình huống | Quy trình testing + Automation/Wait | SI01–SI04, SI07, SI12–SI15, SI17 |
| Kinh nghiệm & thái độ | Công việc dự án, bug report, Postman, SQL, Automation đang học, điểm mạnh/yếu, working mindset, communication, problem solving, teamwork | EX01–EX11, SK01, SK03–SK05 |

### Priority 2 — Should Know (nên nắm)

| Nhóm | Nội dung | Mã |
|---|---|---|
| Software Testing Foundation | Các khái niệm còn lại, Tester Competency, quy trình ISTQB | T08–T10, T12–T13, T15–T18, T22, T28–T31, T34, T37–T38, T40–T41 |
| Java & OOP trong Selenium | `this`/`super`, Class/Object, Constructor, Inheritance, Encapsulation, Interface, Exception, Collections | OOP04, J09–J16 |
| TestNG | Exception test, Parallel, ITestContext, priority/dependsOnMethods, Listener | TNG08, TNG10–TNG13 |
| SQL | Các câu còn lại, toán tử PostgreSQL | SQL01–SQL02, SQL05, SQL10–SQL11, SQL14, SQL23–SQL35, SQL44 |
| AI for Tester | Kỹ thuật prompt, AI trong defect analysis và reporting | AI04–AI06 |
| Selenium & Framework | WebDriver, CSS/XPath, Dropdown, Alert, iframe, Window, Framework | SE01–SE03, SE05–SE07, SE11–SE15, SE22–SE23, SE26–SE31 |
| API | REST, Endpoint, Contract, Idempotent, Headers, Params, JSON, Bearer Token, JMeter report, Validation, Auth testing | API03–API04, API06–API08, API11, API17–API20, API22, API30, API39–API41 |
| Git | `.gitignore`, revert/reset/stash | GIT07–GIT08 |
| Tình huống | Các tình huống còn lại | SI05–SI06, SI08–SI11, SI16, SI18–SI27 |
| Định hướng & tự học | Khó khăn, deadline, 2–3 năm, vì sao automation, tự học | EX12–EX17, SK02, SK06 |

### Priority 3 — Nice to Know (bổ sung nếu còn thời gian)

| Nhóm | Nội dung | Mã |
|---|---|---|
| Testing | Black-box / White-box / Grey-box | T33 |
| Automation | Vì sao cần automation, ưu nhược điểm, Regression & CI/CD | AT02–AT03, AT08–AT09 |
| Playwright (phụ lục) | Playwright là gì, so với Selenium, Auto-wait, ví dụ test | PW01–PW04 |
| Đọc thêm | Kiến thức nâng cao trong `01_sql.md`, `02_selenium_java.md` | — |
