# Bài 5 — Database SQL với PostgreSQL

> Trọng số Audit: **10%** (ER Model, DML, DDL)

## 1. Khái niệm cơ sở dữ liệu

- **Database**: nơi lưu dữ liệu có tổ chức. Gồm nhiều **Table** (mỗi bảng một đối tượng: users, orders); **Column** = thuộc tính; **Row** = một bản ghi.
- **SQL** (Structured Query Language): ngôn ngữ truy vấn và thao tác dữ liệu trong cơ sở dữ liệu quan hệ (PostgreSQL, MySQL, SQL Server).
- Tester dùng SQL chủ yếu để **verify dữ liệu** sau thao tác UI/API, tìm test data, phát hiện dữ liệu sai/thiếu/trùng.

### PostgreSQL
- Hệ quản trị CSDL quan hệ mã nguồn mở, miễn phí, hỗ trợ tốt chuẩn SQL.
- Chạy như một **database server**; client (pgAdmin, psql, ứng dụng) kết nối qua **host, port, database, username, password**.
- Cài trên Windows bằng bộ cài từ postgresql.org: đặt mật khẩu cho tài khoản quản trị **`postgres`**, cổng mặc định **5432**.
- Công cụ: **pgAdmin** (giao diện, đi kèm bộ cài), **psql** (dòng lệnh).

```text
psql -h localhost -p 5432 -U postgres -d shop_test

\l          liệt kê database        \dt         liệt kê bảng
\c shop_test  chuyển database       \d users    xem cấu trúc bảng users
\q          thoát
```

## 2. ER Model và khóa

**ER Model** (Entity–Relationship) mô tả dữ liệu ở mức thiết kế; sơ đồ gọi là **ERD**.

| Thành phần | Ý nghĩa | Trở thành |
|---|---|---|
| Entity | Đối tượng cần lưu (User, Order) | Bảng |
| Attribute | Thuộc tính (email, price) | Cột |
| Relationship | Quan hệ giữa các đối tượng | Khóa ngoại |

| Quan hệ | Ví dụ | Thiết kế |
|---|---|---|
| 1-1 | users – user_profiles | Khóa ngoại unique |
| 1-n | Một user có nhiều orders | Khóa ngoại ở bảng phía "nhiều": `orders.user_id` |
| n-n | Đơn hàng – sản phẩm | **Bảng trung gian** `order_items(order_id, product_id)` |

| | Primary Key | Foreign Key |
|---|---|---|
| Mục đích | Xác định duy nhất bản ghi | Liên kết tới PK bảng khác |
| Trùng / NULL | Không trùng, không NULL | Được trùng, có thể NULL |
| Số lượng | 1 trên mỗi bảng (có thể gồm nhiều cột) | Nhiều |

FK đảm bảo **toàn vẹn tham chiếu** (không tạo đơn hàng cho user không tồn tại) và là căn cứ để viết điều kiện JOIN.

## 3. Kiểu dữ liệu PostgreSQL

| Kiểu | Dùng cho |
|---|---|
| `INTEGER`, `BIGINT` | Số nguyên |
| `SERIAL`, `GENERATED ALWAYS AS IDENTITY` | Id tự tăng |
| `NUMERIC(12,2)` | Tiền, số thập phân chính xác (không dùng REAL/DOUBLE PRECISION cho tiền) |
| `VARCHAR(n)` / `TEXT` | Chuỗi có giới hạn / chuỗi dài |
| `BOOLEAN` | true/false |
| `DATE` / `TIMESTAMP` / `TIMESTAMPTZ` | Ngày / ngày giờ / ngày giờ kèm múi giờ |
| `UUID`, `JSONB` | Mã định danh duy nhất, dữ liệu JSON |

Kiểu và độ dài cột là nguồn để thiết kế test case biên: `VARCHAR(50)` → test 50 và 51 ký tự.

**Múi giờ:** `TIMESTAMP` lưu ngày giờ **không** kèm múi giờ; `TIMESTAMPTZ` quy về UTC khi lưu và hiển thị theo múi giờ của phiên kết nối (`SHOW timezone;`). Server lưu UTC mà UI không đổi sang giờ Việt Nam (UTC+7) → lệch **7 giờ**; đơn đặt lúc 06:30 sáng giờ Việt Nam là 23:30 **ngày hôm trước** theo UTC → báo cáo theo ngày có thể sai. Khi so sánh UI, API và DB, ghi rõ mỗi nơi đang dùng múi giờ nào.

## 4. Các nhóm lệnh SQL

| Nhóm | Lệnh | Tác động |
|---|---|---|
| **DDL** (Definition) | CREATE, ALTER, DROP, TRUNCATE | Cấu trúc |
| **DML** (Manipulation) | INSERT, UPDATE, DELETE | Dữ liệu |
| DQL | SELECT | Truy vấn (một số tài liệu xếp vào DML) |
| DCL | GRANT, REVOKE | Phân quyền |
| TCL | BEGIN, COMMIT, ROLLBACK | Giao dịch |

## 5. DDL

### CREATE TABLE và constraints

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

| Constraint | Ý nghĩa |
|---|---|
| `PRIMARY KEY` | Duy nhất, không NULL |
| `REFERENCES` | Khóa ngoại, phải trỏ tới bản ghi tồn tại |
| `NOT NULL` | Bắt buộc |
| `UNIQUE` | Không trùng |
| `CHECK` | Thỏa điều kiện |
| `DEFAULT` | Giá trị mặc định |

Khi test: vi phạm constraint thì hệ thống phải báo lỗi thân thiện, **không trả 500**.

### ALTER, DROP, TRUNCATE và DELETE

```sql
ALTER TABLE users ADD COLUMN birthday DATE;
ALTER TABLE users ALTER COLUMN phone TYPE VARCHAR(20);
ALTER TABLE users DROP COLUMN birthday;

DELETE FROM orders WHERE user_id = 5;     -- xóa dòng theo điều kiện
TRUNCATE TABLE order_logs;                -- xóa hết dữ liệu, giữ cấu trúc
DROP TABLE order_logs;                    -- xóa cả bảng
```

| Lệnh | Nhóm | Xóa gì | WHERE |
|---|---|---|---|
| DELETE | DML | Các dòng thỏa điều kiện | Có |
| TRUNCATE | DDL | Toàn bộ dữ liệu, giữ cấu trúc | Không |
| DROP | DDL | Cả bảng | Không |

## 6. DML và quy tắc an toàn

```sql
INSERT INTO users (full_name, email, phone)
VALUES ('Auto Tester 1', 'auto1@test.com', '0909000001'),
       ('Auto Tester 2', 'auto2@test.com', NULL)
RETURNING id, email;                                    -- PostgreSQL: lấy lại dữ liệu vừa thêm

SELECT id, status FROM users WHERE email = 'auto1@test.com';     -- kiểm tra trước
UPDATE users SET status = 'INACTIVE' WHERE email = 'auto1@test.com';

DELETE FROM users WHERE email LIKE 'auto%@test.com';
```

- UPDATE/DELETE **luôn có WHERE**; chạy SELECT với cùng điều kiện trước.
- Chỉ sửa dữ liệu trên môi trường test khi được phép; không thao tác trên production; không DROP/TRUNCATE trên database dùng chung.

### Transaction và Rollback

- **Transaction**: gom nhiều câu lệnh thành **một đơn vị** — thành công hết (`COMMIT`) hoặc không có gì thay đổi (`ROLLBACK`).
- Ví dụ đặt hàng: tạo đơn và trừ tồn kho nằm trong cùng một transaction. Lỗi ở bước trừ kho → rollback → **không** còn đơn đã tạo mà kho chưa trừ.
- **ACID** (nhớ ý chính): Atomicity — tất cả hoặc không gì cả · Consistency — dữ liệu luôn thỏa constraint · Isolation — transaction chạy đồng thời không thấy dữ liệu dở dang của nhau · Durability — đã COMMIT thì không mất.
- PostgreSQL mặc định mức cô lập **READ COMMITTED**: mỗi câu lệnh chỉ thấy dữ liệu đã commit.

```sql
BEGIN;
INSERT INTO orders (user_id, product_id, quantity, total_amount) VALUES (1, 2, 1, 15000000);
UPDATE products SET stock = stock - 1 WHERE id = 2;
COMMIT;        -- câu nào lỗi thì ROLLBACK: cả hai thay đổi bị hủy
```

**Thử câu lệnh sửa dữ liệu an toàn:**

```sql
BEGIN;
UPDATE products SET stock = 0 WHERE id = 5;
SELECT id, stock FROM products WHERE id = 5;   -- xem kết quả
ROLLBACK;                                      -- hoàn tác; muốn giữ thì COMMIT
```

- pgAdmin, DBeaver, psql mặc định **auto-commit**: mỗi câu lệnh tự commit ngay → chưa `BEGIN` thì không ROLLBACK được.
- Tester dùng kiến thức này để: kiểm tra case lỗi không để lại **dữ liệu dở dang**; hiểu vì sao phiên khác chưa thấy dữ liệu (transaction chưa commit); thử dữ liệu an toàn trên môi trường test.

## 7. Database mẫu cho các ví dụ query

```text
users    (id, full_name, email, phone, status, created_at)
products (id, name, category, price, stock)
orders   (id, user_id, product_id, quantity, total_amount, status, created_at)
```

| users.id | full_name | email | phone | status |
|---|---|---|---|---|
| 1 | Nguyen Van An | an@gmail.com | 0901111111 | ACTIVE |
| 2 | Tran Thi Binh | binh@gmail.com | NULL | ACTIVE |
| 3 | Le Van Cuong | cuong@yahoo.com | 0903333333 | INACTIVE |
| 4 | Pham Thi Dung | dung@gmail.com | NULL | ACTIVE |

| products.id | name | category | price | stock |
|---|---|---|---|---|
| 1 | Laptop Pro 14 | Laptop | 20000000 | 10 |
| 2 | Phone X | Phone | 15000000 | 5 |
| 3 | Headphone Z | Accessory | 2000000 | 0 |
| 4 | Mouse M1 | Accessory | 500000 | 50 |
| 5 | Tablet T10 | Tablet | 8000000 | 7 |

| orders.id | user_id | product_id | quantity | total_amount | status |
|---|---|---|---|---|---|
| 101 | 1 | 1 | 1 | 20000000 | COMPLETED |
| 102 | 1 | 4 | 2 | 1000000 | PENDING |
| 103 | 2 | 2 | 1 | 15000000 | CANCELLED |
| 104 | 2 | 3 | 1 | 2000000 | COMPLETED |

User 3, 4 chưa có đơn; product 5 chưa được đặt.

## 8. Truy vấn cơ bản

```sql
SELECT id, full_name AS customer FROM users;                       -- chọn cột, alias
SELECT * FROM users WHERE status = 'ACTIVE';                       -- lọc → 1, 2, 4
SELECT * FROM orders
WHERE user_id = 1 AND (status = 'PENDING' OR status = 'COMPLETED'); -- AND ưu tiên hơn OR → dùng ngoặc
SELECT name, price FROM products ORDER BY price DESC;              -- sắp xếp (mặc định ASC)
SELECT DISTINCT category FROM products;                            -- bỏ trùng
SELECT * FROM orders ORDER BY created_at DESC LIMIT 2;             -- SQL Server: SELECT TOP 2 …
SELECT * FROM orders ORDER BY id LIMIT 10 OFFSET 20;               -- phân trang: trang 3
SELECT * FROM users WHERE email LIKE '%@gmail.com';                -- % nhiều ký tự, _ một ký tự
SELECT * FROM products WHERE name ILIKE '%phone%';                 -- không phân biệt hoa/thường
SELECT * FROM orders WHERE status IN ('PENDING', 'CANCELLED');
SELECT * FROM products WHERE price BETWEEN 1000000 AND 15000000;   -- bao gồm cả 2 biên
SELECT * FROM users WHERE phone IS NULL;                           -- KHÔNG dùng = NULL
```

| Toán tử | Ví dụ |
|---|---|
| Số học | `+ - * / %` — `price * 0.9`; chia hai số nguyên bỏ phần thập phân: `7 / 2 = 3` |
| So sánh | `= <> != > < >= <=` |
| Logic | `AND OR NOT` |
| Đặc biệt | `BETWEEN`, `IN`, `LIKE` / `ILIKE`, `IS NULL` |
| Nối chuỗi | `full_name \|\| ' <' \|\| email \|\| '>'` |

Lưu ý PostgreSQL: `LIKE` **phân biệt** hoa/thường (`ILIKE` thì không); chuỗi dùng **nháy đơn**; `NULL` ≠ `''` ≠ `0`; với TIMESTAMP nên lọc `>= '2026-05-01' AND < '2026-06-01'` thay vì BETWEEN đến ngày cuối.

## 9. Hàm tổng hợp và nhóm

```sql
SELECT COUNT(*) FROM users;                        -- 4: đếm mọi dòng
SELECT COUNT(phone) FROM users;                    -- 2: bỏ qua NULL
SELECT SUM(total_amount) FROM orders WHERE status = 'COMPLETED';   -- 22.000.000
SELECT AVG(price), MIN(price), MAX(price) FROM products;

SELECT user_id, COUNT(*) AS order_count, SUM(total_amount) AS total_spent
FROM orders
WHERE status <> 'CANCELLED'          -- lọc DÒNG trước khi nhóm
GROUP BY user_id
HAVING SUM(total_amount) > 5000000;  -- lọc NHÓM sau khi nhóm

SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;   -- tìm dữ liệu trùng
```

| | WHERE | HAVING |
|---|---|---|
| Lọc | Từng dòng | Từng nhóm |
| Thời điểm | Trước GROUP BY | Sau GROUP BY |
| Hàm tổng hợp | Không dùng được | Dùng được |

Cột trong SELECT không nằm trong hàm tổng hợp phải có trong GROUP BY.

**Thứ tự thực thi:** `FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`.

## 10. JOIN

Dữ liệu tách nhiều bảng để tránh lặp → JOIN để kết hợp. Điều kiện JOIN thường là **FK = PK** (`orders.user_id = users.id`), xác định qua cấu trúc bảng, ERD, tên cột hoặc hỏi dev. Sai điều kiện → kết quả nhân bản dòng.

| Loại | Kết quả | users (trái) – orders (phải) |
|---|---|---|
| INNER JOIN | Chỉ phần khớp ở cả hai bảng | 4 dòng — Cuong, Dung không xuất hiện |
| LEFT JOIN | Toàn bộ bảng trái + phần khớp (không khớp → NULL) | 6 dòng — Cuong, Dung có order NULL |
| RIGHT JOIN | Toàn bộ bảng phải + phần khớp | `A RIGHT JOIN B` ≡ `B LEFT JOIN A` |

```sql
-- INNER JOIN
SELECT u.full_name, o.id, o.total_amount
FROM users u INNER JOIN orders o ON u.id = o.user_id;

-- User chưa có đơn hàng (LEFT JOIN + IS NULL)
SELECT u.id, u.full_name
FROM users u LEFT JOIN orders o ON u.id = o.user_id
WHERE o.id IS NULL;

-- JOIN 3 bảng: mỗi JOIN một điều kiện ON
SELECT o.id, u.full_name, p.name, o.quantity, o.total_amount
FROM orders o
JOIN users u    ON o.user_id = u.id
JOIN products p ON o.product_id = p.id
WHERE o.id = 101;
```

## 11. Subquery

Query lồng trong query, chạy bên trong trước. Trả về **một giá trị** → so sánh `= > <`; trả về **danh sách** → `IN` / `NOT IN`.

```sql
SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);   -- Laptop, Phone X
SELECT id, full_name FROM users WHERE id IN (SELECT user_id FROM orders);           -- An, Binh
```

`NOT IN` với danh sách có NULL sẽ trả rỗng → khi đó dùng `LEFT JOIN … IS NULL`.

## 12. SQL trong testing

| Kiểm tra | Cách làm |
|---|---|
| Sau thao tác UI | Xác định bảng/cột → (ghi dữ liệu trước) → thao tác → query theo id/email → so từng field với input và business rule → kiểm tra bảng liên quan |
| **Tạo mới** | Đúng **1** bản ghi, dữ liệu khớp input, giá trị mặc định đúng (status, created_at), password đã hash, double-click không tạo trùng |
| **Cập nhật** | So sánh trước – sau: trường sửa đã đổi, trường khác giữ nguyên, `updated_at` thay đổi, không ảnh hưởng bản ghi khác |
| **Xóa** | Hard delete: không còn bản ghi · Soft delete: còn bản ghi, cờ `is_deleted = true` / `status = 'DELETED'`; dữ liệu liên quan xử lý đúng requirement. DELETE trả 204 mà bản ghi vẫn còn → xem cờ soft delete trước khi kết luận bug; GET qua API phải trả 404 |
| **Dữ liệu dở dang** | Thao tác lỗi giữa chừng (API trả 4xx/5xx, timeout) → không có đơn mới, kho không bị trừ, bảng liên quan không có bản ghi nửa vời (transaction đã rollback) |
| **Giữa các bảng** | Bản ghi "mồ côi" bằng `LEFT JOIN … WHERE bảng_cha.id IS NULL`; tồn kho giảm đúng sau khi đặt hàng |
| **Toàn vẹn dữ liệu** | PK không trùng, FK hợp lệ, trường bắt buộc không NULL/rỗng, UNIQUE không trùng, giá trị trong phạm vi (`price > 0`, `stock >= 0`, status hợp lệ) |
| **API vs Database** | Gọi API → query cùng id → so từng field (chú ý `fullName` ↔ `full_name`, định dạng ngày, múi giờ) → API không trả password |
| **Sai / thiếu / trùng** | Trùng: `GROUP BY … HAVING COUNT(*) > 1` · Thiếu: `IS NULL`, LEFT JOIN, so sánh COUNT với UI · Sai: so với business rule (`total_amount <> quantity * price`, `created_at > NOW()`) |

```sql
-- Đơn hàng "mồ côi" (user không tồn tại) → Expected: 0 dòng
SELECT o.* FROM orders o LEFT JOIN users u ON o.user_id = u.id WHERE u.id IS NULL;

-- Dữ liệu không hợp lệ
SELECT * FROM products WHERE price <= 0 OR stock < 0;
SELECT * FROM orders WHERE status NOT IN ('PENDING', 'COMPLETED', 'CANCELLED');
```

### Mẫu SQL trước / sau khi gọi API

Ví dụ: An (user 1) đặt 2 Phone X; requirement trừ kho ngay khi tạo đơn.

```sql
-- 1. TRƯỚC: ghi lại trạng thái
SELECT stock FROM products WHERE id = 2;                -- 5
SELECT COUNT(*) FROM orders WHERE user_id = 1;           -- 2

-- 2. Gọi API: POST /api/v1/orders  {"productId": 2, "quantity": 2}  → 201, id = 105

-- 3. SAU: so với trước
SELECT user_id, product_id, quantity, total_amount, status FROM orders WHERE id = 105;
-- Expected: 1 | 2 | 2 | 30000000 | PENDING   (total_amount = 2 × 15.000.000)
SELECT stock FROM products WHERE id = 2;                -- Expected: 3 (5 − 2)
SELECT COUNT(*) FROM orders WHERE user_id = 1;           -- Expected: 3 (thêm đúng 1 đơn)

-- 4. Case lỗi: quantity = 10 (lớn hơn tồn kho) → 4xx; chạy lại bước 3: không có đơn mới, stock vẫn 5
```

- Query **đúng database của môi trường** đang test.
- API xử lý bất đồng bộ (202, job) → chờ theo thiết kế rồi mới query lại.
- Ghi kết quả SQL trước/sau vào bug report làm evidence.

## Ghi nhớ nhanh
- ER: Entity → bảng, Attribute → cột, Relationship → FK; n-n cần bảng trung gian.
- DDL = cấu trúc (CREATE, ALTER, DROP, TRUNCATE) · DML = dữ liệu (INSERT, UPDATE, DELETE).
- 6 constraint: PRIMARY KEY, REFERENCES, NOT NULL, UNIQUE, CHECK, DEFAULT.
- DELETE (dòng, có WHERE) · TRUNCATE (hết dữ liệu) · DROP (cả bảng).
- PostgreSQL: cổng 5432, user `postgres`, pgAdmin/psql, `ILIKE`, `||`, `RETURNING`, tiền dùng `NUMERIC`.
- WHERE lọc dòng trước nhóm, HAVING lọc nhóm. INNER = khớp cả hai; LEFT = toàn bộ trái.
- Transaction: `BEGIN` → lệnh → `COMMIT` / `ROLLBACK`; tất cả hoặc không gì cả; SQL client thường auto-commit. Case lỗi không được để lại dữ liệu dở dang.
- Verify API: SQL **trước** → gọi API → SQL **sau** → so sánh; đúng DB của môi trường. `TIMESTAMPTZ` lưu UTC → lệch 7 giờ là dấu hiệu quên đổi múi giờ.
