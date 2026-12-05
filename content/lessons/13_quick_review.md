# Quick Review — Ôn nhanh trước giờ Audit

> Đọc trong 15–30 phút trước buổi Audit.


## 13.1. Các khái niệm Testing cần nhớ

| Khái niệm | Nhớ trong 1 câu |
|---|--- |
| Software Testing | Kiểm tra + đánh giá chất lượng, tìm lỗi sớm; gồm Static và Dynamic |
| QA vs QC | QA = quy trình, phòng ngừa; QC = sản phẩm, phát hiện; Testing thuộc QC |
| Verification vs Validation | Build the product **right** (đúng spec) vs build the **right** product (đúng nhu cầu); cả hai đều có thể dùng static lẫn dynamic |
| SDLC | Requirement → Design → Development → Testing → Deployment → Maintenance; Waterfall (tuần tự), V-Model (mỗi giai đoạn phát triển có mức test tương ứng), Agile (lặp theo sprint) |
| Scrum | 3 vai trò: PO, Scrum Master, Developers (gồm tester) · 5 sự kiện: Sprint, Planning, Daily, Review, Retrospective · 3 artifact: Product Backlog, Sprint Backlog, Increment (+ DoD) |
| Error → Defect → Failure | Con người sai → lỗi trong code → kết quả sai khi chạy; Bug = Defect |
| Test Scenario vs Test Case | What to test (tổng quát) vs How to test (chi tiết) |
| Test Plan | Scope, Approach, Resources, Schedule, Environment, Entry/Exit, Risks |
| Expected vs Actual | Expected viết trước theo requirement; khác Actual → Fail → log bug |
| Test Coverage | Số requirement có test case / tổng requirement; theo dõi bằng RTM |
| STLC | Requirement Analysis → Planning → Test Case Dev → Env Setup → Execution → Closure |
| Bug Report | Summary, Env, Precondition, Steps, Data, Expected, Actual, Severity, Priority, Evidence |
| Severity vs Priority | Mức độ ảnh hưởng (Tester) vs Mức độ khẩn cấp (PO/PM) |
| Defect Life Cycle | New → Assigned → Open → Fixed → Retest → Closed / Reopened |
| 7 nguyên tắc | Có lỗi ≠ hết lỗi; không test hết được; test sớm; lỗi tập trung; tests wear out; theo ngữ cảnh; hết lỗi ≠ đúng nhu cầu |

## 13.2. Các Testing Types dễ bị nhầm lẫn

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

## 13.3. Các SQL Query cơ bản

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

## 13.4. HTTP Methods và Status Codes quan trọng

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
| 201 | Created | Tạo mới thành công (POST; PUT nếu tạo mới) |
| 202 | Accepted | Đã nhận, xử lý sau (job) — chưa phải đã xong |
| 204 | No Content | Thành công, không có body |
| 400 | Bad Request | Sai **hình thức**: thiếu trường, sai kiểu, JSON lỗi |
| 401 | Unauthorized | Chưa **xác thực**: thiếu/sai/hết hạn token |
| 403 | Forbidden | Không có **quyền** (có thể trả 404 để ẩn resource) |
| 404 | Not Found | Không tìm thấy resource |
| 405 | Method Not Allowed | Sai method; header `Allow` liệt kê method được phép |
| 409 | Conflict | **Xung đột**: email đã tồn tại, hủy đơn đã giao |
| 415 | Unsupported Media Type | Sai `Content-Type` / loại body |
| 422 | Unprocessable Content | Sai **nghiệp vụ**: tuổi âm (tên cũ: Unprocessable Entity) |
| 429 | Too Many Requests | Vượt rate limit; `Retry-After` |
| 500 | Internal Server Error | Lỗi ứng dụng → gần như luôn là bug |
| 502 | Bad Gateway | Gateway nhận phản hồi lỗi từ service phía sau (deploy, crash) |
| 503 | Service Unavailable | Tạm thời không phục vụ: bảo trì, quá tải |
| 504 | Gateway Timeout | Service phía sau trả lời quá chậm; API ghi → kiểm tra DB trước khi gửi lại |

- Nhóm: 1xx thông tin · 2xx thành công · 3xx chuyển hướng · 4xx lỗi client · 5xx lỗi server.
- **Non-2xx chưa chắc là bug**: case negative trả đúng mã lỗi theo contract = Pass; 502/503/504 → kiểm tra môi trường trước khi kết luận.

## 13.5. Các khái niệm API Testing cần nhớ

- **Request** = Method + URL + Headers + Body. **Response** = Status Code + Headers + Body.
- **Path param** xác định resource (`/users/2`); **Query param** lọc/sắp xếp/phân trang (`?page=1&limit=10`).
- **Authentication** (bạn là ai → 401) vs **Authorization** (bạn được làm gì → 403).
- **Bearer Token**: `Authorization: Bearer <token>`; test 401: không token, token sai, hết hạn, sai scheme. Dùng token của user khác để xem dữ liệu không phải của mình là test **phân quyền** → 403/404.
- **Token & session**: access token ngắn hạn, refresh token xin token mới; JWT có `exp`; dùng token cũ sau logout → 401 **nếu requirement yêu cầu thu hồi**.
- **API Contract** (Swagger/OpenAPI) = requirement của API Testing.
- **Status 200 chưa chắc Pass** → kiểm tra body, schema, headers, response time, dữ liệu nhạy cảm, database.
- **Input sai phải trả 4xx, không được trả 500.**
- **API chaining**: lưu `token`, `id` từ response trước cho request sau; request đầu chuỗi fail thì các request sau fail theo.
- **Công cụ:** cURL (`-X`, `-H`, `-d`, `-i`), Hoppscotch (biến `<<token>>`, Pre-request Script, Tests), Postman/Bruno (`{{token}}`), JMeter (Thread Group, HTTP Request, CSV Data Set Config, Assertion, Report) — xem bảng 13.14.
- **Công thức test một API** (giống Bài 8 §6): Positive → Validation (EP/BVA từng trường) → Auth (401/403) → Không tồn tại/Trùng → Verify DB; response nào cũng kiểm tra không lộ dữ liệu nhạy cảm.
- **Xử lý lỗi API** (Bài 8 §9): Context → Expected → Reproduce → Request → Response → Khoanh vùng → DB → **Classify** (bug / đúng thiết kế / môi trường / dữ liệu test / requirement chưa rõ) → Evidence → Report → Retest/Regression.

## 13.6. Các Locator trong Selenium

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

## 13.7. Các loại Wait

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

## 13.8. Những kiến thức Automation Testing cần nhớ

- **Nên automation:** lặp lại nhiều (regression, smoke), ổn định, luồng quan trọng, nhiều dữ liệu/trình duyệt.
- **Không nên:** chạy 1–2 lần, exploratory, UX, chức năng thay đổi liên tục, CAPTCHA/OTP.
- **Automation không thay thế hoàn toàn Manual** — bổ trợ nhau.
- **CI/CD:** push code → build → chạy automation → report → deploy; automation là quality gate.
- **Java cho Selenium:** Class/Object, Constructor, Inheritance (`BaseTest`), Encapsulation (`private` locator), Interface (`WebDriver driver = new ChromeDriver()`), `try-catch`, List/Set/Map, `equals()` để so sánh chuỗi.
- **Framework:** POM (Page = locator + action; Test = kịch bản + assertion), Test Data & Config tách khỏi code, Assertion, TestNG (`@BeforeMethod`, `@Test`, `@AfterMethod`), Report, Reusable Method (`BasePage`).
- **Playwright:** Microsoft; Chromium/Firefox/WebKit; **Auto-wait**; `expect` tự retry; Browser → Context (như ẩn danh) → Page (tab); locator `get_by_role`, `get_by_label`, `get_by_text`, `get_by_test_id`.

## 13.9. Các câu hỏi tình huống quan trọng — công thức 1 dòng

| Tình huống | Công thức |
|---|---|
| Requirement không rõ | Không đoán → đọc lại → hỏi BA/PO cụ thể → ghi nhận văn bản → làm phần đã rõ |
| Dev không đồng ý bug | Reproduce lại → đối chiếu requirement → thêm evidence → trao đổi → nhờ BA/PO |
| Bug trước release | Xác nhận → đánh giá ảnh hưởng → báo ngay → team quyết định → retest + regression |
| Thiếu thời gian | Risk-based: smoke → business critical → mới đổi → hay lỗi; báo sớm phần chưa test |
| TC pass, user vẫn lỗi | Thu thập thông tin → reproduce → tìm khác biệt → log bug → bổ sung test case |
| API đúng, UI sai | DevTools Network/Console → lỗi frontend → log bug kèm response |
| Tool chạy được, UI báo lỗi | Console (CORS?) → Network (payload, token, base URL) → Copy as cURL chạy lại: vẫn lỗi → backend/dữ liệu; chạy được → frontend/trình duyệt |
| UI/API/DB lệch | **Ghi**: request UI gửi → DB → response; **đọc**: DB → API → UI. Chỗ đầu tiên lệch là nơi có lỗi; request UI đã sai → frontend |
| API lỗi bất kỳ | Context → Expected → Reproduce → Request/Response → Khoanh vùng → DB → Classify → Evidence → Retest |
| 502/503 hàng loạt | Kiểm tra deploy/health → lỗi môi trường → báo theo quy trình, test Blocked, chạy lại sau |
| 504 với API ghi | Kiểm tra DB **trước khi** gửi lại (tránh dữ liệu trùng); so ngưỡng thời gian trong requirement |
| API phụ thuộc lỗi | Gọi thẳng API phụ thuộc → test Blocked; kiểm tra hệ thống báo lỗi thân thiện, không để dữ liệu dở dang |
| Auto fail, manual pass | Phân tích log/screenshot → script / môi trường / bug thật |
| Script flaky | Wait, locator, phụ thuộc giữa test, dữ liệu dùng chung |
| Chức năng mới chưa có TC | Requirement → hỏi → scenario → test case → review → execute |

## 13.10. Lỗi Automation thường gặp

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

## 13.11. Java & OOP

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

## 13.12. TestNG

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

## 13.13. PostgreSQL: ER, DDL, DML

- **ER:** Entity → bảng, Attribute → cột, Relationship → khóa ngoại; n-n cần **bảng trung gian**.
- **Nhóm lệnh:** DDL (CREATE, ALTER, DROP, TRUNCATE) · DML (INSERT, UPDATE, DELETE) · DQL (SELECT) · DCL (GRANT, REVOKE) · TCL (BEGIN, COMMIT, ROLLBACK).
- **Transaction:** nhóm câu lệnh thành công hết hoặc không gì cả (ACID). Đặt hàng lỗi giữa chừng → không được có đơn mà kho không trừ (hoặc ngược lại). Thử câu lệnh sửa dữ liệu: `BEGIN` → lệnh → `SELECT` kiểm tra → `ROLLBACK`; SQL client thường **auto-commit**.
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

## 13.14. cURL, Hoppscotch, Postman, JMeter

```bash
curl -i -X POST "https://api.example.com/api/v1/login" -H "Content-Type: application/json" -d '{"email": "an@gmail.com", "password": "Abc@1234"}'
curl -b "sessionId=abc123" "https://api.example.com/api/v1/profile"     # gửi cookie
```

- **Cookie:** server gửi `Set-Cookie`, client gửi lại `Cookie`; thuộc tính HttpOnly, Secure, Expires, SameSite.
- **Hoppscotch:** biến `<<token>>`; Pre-request Script chạy trước, Tests chạy sau; `pw.test`, `pw.expect(pw.response.status).toBe(200)`, `pw.env.set("token", pw.response.body.token)`.
- **Postman:** biến `{{token}}`; `pm.test`, `pm.response.to.have.status(200)`, `pm.environment.set("token", pm.response.json().token)`; Console xem request thật đã gửi; Newman chạy trong CI. **Bruno:** `{{token}}`, collection là file `.bru` trong Git, CLI `bru run`.
- **JMeter:** Thread Group → HTTP Request; Header / Cookie Manager; CSV Data Set Config (`${email}`); JSON Extractor (`$.token`); Response / JSON Assertion (case 4xx: tick Ignore Status); View Results Tree, Summary Report; `jmeter -n -t plan.jmx -l results.jtl -e -o report/`.

## 13.15. Git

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

## 13.16. AI for Tester

- **LLM:** prompt → nội dung; token, context window.
- **Prompt tốt:** Vai trò – Bối cảnh – Nhiệm vụ – Ràng buộc – Định dạng. Kỹ thuật: zero-shot, few-shot, làm từng bước, chia nhỏ, lặp lại.
- **Ứng dụng:** phân tích requirement, test case & test data, SQL, API (cURL, script), automation (locator, script, giải thích lỗi), phân tích lỗi, báo cáo chất lượng.
- **Rủi ro:** hallucination → review và chạy thử; bảo mật/NDA → không đưa dữ liệu thật vào AI công cộng.
