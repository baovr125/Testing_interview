# Bài 8 — API Testing: cURL, Hoppscotch, JMeter

> Trọng số Audit: **10%**

## 1. Khái niệm nền tảng

- **API** (Application Programming Interface): cầu nối giúp các phần mềm giao tiếp, trao đổi dữ liệu theo quy tắc thống nhất (ví dụ nhà hàng: khách = client, người phục vụ = API, bếp = server).
- **Client** gửi request (trình duyệt, app, Hoppscotch, cURL); **Server** xử lý, làm việc với database và trả response.
- **API Testing**: gửi request trực tiếp tới API rồi kiểm tra status code, body, headers, thời gian phản hồi, xử lý lỗi, phân quyền và dữ liệu trong database — không cần UI.
- **Vì sao cần**: test sớm (backend xong là test được), nhanh và ổn định hơn UI test, khoanh vùng lỗi frontend/backend, phát hiện lỗi UI che giấu (UI chặn số lượng âm nhưng API vẫn nhận `"quantity": -1`), một API dùng chung cho web và mobile, dễ automation.
- **REST API**: resource xác định bằng URL (danh từ: `/users`, `/orders`), hành động bằng HTTP method, **stateless** (mỗi request tự mang đủ thông tin như token), dữ liệu thường là JSON.
- **Endpoint** = Base URL + Path (`https://api.example.com` + `/api/v1/users/1`). Method + Endpoint = một API cụ thể.
- **API Contract** (Swagger/OpenAPI): thỏa thuận về endpoint, method, headers, tham số, body (trường bắt buộc, kiểu dữ liệu), status code, cấu trúc response, định dạng lỗi → là **requirement** của API Testing; response sai contract là bug.

## 2. HTTP

### Request và Response

| Request | Response |
|---|---|
| Method | Status Code |
| URL (endpoint + params) | Headers |
| Headers | Body |
| Body (nếu có) | (Response time) |

```http
POST /api/v1/login HTTP/1.1
Host: api.example.com
Content-Type: application/json

{"email": "an@gmail.com", "password": "Abc@1234"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"token": "eyJhbGciOi...", "user": {"id": 1, "email": "an@gmail.com"}}
```

### HTTP Methods

| Method | Mục đích | Ví dụ | Body | Thành công | Idempotent |
|---|---|---|---|---|---|
| GET | Lấy dữ liệu | `GET /users/1` | Không | 200 | Có |
| POST | Tạo mới / hành động (login) | `POST /users` | Có | 201 / 200 | **Không** |
| PUT | Cập nhật **toàn bộ** | `PUT /users/1` | Có | 200 / 204 | Có |
| PATCH | Cập nhật **một phần** | `PATCH /users/1` | Có | 200 / 204 | Không đảm bảo |
| DELETE | Xóa | `DELETE /users/1` | Thường không | 200 / 204 | Có |

- **PUT vs PATCH**: PUT gửi đủ các trường (trường thiếu có thể bị ghi đè hoặc báo 400 — theo contract); PATCH chỉ gửi trường cần đổi → khi test PATCH, các trường không gửi phải **giữ nguyên**.
- **Idempotent**: gọi một lần hay nhiều lần thì **trạng thái server** như nhau (DELETE lần 2 có thể trả 404 nhưng dữ liệu vẫn "đã xóa"). Ý tưởng test: double-click "Đặt hàng" gửi POST 2 lần → có tạo 2 đơn trùng không?

### Status Codes

| Code | Ý nghĩa | Ví dụ |
|---|---|---|
| **200** OK | Thành công, có dữ liệu | `GET /users/1` |
| **201** Created | Tạo mới thành công | `POST /users` hợp lệ |
| **204** No Content | Thành công, không có body | `DELETE /users/5` |
| **400** Bad Request | Sai **hình thức**: thiếu trường, sai kiểu, JSON lỗi | Thiếu `email` |
| **401** Unauthorized | Chưa **xác thực**: thiếu/sai/hết hạn token — "Bạn là ai?" | Không gửi token |
| **403** Forbidden | Đã xác thực nhưng **không có quyền** | User thường gọi API admin |
| **404** Not Found | Không tìm thấy resource/endpoint | `GET /users/99999` |
| **409** Conflict | **Xung đột** với dữ liệu hiện có | Đăng ký email đã tồn tại |
| **422** Unprocessable Content | Đúng cú pháp nhưng sai **nghiệp vụ** | `"age": -5` |
| **500** Internal Server Error | Lỗi phía server | Server exception |

- Nhóm: 2xx thành công · 3xx chuyển hướng · 4xx lỗi client · 5xx lỗi server.
- Input sai phải trả **4xx** với message rõ ràng; trả **500** gần như luôn là bug.
- Quy ước có thể khác theo dự án (nhiều API dùng 400 thay 422/409) → luôn theo API Contract.

## 3. Thành phần của Request/Response

- **Headers**: key–value bổ sung. Request: `Content-Type`, `Authorization`, `Accept`. Response: `Content-Type`, `Content-Length`, `Set-Cookie`, `Cache-Control`.
- **Path parameter** xác định resource (`/users/2`) · **Query parameter** lọc/sắp xếp/phân trang (`/products?category=Phone&page=1&limit=10`).
- **JSON**: 6 kiểu — string, number, boolean, null, object, array. Test body: thiếu trường bắt buộc, sai kiểu (`"age": "abc"`), `null`, chuỗi rỗng, trường lạ, JSON sai cú pháp.
- **Kiểm tra response**: status code · cấu trúc body (đủ trường, đúng kiểu) · giá trị đúng (so với input, database) · error message rõ ràng · `Content-Type` · response time · **không lộ dữ liệu nhạy cảm** (password, stack trace). **Status 200 chưa chắc Pass.**

## 4. Authentication, Bearer Token, Cookie

| | Authentication | Authorization |
|---|---|---|
| Câu hỏi | Bạn là ai? | Bạn được làm gì? |
| Ví dụ | Login, gửi token | Role ADMIN / USER |
| Lỗi | **401** | **403** |

**Bearer Token**: server cấp sau khi đăng nhập; client gửi `Authorization: Bearer <token>`; ai mang token là được truy cập → phải bảo mật, có thời hạn.

**Cookie**: server gửi `Set-Cookie`, trình duyệt lưu và tự gửi lại header `Cookie` (thường giữ session đăng nhập).

| Thuộc tính cookie | Ý nghĩa |
|---|---|
| `HttpOnly` | JavaScript không đọc được → giảm rủi ro XSS |
| `Secure` | Chỉ gửi qua HTTPS |
| `Expires` / `Max-Age` | Thời hạn |
| `SameSite` | Hạn chế gửi từ trang khác (chống CSRF) |

| | Cookie (session) | Bearer Token |
|---|---|---|
| Cách gửi | Trình duyệt tự gửi `Cookie` | Client tự thêm `Authorization` |
| Thường dùng | Web truyền thống | REST API, mobile app |

## 5. Công cụ

### cURL
Công cụ dòng lệnh gửi request HTTP; tiện đính kèm bug report (dev copy và chạy lại đúng request); có thể "Copy as cURL" từ tab Network của DevTools.

```bash
curl -i -X POST "https://api.example.com/api/v1/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "an@gmail.com", "password": "Abc@1234"}'

curl -i "https://api.example.com/api/v1/users/1" -H "Authorization: Bearer eyJhbGciOi..."

curl -c cookies.txt -X POST "https://api.example.com/login" -H "Content-Type: application/json" -d '{"email": "an@gmail.com", "password": "Abc@1234"}'
curl -b cookies.txt "https://api.example.com/api/v1/profile"       # gửi cookie đã lưu
curl -b "sessionId=abc123" "https://api.example.com/api/v1/profile"
```

| Tùy chọn | Ý nghĩa |
|---|---|
| `-X` | Method |
| `-H` | Header |
| `-d` | Body |
| `-i` | In status line + headers của response |
| `-v` | In chi tiết request/response (debug) |
| `-b` / `-c` | Gửi cookie / lưu cookie vào file |

Trên Windows: chạy bằng Git Bash, hoặc gõ `curl.exe` trong Windows PowerShell (ở đó `curl` là tên gọi tắt của `Invoke-WebRequest`).

### Hoppscotch
Công cụ test API mã nguồn mở, dùng trên trình duyệt (hoppscotch.io), có bản desktop và CLI. Cách làm việc giống Postman: **Request → Collection → Environment → Script → Runner**.

| | Postman | Hoppscotch |
|---|---|---|
| Mã nguồn | Đóng | Mở |
| Cú pháp biến | `{{biến}}` | **`<<biến>>`** |
| Script | `pm.*` | `pw.*`; bản mới thêm `hopp.*` (thử nghiệm) và hỗ trợ `pm.*` |
| Chạy cả collection | Collection Runner | Runner ("Run Collection"), CLI `hopp test` |

- **Pre-request Script** chạy **trước** khi gửi request (chuẩn bị dữ liệu); **Tests** chạy **sau** khi nhận response (kiểm tra kết quả).

```javascript
// Pre-request Script: email không trùng
pw.env.set("randomEmail", "user_" + Date.now() + "@test.com");

// Tests của request Login
pw.test("Status code is 200", () => {
  pw.expect(pw.response.status).toBe(200);
});
pw.test("Response has a token", () => {
  pw.expect(pw.response.body.token).toBeType("string");
});
pw.env.set("token", pw.response.body.token);     // request sau: Authorization: Bearer <<token>>

// Cú pháp mới (namespace hopp — thử nghiệm)
hopp.test("Status is 2xx", () => {
  hopp.expect(hopp.response.statusCode).toBeLevel2xx();
});
```

| Câu lệnh | Ý nghĩa |
|---|---|
| `pw.test("tên", () => {...})` | Một kiểm tra có tên |
| `pw.expect(a).toBe(b)` | a bằng b |
| `.toBeLevel2xx()` / `.toBeType("string")` | Status thuộc 2xx / đúng kiểu |
| `pw.response.status`, `.body`, `.headers` | Status, body (đã là JSON), headers |
| `pw.env.set(...)` / `pw.env.get(...)` | Lưu / đọc biến môi trường |

### JMeter
Apache JMeter: công cụ mã nguồn mở (Java), chủ yếu cho performance testing, dùng tốt để gọi và kiểm tra API.

| Thành phần | Vai trò |
|---|---|
| **Thread Group** | Số user ảo, số vòng lặp |
| **Sampler — HTTP Request** | Request cần gửi |
| **Config Element** | HTTP Request Defaults, HTTP Header Manager, HTTP Cookie Manager, CSV Data Set Config |
| **Post-Processor** | JSON Extractor lấy dữ liệu từ response (`$.token`) |
| **Assertion** | Response Assertion (status, nội dung), JSON Assertion (giá trị trường) |
| **Listener** | View Results Tree, Summary Report |

```text
Test Plan
└── Thread Group (Users: 1, Loop Count: 3)
    ├── HTTP Request Defaults (https, api.example.com)
    ├── HTTP Header Manager (Content-Type: application/json)
    ├── CSV Data Set Config (login_data.csv → email, password, expected_code; Ignore first line)
    ├── HTTP Request: POST /api/v1/login   Body: {"email": "${email}", "password": "${password}"}
    │   ├── JSON Extractor: token = $.token
    │   └── Response Assertion: Response Code = ${expected_code}  (tick Ignore Status)
    ├── View Results Tree
    └── Summary Report
```

- Biến JMeter: **`${tên}`**. CSV: mỗi vòng lặp đọc một dòng; Loop Count = số dòng dữ liệu.
- Mặc định JMeter đánh fail mọi response 4xx/5xx → case mong đợi lỗi phải tick **Ignore Status** trong Response Assertion.
- Debug bằng GUI + View Results Tree; chạy thật ở chế độ **non-GUI** và tạo HTML report:

```bash
jmeter -n -t login_test.jmx -l results.jtl -e -o report/
```

`-n` non-GUI · `-t` file test plan · `-l` file kết quả · `-e` tạo report · `-o` thư mục report (trống/chưa tồn tại). Chỉ số: **Samples, Error %, Average, 90th percentile, Throughput** (request/giây).

## 6. Thiết kế test case API

Đọc API contract → chia nhóm: **Positive → Validation (EP/BVA từng trường) → Auth (401/403) → Không tồn tại/Trùng → Verify Database**. Mỗi test case ghi **Request + Expected status + Expected body/DB**.

Ví dụ `POST /api/v1/products` (`name` bắt buộc 1–100 ký tự, không trùng; `price` > 0; chỉ ADMIN):

| ID | Title | Request | Expected |
|---|---|---|---|
| TC_API_01 | Tạo hợp lệ | Token ADMIN, `{"name": "Mouse M2", "price": 300000}` | 201, có `id`; DB có bản ghi |
| TC_API_02 | Thiếu `name` | `{"price": 300000}` | 400, message chỉ trường `name` |
| TC_API_03/04 | `name` 100 / 101 ký tự | | 201 / 400 |
| TC_API_05 | `price` = 0 | | 400/422 |
| TC_API_06 | `price` sai kiểu | `"price": "abc"` | 400 |
| TC_API_07 | Tên đã tồn tại | | 409, DB không có bản ghi mới |
| TC_API_08 | Không có token | | 401 |
| TC_API_09 | Token role USER | | 403 |

**Các loại validation:** Required · Data type · Format (email, phone, date) · Length · Range · Enum · Unique · Business rule (`endDate ≥ startDate`). Lỗi validation → 4xx + message rõ ràng + **không lưu DB**. Validation phải có ở **backend**, không chỉ UI.

## 7. Checklist theo loại API

| API | Cần kiểm tra |
|---|---|
| **Login** | Đúng thông tin → 200 + token dùng được · sai password / email không tồn tại → 401, message **chung** (không tiết lộ email có tồn tại) · thiếu/trống/sai định dạng → 400 · tài khoản khóa/chưa kích hoạt · khóa sau nhiều lần sai · response không chứa password · response time |
| **Register** | Hợp lệ → 201, DB có đúng 1 bản ghi, password đã hash · email trùng (kể cả khác hoa/thường) → 409/400 · thiếu trường, sai định dạng, độ dài biên · tên tiếng Việt có dấu lưu đúng · gửi thêm `"role": "ADMIN"` vẫn là USER · case lỗi không tạo dữ liệu |
| **Get** | id tồn tại → 200, khớp DB · không tồn tại → 404 · sai kiểu → 400/404 · không token → 401 · xem dữ liệu riêng của user khác → 403/404 · không lộ dữ liệu nhạy cảm · danh sách: phân trang, lọc, sắp xếp |
| **Create** | 201 + id → GET lại → query DB (giá trị mặc định, created_at) · dữ liệu sai → 4xx, không tạo dữ liệu · trùng → 409 · không quyền → 403 · gửi 2 lần liên tiếp |
| **Update** | 200/204 → GET lại, `updated_at` đổi · PATCH: trường không gửi giữ nguyên · id không tồn tại → 404 · dữ liệu sai → 400 và dữ liệu cũ **không đổi** · trường chỉ đọc (id, createdAt) không bị sửa · không quyền → 403 |
| **Delete** | 200/204 → GET lại → 404 · DB: hard/soft delete · xóa lần 2 → 404 · không tồn tại → 404 · không quyền → 403 · dữ liệu liên quan theo requirement |
| **Authentication** | Không token / token sai / hết hạn / sai scheme / sau logout → 401 |
| **Authorization** | Lập ma trận **role × API**; role không quyền → 403; đổi id trên URL để truy cập dữ liệu user khác → 403/404 |

## 8. Xử lý kết quả bất thường

- **Status 200 nhưng dữ liệu sai**: xác nhận expected theo requirement/contract → kiểm tra request (môi trường, token, tham số) → query DB: DB đúng mà response sai = lỗi tầng API; DB sai = lỗi lưu/xử lý → reproduce, thử dữ liệu khác → log bug kèm request, response, kết quả SQL.
- **API trả 500**: kiểm tra request (input sai mà 500 vẫn là bug — phải 4xx) → reproduce, ghi **timestamp** để dev tra log → kiểm tra môi trường → evidence (cURL, response, thời điểm, môi trường, tài khoản) → log bug, báo dev sớm → sau fix: retest + input tương tự. Stack trace trong response là lỗi lộ thông tin.
- **Verify API lưu đúng DB**: lấy id từ response → query DB → so từng field, giá trị hệ thống tự sinh, bảng liên quan → với case lỗi, chắc chắn **không có dữ liệu rác**.

## Ghi nhớ nhanh
- Request = Method + URL + Headers + Body; Response = Status + Headers + Body. Status 200 chưa chắc Pass.
- PUT toàn bộ, PATCH một phần; Idempotent: GET, PUT, DELETE.
- 400 hình thức · 422 nghiệp vụ · 409 xung đột · 401 chưa xác thực · 403 không quyền · 500 lỗi server (gần như luôn là bug).
- cURL: `-X -H -d -i -v -b -c`. Hoppscotch: biến `<<token>>`, `pw.test`, `pw.expect`, `pw.env.set`.
- JMeter: Thread Group → HTTP Request → CSV Data Set → JSON Extractor → Assertion → Listener; biến `${...}`; 4xx mong đợi → Ignore Status; non-GUI `-n -t -l -e -o`.
- Thiết kế test case: Positive → Validation → Auth → Không tồn tại/Trùng → Verify DB.
