# Phụ lục — Playwright (Nice to know)

> Không có trong target Audit; chỉ cần nắm nếu interviewer hỏi về Graduation Project.

## 1. Playwright là gì

- Framework mã nguồn mở của **Microsoft** để tự động hóa kiểm thử web; hỗ trợ JavaScript/TypeScript, **Python**, Java, .NET.
- Điều khiển 3 engine trình duyệt: **Chromium** (Chrome, Edge), **Firefox**, **WebKit** (Safari); mặc định chạy headless.
- Điểm nổi bật: **auto-wait**, assertion tự chờ (`expect`), **Browser Context** cô lập từng test, công cụ codegen và trace viewer.
- Cài đặt Python: `pip install pytest-playwright` rồi `playwright install`.

## 2. Browser – Context – Page

| Khái niệm | Ý nghĩa |
|---|---|
| Browser | Một phiên bản trình duyệt được khởi chạy |
| BrowserContext | Phiên độc lập như cửa sổ ẩn danh (cookie, storage riêng) → mỗi test sạch, mô phỏng nhiều user cùng lúc |
| Page | Một tab, nơi thao tác |

## 3. Locator, thao tác, assertion

```python
import re
from playwright.sync_api import Page, expect

def test_login_success(page: Page):
    page.goto("https://qa.example.com/login")                       # navigate
    page.get_by_label("Username").fill("tester01")                  # fill: xóa rồi nhập
    page.get_by_label("Password").fill("Abc@1234")
    page.get_by_role("button", name="Login").click()                # click

    expect(page).to_have_url(re.compile(r".*/dashboard"))
    expect(page.get_by_text("Welcome, tester01")).to_be_visible()
```

- Locator ưu tiên theo góc nhìn người dùng: `get_by_role`, `get_by_label`, `get_by_placeholder`, `get_by_text`, `get_by_test_id`; vẫn dùng được CSS/XPath qua `page.locator()`.
- Locator **strict**: khớp nhiều element khi thao tác → lỗi → dùng locator cụ thể hơn hoặc `filter`.
- Assertion `expect(...)` tự thử lại (mặc định 5 giây): `to_have_url`, `to_have_title`, `to_be_visible`, `to_have_text`, `to_contain_text`, `to_be_enabled`, `to_have_count`. Không dùng `assert` thông thường cho UI vì không tự chờ.

## 4. Auto-wait

Trước mỗi thao tác, Playwright tự kiểm tra element: **attached, visible, stable** (không đang animation), **nhận được sự kiện** (không bị che), **enabled**, và **editable** khi `fill`. Chờ tới khi đủ điều kiện hoặc hết timeout (mặc định 30 giây). Nhờ đó code ngắn, không cần wait thủ công hay sleep, ít flaky.

## 5. So sánh với Selenium

| | Selenium | Playwright |
|---|---|---|
| Phát triển bởi | Cộng đồng (SeleniumHQ) | Microsoft |
| Ngôn ngữ | Java, Python, C#, JavaScript, Ruby… | JS/TS, Python, Java, .NET |
| Chờ element | Tự viết Explicit Wait | Auto-wait có sẵn |
| Giao tiếp | Qua Browser Driver (W3C WebDriver) | Kết nối trực tiếp, liên tục tới trình duyệt |
| Điểm mạnh | Lâu đời, cộng đồng lớn, nhiều dự án đang dùng, Grid | Setup nhanh, ổn định, debug tốt, multi-context |

Không có công cụ tốt nhất — chọn theo dự án, team và hạ tầng sẵn có.
