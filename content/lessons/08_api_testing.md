# Bài 8 — API Testing: HTTP, công cụ, xử lý lỗi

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
| PUT | Cập nhật **toàn bộ** | `PUT /users/1` | Có | 200 / 204 (201 nếu tạo mới) | Có |
| PATCH | Cập nhật **một phần** | `PATCH /users/1` | Có | 200 / 204 | Không đảm bảo |
| DELETE | Xóa | `DELETE /users/1` | Thường không | 200 / 204 | Có |

- **PUT vs PATCH**: PUT gửi đủ các trường (trường thiếu có thể bị ghi đè hoặc báo 400 — theo contract); PATCH chỉ gửi trường cần đổi → khi test PATCH, các trường không gửi phải **giữ nguyên**.
- **Idempotent**: gọi một lần hay nhiều lần thì **trạng thái server** như nhau (DELETE lần 2 có thể trả 404 nhưng dữ liệu vẫn "đã xóa"). Ý tưởng test: double-click "Đặt hàng" gửi POST 2 lần → có tạo 2 đơn trùng không?
- **Safe**: method chỉ đọc, không làm đổi trạng thái server — GET (cùng HEAD, OPTIONS). Safe thì cũng idempotent, nhưng ngược lại thì không: PUT, DELETE idempotent mà **không** safe (RFC 9110 §9.2).
- **Chống tạo trùng** khi POST bị gửi hai lần: chặn ở UI (khóa nút sau khi bấm) chưa đủ; backend phải kiểm tra trùng, hoặc dùng *idempotency key* — client gửi kèm một mã riêng cho mỗi thao tác, server thấy mã đã xử lý thì trả lại kết quả cũ. Tester gửi lại đúng request đó rồi đếm bản ghi trong DB.

### Status Codes

| Code | Ý nghĩa | Ví dụ |
|---|---|---|
| **200** OK | Thành công, có dữ liệu | `GET /users/1` |
| **201** Created | Tạo mới thành công; thường kèm header `Location` trỏ tới resource mới | `POST /users` hợp lệ |
| **202** Accepted | Đã **nhận** request, sẽ xử lý **sau** (job, hàng đợi) — chưa phải đã xong | Xuất báo cáo lớn, gửi email hàng loạt |
| **204** No Content | Thành công, không có body | `DELETE /users/5` |
| **301 / 302** | Chuyển hướng sang URL khác; trình duyệt, Hoppscotch, Postman mặc định tự đi theo (cURL cần `-L`) | `http://` → `https://` |
| **304** Not Modified | Dữ liệu chưa đổi, client dùng bản trong cache | Tải lại tài nguyên đã cache |
| **400** Bad Request | Sai **hình thức**: thiếu trường, sai kiểu, JSON lỗi | Thiếu `email` |
| **401** Unauthorized | Chưa **xác thực**: thiếu/sai/hết hạn token — "Bạn là ai?"; kèm header `WWW-Authenticate` | Không gửi token |
| **403** Forbidden | Đã xác thực nhưng **không có quyền** | User thường gọi API admin |
| **404** Not Found | Không tìm thấy resource/endpoint, hoặc server không muốn cho biết resource có tồn tại | `GET /users/99999` |
| **405** Method Not Allowed | Resource không hỗ trợ method này; kèm header `Allow` liệt kê method được phép | `DELETE /orders/101` khi API không cho xóa đơn |
| **409** Conflict | **Xung đột** với trạng thái hiện tại của dữ liệu | Đăng ký email đã tồn tại; hủy đơn đã giao |
| **415** Unsupported Media Type | Server không nhận định dạng body này | Gửi body dạng text thay vì `application/json` |
| **422** Unprocessable Content | Đúng cú pháp nhưng sai **nghiệp vụ** (tên cũ: *Unprocessable Entity*) | `"age": -5`; `endDate` trước `startDate` |
| **429** Too Many Requests | Gửi quá nhiều request trong một khoảng thời gian (rate limit); có thể kèm `Retry-After` | Gửi OTP lần thứ 4 trong 5 phút |
| **500** Internal Server Error | Lỗi không lường trước phía server | Server exception |
| **502** Bad Gateway | Gateway/proxy nhận phản hồi **không hợp lệ** từ service phía sau | Service backend đang khởi động lại |
| **503** Service Unavailable | **Tạm thời** không phục vụ được: quá tải, bảo trì; có thể kèm `Retry-After` | Đang deploy, bảo trì |
| **504** Gateway Timeout | Gateway **chờ quá lâu** mà service phía sau chưa trả lời | Báo cáo với khoảng thời gian quá rộng |

- Nhóm: 1xx thông tin (hiếm gặp khi test API, ví dụ 101 khi mở WebSocket) · 2xx thành công · 3xx chuyển hướng · 4xx lỗi phía client · 5xx lỗi phía server.
- Input sai phải trả **4xx** với message rõ ràng; trả **500** gần như luôn là bug. **502/503/504** thường đến từ gateway/hạ tầng (deploy, quá tải, service phía sau chậm) → kiểm tra môi trường trước khi kết luận bug.
- **403 hay 404?** Server có thể trả **404 thay cho 403** để không tiết lộ resource có tồn tại (ví dụ xem đơn của người khác) → chấp nhận được nếu contract quy định.
- **408 khác 504**: 408 Request Timeout — server chờ **client** gửi xong request quá lâu (hiếm gặp); 504 — **gateway** chờ service phía sau quá lâu.
- Khi đi theo redirect 301/302, client có thể đổi POST thành GET → gọi nhầm `http://` thay vì `https://` có thể nhận 405 hoặc kết quả lạ.
- Quy ước có thể khác theo dự án (nhiều API dùng 400 thay 422/409) → luôn theo API Contract. *Nguồn: RFC 9110 (HTTP Semantics), RFC 6585 (429).*

### Status code lỗi — có phải bug không?

Không phải mọi response khác 2xx đều là bug: test case **negative** nhận đúng mã lỗi theo contract là **Pass**.

| Code | Thường **không** phải bug khi | Nghi là bug khi | Kiểm tra đầu tiên |
|---|---|---|---|
| 400 | Request sai contract thật: thiếu trường, sai kiểu, JSON hỏng | Request đúng contract vẫn 400; message không chỉ rõ trường; input sai lại **không** bị chặn | Loại body, JSON, `Content-Type`, tên trường (hoa/thường), kiểu dữ liệu |
| 401 | Không token, token sai/hết hạn/sai scheme | Token vừa cấp, đúng môi trường vẫn 401; token hết hạn vẫn dùng được | Environment đang chọn, biến token, tiền tố `Bearer `, auth kế thừa, hạn token |
| 403 | Role không có quyền theo ma trận phân quyền | Role có quyền vẫn 403; **role không quyền lại nhận 2xx**; đổi id xem được dữ liệu người khác | Tài khoản/role đang dùng, ma trận quyền, so với role khác |
| 404 | id không tồn tại/đã xóa; ẩn resource của người khác | Bản ghi có trong DB vẫn 404; endpoint có trong contract mà 404 | Base URL, path, version, môi trường; SQL tìm bản ghi (cả cờ soft delete); body là JSON của API hay trang 404 mặc định |
| 405 | Contract không hỗ trợ method đó | Contract có method đó mà vẫn 405 | Method đang chọn; URL có bị redirect (`http` → `https`, thừa/thiếu `/`) |
| 409 | Trùng dữ liệu unique; chuyển trạng thái không hợp lệ | Không trùng vẫn 409; trùng (khác hoa/thường, gửi đồng thời) lại tạo được | SQL tìm bản ghi trùng; trạng thái hiện tại |
| 415 | Gửi sai `Content-Type` so với contract | Gửi đúng `application/json` vẫn 415 | Header `Content-Type`, loại body đang chọn |
| 422 | Vi phạm business rule | Dữ liệu hợp lệ vẫn 422; dự án quy định 400 mà trả 422 | Business rule trong requirement; quy ước 400/422 |
| 429 | Vượt ngưỡng đã quy định; tool gửi quá nhanh | 429 khi chưa tới ngưỡng; vượt ngưỡng không bị chặn; hết thời gian chờ vẫn bị chặn | Ngưỡng trong requirement, `Retry-After`, giới hạn theo user hay IP |
| 500 | Hầu như không có | Gần như luôn là bug; input sai mà 500 = thiếu validation; lộ stack trace = lỗi bảo mật | Request hợp lệ không; tái hiện; timestamp/request ID; dữ liệu có bị ghi dở |
| 502 | Đang deploy/khởi động lại service | Lặp lại ổn định với một request cụ thể khi môi trường bình thường | Mọi API hay một API; thông báo deploy; body là HTML của gateway hay JSON của API |
| 503 | Bảo trì/deploy theo lịch; quá tải do load test có chủ đích | Xảy ra khi tải bình thường; UI không có thông báo thân thiện | Lịch deploy/bảo trì, tình trạng service, `Retry-After` |
| 504 | Môi trường test quá tải tạm thời (team xác nhận) — vẫn ghi nhận rủi ro | Vượt ngưỡng thời gian trong requirement; thao tác vẫn chạy nền → bấm lại tạo **dữ liệu trùng** | Response time, độ lớn input; SQL xem đã ghi DB chưa **trước khi** gửi lại |

## 3. Thành phần của Request/Response

- **Headers**: key–value bổ sung. Request: `Content-Type`, `Authorization`, `Accept`. Response: `Content-Type`, `Content-Length`, `Set-Cookie`, `Cache-Control`.
- **Path parameter** xác định resource (`/users/2`) · **Query parameter** lọc/sắp xếp/phân trang (`/products?category=Phone&page=1&limit=10`).
- **JSON**: 6 kiểu — string, number, boolean, null, object, array. Test body: thiếu trường bắt buộc, sai kiểu (`"age": "abc"`), `null`, chuỗi rỗng, trường lạ, JSON sai cú pháp.
- **Kiểm tra response**: status code · cấu trúc body (đủ trường, đúng kiểu) · giá trị đúng (so với input, database) · error message rõ ràng · `Content-Type` · response time · **không lộ dữ liệu nhạy cảm** (password, stack trace). **Status 200 chưa chắc Pass.**

### Response time

- **Ngưỡng** lấy từ requirement/NFR (ví dụ "API tìm kiếm ≤ 2 giây"); không có thì hỏi BA/lead, không tự đặt.
- **Đo**: thời gian hiển thị trên Hoppscotch/Postman · cURL `curl -s -o /dev/null -w "%{time_total}\n" <url>` (giây) · DevTools → Network → Timing · script Postman `pm.expect(pm.response.responseTime).to.be.below(2000)` (ms).
- Đo vài lần trên cùng môi trường: lần đầu có thể chậm do cache hoặc service vừa khởi động.
- **Một request nhanh chưa phải đạt performance**: đo một request cho biết API chạy một mình có nhanh không; performance test (JMeter, §5) cho biết khi **nhiều user cùng lúc** thì sao (percentile, throughput, Error %).

### Schema / contract

- So response với contract (Swagger/OpenAPI): đủ trường bắt buộc · đúng kiểu (`"stock": 0` khác `"stock": "0"`) · **thiếu trường**, `null` và chuỗi rỗng `""` là ba trường hợp khác nhau · định dạng ngày (ISO 8601, múi giờ) · giá trị enum hợp lệ · không có trường nhạy cảm.
- Viết kiểm tra trong tool: `pw.expect(pw.response.body.stock).toBeType("number")` (Hoppscotch) · `pm.response.to.have.jsonSchema(schema)` (Postman, kiểm tra cả cấu trúc theo JSON Schema).
- Thiếu field nhưng UI vẫn chạy → vẫn là lệch contract (client khác như mobile có thể lỗi); severity theo mức ảnh hưởng.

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

### Token và session

- **Access token**: ngắn hạn, gửi kèm mọi request. **Refresh token**: dài hạn hơn, chỉ dùng để xin access token mới khi access token hết hạn, không phải đăng nhập lại.
- **JWT** = `header.payload.signature`, mỗi phần mã hóa base64url. Payload chứa các claim như `sub` (user), `role`, `exp` (thời điểm hết hạn, tính bằng giây Unix). Payload **chỉ được mã hóa, không bí mật** → không được chứa password hay dữ liệu nhạy cảm; chữ ký giúp server phát hiện token bị sửa. Xem payload bằng công cụ chạy cục bộ, **không dán token thật lên trang web công cộng**.
- **Logout**: session cookie → server hủy session, cookie cũ hết tác dụng. JWT không trạng thái → token cũ **vẫn có thể dùng tới `exp`** nếu server không thu hồi (danh sách chặn, phiên bản token) → kết quả mong đợi **theo requirement**.

| Test case | Expected (theo requirement) |
|---|---|
| Token hết hạn | 401 |
| Sửa payload (đổi `role` thành ADMIN) nhưng giữ chữ ký cũ | 401 — chữ ký không khớp |
| Refresh token hợp lệ | Access token mới dùng được |
| Refresh token hết hạn / đã thu hồi | 401, phải đăng nhập lại |
| Dùng token cũ sau logout | 401 nếu hệ thống thu hồi token |
| Đổi mật khẩu, khóa tài khoản | Token cũ bị từ chối nếu requirement yêu cầu |
| Role bị hạ (ADMIN → USER) khi token còn hạn | Quyền mới áp dụng ngay hay khi token hết hạn — hỏi requirement |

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
Công cụ test API mã nguồn mở, dùng trên trình duyệt (hoppscotch.io), có bản desktop và CLI. Cách làm việc: **Request → Collection → Environment → Script → Runner**.

- Biến môi trường viết **`<<biến>>`**, ví dụ `<<baseUrl>>/api/v1/users`.
- **Pre-request Script** chạy **trước** khi gửi request (chuẩn bị dữ liệu); **Tests** chạy **sau** khi nhận response (kiểm tra kết quả).
- Bản web chạy trong trình duyệt nên có thể bị **CORS** chặn khi gọi API nội bộ → bật interceptor (extension hoặc proxy) hoặc dùng bản desktop.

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
```

| Câu lệnh | Ý nghĩa |
|---|---|
| `pw.test("tên", () => {...})` | Một kiểm tra có tên |
| `pw.expect(a).toBe(b)` | a bằng b |
| `.toBeLevel2xx()` / `.toBeType("string")` | Status thuộc 2xx / đúng kiểu |
| `pw.response.status`, `.body`, `.headers` | Status, body (đã là JSON), headers |
| `pw.env.set(...)` / `pw.env.get(...)` | Lưu / đọc biến môi trường (giá trị dạng chuỗi) |

### Postman
Công cụ xuất hiện nhiều nhất trong JD; khái niệm giống Hoppscotch, khác cú pháp.

- Tổ chức: Workspace → **Collection** → Folder → Request. Biến viết **`{{biến}}`**.
- **Phạm vi biến** (rộng → hẹp): Global → Collection → Environment → Data (file dữ liệu của Runner) → Local. Trùng tên thì dùng giá trị ở phạm vi **hẹp nhất**.
- **Auth**: đặt Bearer `{{token}}` ở Collection, các request chọn *Inherit auth from parent*. Request nào đặt *No Auth* sẽ ghi đè → hay gây 401 bất ngờ.
- **Scripts**: Pre-request và Post-response (bản cũ gọi là tab *Tests*).
- **Collection Runner**: chạy cả collection; nạp file CSV/JSON để chạy nhiều bộ dữ liệu (`pm.iterationData.get("email")`).
- **Console** (góc dưới): xem request **thực sự** đã gửi sau khi thay biến, headers, body, lỗi script → công cụ debug chính.
- **CLI**: Newman hoặc Postman CLI chạy collection trong CI.

```javascript
// Post-response của request Login
pm.test("Status code is 200", () => {
  pm.response.to.have.status(200);
});
const json = pm.response.json();
pm.test("Token is a string", () => {
  pm.expect(json.token).to.be.a("string");
});
pm.test("Response time < 1000 ms", () => {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});
pm.environment.set("token", json.token);     // request sau: Bearer {{token}}
```

```bash
newman run orders.postman_collection.json -e qa.postman_environment.json -d login_data.csv
```

### Bruno
Công cụ mã nguồn mở, chạy offline. Khác biệt chính: collection lưu thành **file văn bản `.bru` trong thư mục dự án** → commit lên Git và review qua Pull Request cùng code, như test automation.

- Biến `{{biến}}`; mỗi environment là một file trong thư mục `environments/`.
- Script: `bru.setEnvVar("token", res.body.token)`. Tests dùng Chai: `test("status 200", () => { expect(res.getStatus()).to.equal(200); });`
- CLI: `bru run --env qa` (chạy trong thư mục collection); import được collection Postman.

### So sánh Hoppscotch – Postman – Bruno

| | Hoppscotch | Postman | Bruno |
|---|---|---|---|
| Mã nguồn | Mở | Đóng (có gói miễn phí) | Mở |
| Lưu collection | Trình duyệt / tài khoản; có bản tự host | Workspace trên cloud của Postman | File `.bru` trong thư mục, đưa vào Git |
| Biến | `<<biến>>` | `{{biến}}` | `{{biến}}` |
| Script | `pw.*` | `pm.*` | `bru.*`, `res.*` + Chai `expect` |
| Chạy cả collection | Runner | Collection Runner | Runner |
| CLI cho CI | `hopp test` | Newman / Postman CLI | `bru run` |

**Chuyển công cụ**: khái niệm giống nhau (request, collection, environment, pre-request/test script, runner, CLI) → chủ yếu đổi cú pháp biến và tên hàm script; Hoppscotch và Bruno đều import được collection Postman.

### Swagger UI
- Trang hiển thị API contract (OpenAPI) dạng tương tác, thường ở `/swagger-ui` hoặc `/docs` của môi trường dev/test.
- Đọc được: danh sách endpoint, method, tham số, **schema** request/response (trường bắt buộc đánh dấu `*`, kiểu, enum, ví dụ), các mã lỗi API có thể trả.
- **Try it out**: gửi thử request ngay trên trang (nhập token qua nút *Authorize*) — tiện để thử nhanh; bộ test cần lưu lại thì để trong Hoppscotch/Postman.
- Swagger UI không nên mở công khai trên production (lộ cấu trúc API) — gặp thì báo như một rủi ro bảo mật.

### API chaining
- Dùng dữ liệu của response trước cho request sau. Ví dụ: Login → lưu `token` → Create order → lưu `orderId` → Get / Update / Delete order theo `orderId`.
- Cách làm: Tests/Post-response lấy giá trị (`pw.env.set(...)`, `pm.environment.set(...)`) → request sau dùng `<<orderId>>` / `{{orderId}}`; JMeter dùng JSON Extractor.
- **Request đầu chuỗi fail** thì các request sau fail theo (401, 404) dù **không có lỗi riêng** → luôn xem request đầu tiên trước. Chỉ lưu biến khi status đúng; mỗi lần chạy tự tạo dữ liệu riêng (email ngẫu nhiên) để không phụ thuộc dữ liệu cũ; dọn dữ liệu sau khi chạy nếu được.

```javascript
// Tests của request Create order (Hoppscotch)
pw.test("Order created", () => {
  pw.expect(pw.response.status).toBe(201);
});
if (pw.response.status === 201) {
  pw.env.set("orderId", String(pw.response.body.id));   // biến môi trường lưu dạng chuỗi
}
```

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

Đọc API contract → chia nhóm: **Positive → Validation (EP/BVA từng trường) → Auth (401/403) → Không tồn tại/Trùng → Verify Database**; response nào cũng kiểm tra không lộ dữ liệu nhạy cảm. Mỗi test case ghi **Request + Expected status + Expected body/DB**.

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
| **Authentication** | Không token / token sai / hết hạn / sai scheme → 401 · token cũ sau logout → 401 **nếu requirement yêu cầu thu hồi token** (JWT không trạng thái có thể còn hiệu lực tới `exp`) · refresh token hết hạn → phải đăng nhập lại |
| **Authorization** | Lập ma trận **role × API**; role không quyền → 403; đổi id trên URL để truy cập dữ liệu user khác → 403/404 |

## 8. Xử lý kết quả bất thường

- **Status 200 nhưng dữ liệu sai**: xác nhận expected theo requirement/contract → kiểm tra request (môi trường, token, tham số) → query DB: DB đúng mà response sai = lỗi tầng API; DB sai = lỗi lưu/xử lý → reproduce, thử dữ liệu khác → log bug kèm request, response, kết quả SQL. Kiểm tra thêm: dữ liệu trả về có phải **của user khác** không (lộ dữ liệu → Critical); cache; lệch múi giờ; giá trị tính toán (tổng tiền, giảm giá) thì tính lại bằng SQL.
- **API trả 500**: kiểm tra request (input sai mà 500 vẫn là bug — phải 4xx) → reproduce, ghi **timestamp** để dev tra log → kiểm tra môi trường → thu hẹp input gây lỗi (đổi từng trường một) → kiểm tra DB có dữ liệu **ghi dở** không → evidence (cURL, response, thời điểm kèm múi giờ, request ID nếu có, môi trường, tài khoản) → log bug, báo dev sớm → sau fix: retest + input tương tự. Stack trace trong response là lỗi lộ thông tin. 500 là lỗi của chính ứng dụng; 502/503/504 thường đến từ gateway/hạ tầng (§9).
- **Verify API lưu đúng DB**: lấy id từ response → query DB → so từng field, giá trị hệ thống tự sinh, bảng liên quan → với case lỗi, chắc chắn **không có dữ liệu rác**. Query **đúng DB của môi trường** đang test (tool trỏ QA thì SQL client cũng nối DB QA); chụp dữ liệu **trước/sau** (mẫu SQL ở Bài 5 §12); API xử lý bất đồng bộ (202, job) thì chờ theo thiết kế rồi mới query.

**Ví dụ verify:**

```http
POST /api/v1/users
{"fullName": "Le Thi Hoa", "email": "hoa.test@gmail.com"}

→ 201  {"id": 15, "fullName": "Le Thi Hoa", "email": "hoa.test@gmail.com", "status": "ACTIVE"}
```

```sql
SELECT id, full_name, email, status, created_at FROM users WHERE id = 15;
-- Expected: đúng 1 dòng; full_name = 'Le Thi Hoa' (API fullName ↔ cột full_name); status mặc định 'ACTIVE'; created_at vừa tạo

-- Case lỗi: gửi lại đúng body → 409; không được có bản ghi thứ hai
SELECT COUNT(*) FROM users WHERE email = 'hoa.test@gmail.com';   -- Expected: 1
```

## 9. Xử lý lỗi API

Nguyên tắc: **không mặc định mọi response khác 2xx là bug**. Case negative trả đúng mã lỗi theo contract là Pass; 502/503 lúc đang deploy là lỗi môi trường. Tester khoanh vùng và đưa dữ kiện; tìm nguyên nhân trong code là việc của dev.

### Quy trình

| # | Bước | Làm gì | Tự hỏi |
|---|---|---|---|
| 0 | Check context | Đúng environment/base URL? Build nào? Tài khoản/role nào? Test data còn hợp lệ? Có đang deploy/bảo trì? API khác có chạy? | Có phải do mình hoặc môi trường? |
| 1 | Expected | Requirement, AC, API contract (Swagger): status, body, mã lỗi mong đợi | Mã lỗi này có trong contract không? |
| 2 | Reproduce | Gửi lại bằng Hoppscotch/Postman/cURL, tách khỏi UI; ghi tần suất | Lặp lại được không? Mấy lần trên 10? |
| 3 | Inspect request | Method; URL (path, version, dấu `/`); params; headers (`Content-Type`, `Authorization`); body (kiểu, tên trường); biến đã được thay giá trị chưa | Request đúng contract chưa? |
| 4 | Inspect response | Status; body lỗi (mã + message); headers (`Allow`, `Retry-After`, `WWW-Authenticate`, request ID); thời gian; body là JSON của API hay trang HTML của gateway | Lỗi từ ứng dụng hay từ tầng đứng trước nó? |
| 5 | Isolate the failing layer | So request của UI (DevTools) với request của mình; gọi thẳng API phụ thuộc nếu được; thử dữ liệu khác; nhờ dev xem log theo timestamp/request ID | Frontend, API, backend, DB hay bên thứ ba? |
| 6 | Verify database | SQL trước/sau; case lỗi không để lại dữ liệu dở dang; đúng DB của môi trường đang test | Dữ liệu thực sự ra sao? |
| 7 | Classify | Xếp vào một trong năm loại ở bảng dưới | Đây có thật là defect không? |
| 8 | Collect evidence | cURL (**che token, mật khẩu, dữ liệu cá nhân**), request/response, timestamp kèm múi giờ, request ID, env/build, tài khoản/role, SQL + kết quả, tần suất | Dev tái hiện được mà không phải hỏi lại? |
| 9 | Report & communicate | Bug report (mẫu bên dưới); blocker thì nhắn dev/lead ngay | Ai cần biết ngay? |
| 10 | Retest, regression & prevent | Retest đúng build, đúng data và các biến thể; regression các API/luồng dùng chung; thêm case vào collection/automation | Lần sau có tự động bắt được không? |

Bước 2–6 là vòng lặp: có manh mối mới thì quay lại soi request/response.

### Phân loại kết quả

| Loại | Dấu hiệu | Làm gì |
|---|---|---|
| Bug sản phẩm | Request đúng contract, môi trường ổn định, kết quả sai expected, tái hiện được | Log bug kèm evidence |
| Đúng thiết kế | Mã lỗi và message đúng contract (case negative) | Test Pass; message khó hiểu thì góp ý cải tiến |
| Lỗi môi trường | 502/503 khi deploy, DB hoặc service phụ thuộc down, sai cấu hình, mạng/VPN | Báo dev/DevOps theo quy trình team, đánh dấu test **Blocked**, chạy lại sau |
| Lỗi dữ liệu / thao tác test | Sai environment, token cũ, sai path, dữ liệu test đã bị đổi hoặc xóa | Sửa rồi chạy lại; không log bug |
| Requirement chưa rõ | Contract/AC không nói tới hành vi này | Hỏi BA/PO, ghi lại câu trả lời rồi mới kết luận |

### Bản nói 30 giây

> "Khi API lỗi, em làm 6 bước. Một, đối chiếu requirement và API contract xem mã lỗi đó có phải hành vi mong đợi không — nếu là case negative và API trả đúng mã lỗi theo contract thì test pass. Hai, gửi lại request bằng Hoppscotch trên đúng môi trường để tái hiện. Ba, soi request — method, URL, header, token, body — và response — status, message lỗi, header, thời gian. Bốn, khoanh vùng tầng lỗi: so request của UI trên DevTools với request của em, query database trước và sau, nhờ dev xem log theo timestamp. Năm, phân loại: bug sản phẩm, đúng thiết kế, lỗi môi trường hay do dữ liệu test. Sáu, nếu là bug thì log Jira kèm cURL, response, kết quả SQL, timestamp, rồi retest và regression các chức năng liên quan."

### Tra nhanh 20 tình huống

| # | Tình huống | Kiểm tra đầu tiên | Thường là | Là bug khi |
|---|---|---|---|---|
| 1 | 400 | Body, `Content-Type`, tên/kiểu trường so với contract | Request sai (đúng thiết kế) | Request đúng vẫn 400; input sai lại được 2xx |
| 2 | 401 | Environment, biến token, `Bearer `, hạn token | Token sai/hết hạn | Token mới, đúng môi trường vẫn 401 |
| 3 | 403 | Role đang dùng, ma trận quyền | Đúng phân quyền | Role có quyền bị chặn; **role không quyền nhận 2xx** (Critical) |
| 4 | 404 | Base URL, path, version; SQL tìm bản ghi | Sai path hoặc id không tồn tại | Bản ghi có trong DB vẫn 404 |
| 5 | 405 | Method, header `Allow`, redirect | Method không được hỗ trợ | Contract có method đó mà vẫn 405 |
| 6 | 409 | SQL tìm bản ghi trùng, trạng thái hiện tại | Trùng hoặc chuyển trạng thái sai (đúng thiết kế) | Không trùng vẫn 409; trùng lại tạo được |
| 7 | 422 | Business rule, quy ước 400/422 | Vi phạm nghiệp vụ (đúng thiết kế) | Dữ liệu hợp lệ vẫn 422 |
| 8 | 429 | Ngưỡng trong requirement, `Retry-After` | Vượt ngưỡng hoặc tool gửi quá nhanh | Chặn sớm, không chặn, hoặc chặn quá lâu |
| 9 | 500 | Request hợp lệ không, tái hiện, timestamp/request ID | Bug | Gần như luôn là bug; input sai mà 500 = thiếu validation |
| 10 | 502 | Mọi API hay một API, thông báo deploy, body HTML của gateway | Môi trường tạm thời | Lặp lại ổn định với một request khi môi trường ổn |
| 11 | 503 | Lịch deploy/bảo trì, `Retry-After` | Bảo trì/quá tải | Xảy ra khi tải bình thường; không có thông báo thân thiện |
| 12 | 504 | Response time, độ lớn input; DB đã ghi chưa | Service phía sau chậm | Vượt ngưỡng requirement; bấm lại tạo dữ liệu trùng |
| 13 | 200 nhưng dữ liệu sai | Expected, request, so với DB | Bug — hoặc sai môi trường/dữ liệu test | Sai so với contract/DB; trả dữ liệu của user khác |
| 14 | Thiếu field / sai kiểu | So với schema | Bug lệch contract | Thiếu trường bắt buộc; `"0"` thay cho `0` |
| 15 | 2xx nhưng DB không cập nhật | Cùng môi trường? Xử lý bất đồng bộ? | Xem nhầm DB hoặc job chưa chạy | Contract nói lưu ngay mà DB không đổi |
| 16 | Không có response / timeout | Thông báo của tool (`ECONNREFUSED`, `ENOTFOUND`, SSL, timeout), VPN | Môi trường/cấu hình | Chỉ một request treo khi mọi thứ khác ổn |
| 17 | Tool chạy được nhưng UI lỗi | Console (CORS), Network (payload, token), Copy as cURL | Frontend hoặc cấu hình CORS | UI gửi sai request; backend thiếu header CORS |
| 18 | Chỉ lỗi với một số input | So dữ liệu pass/fail bằng SQL (NULL, ký tự đặc biệt, độ dài) | Bug xử lý dữ liệu biên | Ghi rõ điều kiện gây lỗi trong bug report |
| 19 | Dữ liệu trùng / không nhất quán | SQL `GROUP BY … HAVING COUNT(*) > 1`; phân trang; gửi 2 lần | Thiếu chống trùng, sắp xếp không ổn định | Requirement yêu cầu duy nhất |
| 20 | API phụ thuộc lỗi | Gọi thẳng API phụ thuộc; message lỗi | Môi trường (Blocked) | Hệ thống xử lý sai khi phụ thuộc lỗi: trừ kho dù thanh toán thất bại, treo vô hạn, 500 |

### 5xx hạ tầng, timeout và API phụ thuộc

- **502/503 hàng loạt** (mọi API cùng lỗi, body là trang HTML của nginx/gateway): xem kênh của team có thông báo deploy không, gọi endpoint health nếu có → lỗi môi trường tạm thời: báo theo quy trình, test **Blocked**, chạy lại sau. Là bug khi lặp lại ổn định với một request cụ thể lúc môi trường bình thường (ví dụ upload file 5 MB lần nào cũng 502).
- **504 với API ghi** (`POST /orders`): **kiểm tra DB trước khi gửi lại** — thao tác có thể đã chạy xong phía sau, gửi lại sẽ sinh đơn trùng.
- **Không có response**: `ECONNREFUSED` (service không chạy, sai port) · `ENOTFOUND` (sai host/DNS) · timeout (VPN, firewall, server treo) · lỗi SSL (chứng chỉ của môi trường test) → phần lớn là môi trường/cấu hình.
- **API phụ thuộc lỗi** (cổng thanh toán sandbox down): kiểm tra hệ thống **xử lý đúng** khi phụ thuộc lỗi — thông báo thân thiện, không tạo dữ liệu dở dang (đơn vẫn PENDING, kho không bị trừ), có timeout. Test case phụ thuộc → Blocked; dùng mock/stub nếu team có.

### Log và request ID

- Nhiều hệ thống trả header kiểu `X-Request-ID` (tên tùy dự án): mã riêng của từng request, cũng được ghi vào log server.
- Báo lỗi kèm **request ID + timestamp có múi giờ** (ví dụ `2026-12-05 09:14:32 UTC+7`) → dev tìm đúng dòng log nhanh.
- Được cấp quyền xem log (Kibana, Grafana… tùy dự án) thì lọc theo request ID; đính kèm đoạn log liên quan, **che** token và dữ liệu cá nhân.

### Bug report cho lỗi API

```text
Summary:   [Order][POST /api/v1/orders] Trả 500 khi quantity là chuỗi
Env:       QA · build 1.4.2 · user an@gmail.com (role USER)
Steps:     curl -i -X POST "https://qa.example.com/api/v1/orders" \
             -H "Authorization: Bearer <đã che>" -H "Content-Type: application/json" \
             -d '{"productId": 2, "quantity": "abc"}'
Expected:  400, message chỉ rõ trường quantity (contract: quantity là số nguyên > 0)
Actual:    500, body chứa stack trace
Evidence:  response + headers (X-Request-ID: 7f3a…), 2026-12-05 09:14 UTC+7
           SELECT stock FROM products WHERE id = 2;   → 5 (kho không bị trừ)
Severity:  Major (thiếu validation + lộ stack trace) · Tần suất: 5/5 · Component: Backend
```

**Khi nào không log bug:** case negative trả đúng mã lỗi theo contract · lỗi do sai môi trường, token cũ, dữ liệu test · môi trường đang deploy (báo theo quy trình; không log defect sản phẩm trừ khi dự án quy định khác) · requirement chưa rõ (hỏi BA/PO trước).

## 10. API automation (mức nhận biết)

- **Chạy collection trong CI**: `hopp test`, Newman hoặc `bru run` → mỗi lần deploy, bộ regression API chạy tự động và báo pass/fail.
- **Viết bằng code**: Java + REST Assured + TestNG (cùng stack với Selenium) hoặc Python + pytest + requests/httpx.
- REST Assured viết theo **given / when / then**: given = chuẩn bị request (base URI, header, body) · when = gửi (method + path) · then = kiểm tra (status, body).

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import io.restassured.http.ContentType;
import org.testng.annotations.Test;

public class OrderApiTest {
    private static final String BASE_URL = "https://qa.example.com";

    @Test
    public void getOrder_returnsCorrectData() {
        String token = given()
                .baseUri(BASE_URL)
                .contentType(ContentType.JSON)
                .body("{\"email\": \"an@gmail.com\", \"password\": \"Abc@1234\"}")
            .when()
                .post("/api/v1/login")
            .then()
                .statusCode(200)
                .extract().path("token");

        given()
                .baseUri(BASE_URL)
                .header("Authorization", "Bearer " + token)
            .when()
                .get("/api/v1/orders/101")
            .then()
                .statusCode(200)
                .body("id", equalTo(101))
                .body("status", equalTo("COMPLETED"));
    }
}
```

- Login trong test chỉ để minh họa chaining; thực tế lấy token một lần ở `@BeforeClass` rồi dùng lại.
- Cùng ý tưởng với pytest:

```python
def test_get_order_returns_correct_data(client, auth_headers):
    res = client.get("/api/v1/orders/101", headers=auth_headers)
    assert res.status_code == 200
    assert res.json()["status"] == "COMPLETED"
```

## Ghi nhớ nhanh
- Request = Method + URL + Headers + Body; Response = Status + Headers + Body. Status 200 chưa chắc Pass — và **non-2xx chưa chắc là bug**.
- PUT toàn bộ, PATCH một phần; Safe: GET; Idempotent: GET, PUT, DELETE.
- 400 hình thức · 422 nghiệp vụ · 409 xung đột · 401 chưa xác thực · 403 không quyền (có thể trả 404 để ẩn resource) · 405 sai method (`Allow`) · 415 sai `Content-Type` · 429 quá nhiều request (`Retry-After`).
- 500 lỗi ứng dụng (gần như luôn là bug) · 502/503/504 thường do gateway/hạ tầng → kiểm tra môi trường trước; 504 với API ghi → kiểm tra DB trước khi gửi lại.
- Xử lý lỗi API: Context → Expected → Reproduce → Request → Response → Khoanh vùng → DB → **Classify** → Evidence → Report → Retest/Regression.
- cURL: `-X -H -d -i -v -b -c`. Hoppscotch `<<biến>>` + `pw.*` · Postman `{{biến}}` + `pm.*` · Bruno `{{biến}}` + file `.bru` trong Git.
- JMeter: Thread Group → HTTP Request → CSV Data Set → JSON Extractor → Assertion → Listener; biến `${...}`; 4xx mong đợi → Ignore Status; non-GUI `-n -t -l -e -o`.
- Thiết kế test case: Positive → Validation → Auth → Không tồn tại/Trùng → Verify DB.
