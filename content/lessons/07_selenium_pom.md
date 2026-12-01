# Bài 7 — Web Automation: Selenium & Page Object Model

> Trọng số Audit: **Web Automation Test 10% + Page Object Model 5%**

## 1. Automation Testing

**Automation Testing**: dùng công cụ/script để tự động thực hiện test case, so sánh actual với expected và tạo report. Automation không tự nghĩ ra test case — test case tốt và tư duy test vẫn là nền tảng.

**Vì sao cần:** regression lặp lại mỗi sprint và tăng dần; automation chạy nhanh, lặp lại chính xác, chạy ngoài giờ, nhiều trình duyệt, nhiều bộ dữ liệu, phản hồi nhanh trong CI/CD → tester có thời gian cho exploratory.

| Ưu điểm | Nhược điểm |
|---|---|
| Nhanh, lặp lại chính xác, tái sử dụng | Chi phí ban đầu cao, cần kỹ năng lập trình |
| Nhiều trình duyệt, nhiều dữ liệu | Tốn công bảo trì khi UI thay đổi |
| Tích hợp CI/CD, có report | Không đánh giá được UX; chỉ kiểm tra những gì đã lập trình; có thể flaky |

| | Manual | Automation |
|---|---|---|
| Phù hợp | Chức năng mới, exploratory, UX, ad-hoc | Regression, smoke, data-driven |
| Chi phí ban đầu / dài hạn | Thấp / cao | Cao / thấp |
| Khi UI thay đổi | Ít ảnh hưởng | Phải sửa script |

- **Nên automation:** lặp lại nhiều (regression, smoke), chức năng ổn định, luồng quan trọng (login, checkout), nhiều bộ dữ liệu, nhiều trình duyệt.
- **Không nên:** chạy 1–2 lần, exploratory, UX/giao diện đẹp hay xấu, chức năng thay đổi liên tục, CAPTCHA/OTP. Nguyên tắc: chi phí phải nhỏ hơn lợi ích.
- **Không thay thế hoàn toàn manual** — automation lo phần lặp lại, manual lo phần cần tư duy, cảm nhận.
- **CI/CD:** push code → build → unit test → deploy môi trường test → chạy automation (smoke/regression) → report → pass thì deploy tiếp, fail thì dừng pipeline. Automation là "quality gate" (Jenkins, GitHub Actions, GitLab CI).

## 2. Selenium và WebDriver

- **Selenium**: bộ công cụ mã nguồn mở tự động hóa **trình duyệt web**; đa ngôn ngữ (Java, Python, C#, JavaScript…) và đa trình duyệt. Mobile app dùng công cụ khác (Appium).
- Thành phần: **WebDriver** (thư viện chính), **IDE** (ghi/phát lại thao tác), **Grid** (chạy song song nhiều máy).

```text
Test Script (Java) → Selenium Library → (lệnh HTTP theo chuẩn W3C WebDriver) → Browser Driver (chromedriver…) → Browser
```

- **Browser Driver**: ChromeDriver, GeckoDriver (Firefox), EdgeDriver; phiên bản phải khớp trình duyệt. Từ Selenium 4.6, **Selenium Manager** tự tải driver phù hợp.
- `close()` đóng tab hiện tại; `quit()` đóng toàn bộ trình duyệt và kết thúc session.

```java
WebDriver driver = new ChromeDriver();
driver.manage().window().maximize();
driver.get("https://qa.example.com/login");
driver.getTitle();
driver.getCurrentUrl();
driver.navigate().back();      // forward(), refresh()
driver.quit();
```

## 3. Locator

HTML mẫu:

```html
<form id="login-form">
  <input id="username" name="username" class="form-control" type="text">
  <input id="password" name="password" class="form-control" type="password">
  <input id="remember-me" type="checkbox"> Remember me
  <button id="login-btn" type="submit" class="btn btn-primary">Login</button>
  <a href="/forgot-password">Forgot your password?</a>
</form>
```

| Locator | Cú pháp | Ghi chú |
|---|---|---|
| ID | `By.id("username")` | Nhanh, thường duy nhất |
| Name | `By.name("password")` | Hay dùng cho form |
| Class Name | `By.className("btn-primary")` | Chỉ một class |
| Tag Name | `By.tagName("button")` | Thường dùng với `findElements` |
| Link Text | `By.linkText("Forgot your password?")` | Thẻ `<a>`, khớp toàn bộ text |
| Partial Link Text | `By.partialLinkText("Forgot")` | Thẻ `<a>`, khớp một phần |
| CSS Selector | `By.cssSelector("#login-form button[type='submit']")` | Ngắn gọn, linh hoạt |
| XPath | `By.xpath("//button[text()='Login']")` | Mạnh nhất, tìm theo text |

**CSS Selector:** `#id` · `.class` · `tag[attr='value']` · `cha con` · `cha > con` · `[attr*='abc']` (chứa) · `[attr^='abc']` (bắt đầu) · `[attr$='abc']` (kết thúc) · `:nth-child(n)`.

**XPath:** absolute `/html/body/div[1]/…` (dễ hỏng, không dùng) vs relative `//…` (nên dùng).

```text
//input[@id='username']                        theo thuộc tính
//button[text()='Login']                       theo text chính xác
//button[contains(text(),'Log')]               text chứa một phần
//input[starts-with(@id,'user')]               thuộc tính bắt đầu bằng
//input[@type='text' and @name='username']     nhiều điều kiện
//label[text()='Password']/following-sibling::input   phần tử anh em phía sau
//span[text()='Phone X']/..                    đi lên phần tử cha
```

| | CSS Selector | XPath |
|---|---|---|
| Cú pháp | Ngắn, dễ đọc | Dài hơn |
| Tìm theo text | Không | Có |
| Đi lên phần tử cha | Không | Có |
| Tốc độ | Thường nhanh hơn chút | Chậm hơn không đáng kể |

**Chọn locator:** tiêu chí **duy nhất + ổn định**; ưu tiên **ID → Name → CSS → Relative XPath**; tốt nhất là `data-testid` nếu dev hỗ trợ. Tránh absolute XPath, index, id/class sinh động (`input-8472`, `css-1x2y3z`), text đổi theo ngôn ngữ. Kiểm tra trên DevTools: tab Elements, `Ctrl+F`, nhập locator → phải `1 of 1`.

**findElement vs findElements:** `findElement` trả 1 `WebElement`, không thấy → `NoSuchElementException`; `findElements` trả `List<WebElement>`, không thấy → **List rỗng** (dùng để đếm hoặc kiểm tra element không tồn tại). `WebElement` là interface đại diện cho element đã tìm được.

## 4. Thao tác với element

| Method | Mục đích |
|---|---|
| `click()` | Click |
| `sendKeys("text")` / `sendKeys(Keys.ENTER)` | Nhập text / gửi phím |
| `clear()` | Xóa nội dung ô nhập |
| `getText()` | Text **hiển thị** (ô input thường trả rỗng) |
| `getAttribute("value")` | Giá trị đang có trong ô input |
| `submit()` | Gửi form (nên ưu tiên click nút Submit) |
| `isDisplayed()`, `isEnabled()`, `isSelected()` | Kiểm tra trạng thái |

| Thành phần | Cách xử lý |
|---|---|
| **Dropdown `<select>`** | `Select s = new Select(element)` → `selectByVisibleText`, `selectByValue`, `selectByIndex`, `getFirstSelectedOption()`, `getOptions()`. Dropdown tự thiết kế (div/li): click mở rồi click option |
| **Checkbox / Radio** | `click()` + `isSelected()`; checkbox kiểm tra trạng thái trước khi click; radio chỉ chọn 1 trong nhóm |
| **Alert** (JavaScript) | `wait.until(alertIsPresent())` → `driver.switchTo().alert()` → `getText()`, `accept()`, `dismiss()`, `sendKeys()`. Modal HTML **không phải** alert |
| **iframe** | `switchTo().frame(id/name/index/WebElement)` → thao tác → `switchTo().defaultContent()` (`parentFrame()` cho iframe lồng). Locator đúng mà không thấy → kiểm tra iframe |
| **Window / Tab** | `getWindowHandle()` lưu cửa sổ chính → `getWindowHandles()` (Set) → `switchTo().window(handle)` → `close()` → quay lại. Selenium 4: `switchTo().newWindow(WindowType.TAB)` |

```java
Select country = new Select(driver.findElement(By.id("country")));
country.selectByVisibleText("Vietnam");

Alert alert = driver.switchTo().alert();
alert.accept();

String mainWindow = driver.getWindowHandle();
for (String handle : driver.getWindowHandles()) {
    if (!handle.equals(mainWindow)) {
        driver.switchTo().window(handle);
        break;
    }
}
```

Một số API khác hay gặp: `Actions` (hover `moveToElement`, `dragAndDrop`, `doubleClick`, `contextClick`), `JavascriptExecutor` (cuộn trang, click khi bắt buộc), `TakesScreenshot` (chụp màn hình), `driver.manage().getCookies()` / `addCookie()`, upload file bằng `sendKeys("đường_dẫn_file")` vào `input[type=file]`.

## 5. Wait trong Selenium

### Vì sao cần Wait
Trang web tải bất đồng bộ (gọi API, JavaScript render), còn script chạy rất nhanh → tìm element khi nó chưa sẵn sàng sẽ lỗi. **Wait** đồng bộ script với trang. **Timeout** là thời gian chờ tối đa; hết timeout mà điều kiện chưa đạt → exception (Implicit: `NoSuchElementException`; Explicit/Fluent: `TimeoutException`).

### Bốn cách chờ

**Implicit Wait** — thiết lập **toàn cục** cho driver, áp dụng cho mọi `findElement`/`findElements`; chỉ chờ element **có trong DOM**, không chờ hiển thị hay click được. Mặc định 0.

```java
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
```

**Explicit Wait** — chờ **một điều kiện cụ thể** cho một element cụ thể bằng `WebDriverWait` + `ExpectedConditions`; kiểm tra lặp lại (mặc định mỗi 500ms), đạt sớm thì đi tiếp ngay. **Loại nên ưu tiên.**

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
String welcome = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("welcome"))).getText();
wait.until(ExpectedConditions.elementToBeClickable(By.id("login-btn"))).click();
wait.until(ExpectedConditions.urlContains("/dashboard"));
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id("loading")));
```

| ExpectedConditions | Chờ đến khi |
|---|---|
| `presenceOfElementLocated` | Element có trong DOM |
| `visibilityOfElementLocated` | Element hiển thị |
| `elementToBeClickable` | Hiển thị **và** enabled (không kiểm tra bị che) |
| `invisibilityOfElementLocated` | Element ẩn hoặc không còn trong DOM |
| `textToBe` / `textToBePresentInElementLocated` | Text đúng bằng / có chứa giá trị |
| `numberOfElementsToBeMoreThan` | Số element lớn hơn n (dữ liệu tải động) |
| `stalenessOf` | Element cũ đã bị gỡ khỏi DOM (trang tải lại) |
| `urlContains`, `titleContains` | URL / tiêu đề chứa chuỗi |
| `alertIsPresent` | Alert xuất hiện |
| `frameToBeAvailableAndSwitchToIt` | iframe sẵn sàng và chuyển vào |
| `numberOfWindowsToBe` | Đủ số cửa sổ/tab |

**Fluent Wait** — Explicit Wait tùy chỉnh **timeout, khoảng kiểm tra (polling), exception bỏ qua**; `WebDriverWait` chính là một dạng FluentWait cấu hình sẵn.

```java
Wait<WebDriver> wait = new FluentWait<>(driver)
        .withTimeout(Duration.ofSeconds(30))
        .pollingEvery(Duration.ofSeconds(2))
        .ignoring(NoSuchElementException.class);
WebElement report = wait.until(d -> d.findElement(By.id("report-ready")));
```

**`Thread.sleep()`** — dừng **cứng** một khoảng cố định, không có điều kiện: element sẵn sàng sớm vẫn phải chờ (chậm), môi trường chậm hơn mức sleep vẫn fail (flaky). Chỉ dùng tạm khi debug.

### So sánh

| | Implicit | Explicit | Fluent | Thread.sleep |
|---|---|---|---|---|
| Phạm vi | Toàn driver | Từng điều kiện | Từng điều kiện | Tại dòng đó |
| Điều kiện | Có trong DOM | Nhiều (visible, clickable…) | Tùy chỉnh | Không |
| Dừng sớm khi đạt | Có | Có | Có | **Không** |
| Khuyến nghị | Đơn giản | **Ưu tiên** | Khi cần polling riêng | Hạn chế |

**Không trộn Implicit với Explicit Wait**: thời gian chờ khó đoán, kiểm tra element "biến mất/không tồn tại" sẽ chậm vì phải chờ hết implicit timeout. Cách làm khuyến nghị: Implicit = 0, chỉ dùng Explicit.

### Chọn điều kiện chờ theo tình huống

| Tình huống | Điều kiện nên chờ |
|---|---|
| Element xuất hiện sau khi gọi API | `visibilityOfElementLocated` |
| Nút bị lớp loading che | `invisibilityOfElementLocated(loading)` → `elementToBeClickable(nút)` |
| Nội dung đổi nhưng element luôn hiển thị (tổng tiền sau khi áp mã) | `textToBe` hoặc chờ loading biến mất |
| Dropdown phụ thuộc, danh sách tải thêm khi cuộn | `numberOfElementsToBeMoreThan` |
| Bảng tải lại sau khi tìm kiếm | `stalenessOf(phần tử cũ)` → tìm lại element |
| Toast hiện vài giây | Chờ `visibility` và đọc **ngay**, không sleep trước |
| Kiểm tra popup đã đóng | `invisibilityOfElementLocated` |
| Kiểm tra element không tồn tại | `findElements(...).isEmpty()` (Implicit = 0) |
| Chuyển trang / tab mới / alert | `urlContains` / `numberOfWindowsToBe` / `alertIsPresent` |

## 6. Một test script hoàn chỉnh

```java
public class LoginSimpleTest {
    WebDriver driver;
    WebDriverWait wait;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test
    public void loginWithValidAccount() {
        driver.get("https://qa.example.com/login");
        driver.findElement(By.id("username")).sendKeys("tester01");
        driver.findElement(By.id("password")).sendKeys("Abc@1234");
        driver.findElement(By.id("login-btn")).click();

        wait.until(ExpectedConditions.urlContains("/dashboard"));
        String welcome = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.id("welcome"))).getText();
        Assert.assertEquals(welcome, "Welcome, tester01");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
```

Cấu trúc: **Setup → Steps → Wait → Assertion → Teardown**.

## 7. Automation Framework & Page Object Model

**Framework**: cấu trúc, quy tắc, thư viện dùng chung để viết, tổ chức, chạy và báo cáo test thống nhất → dễ bảo trì, tái sử dụng, làm việc nhóm, tách test data và config khỏi code.

**Page Object Model (POM)**: mỗi trang (hoặc component) là một class chứa **locator + action**; class test chỉ chứa **kịch bản + assertion**.

```java
public class LoginPage extends BasePage {
    private final By usernameInput = By.id("username");
    private final By passwordInput = By.id("password");
    private final By loginButton   = By.id("login-btn");
    private final By errorMessage  = By.id("error-message");

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public void login(String username, String password) {
        type(usernameInput, username);
        type(passwordInput, password);
        click(loginButton);
    }

    public String getErrorMessage() {
        return getText(errorMessage);
    }
}

public class LoginTest extends BaseTest {
    @Test
    public void loginWithWrongPasswordShouldShowError() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login("tester01", "WrongPass");
        Assert.assertEquals(loginPage.getErrorMessage(), "Invalid username or password");
    }
}
```

**Vì sao tách Page và Test:** Page biết *thao tác thế nào*, Test quyết định *kiểm tra cái gì*. Locator đổi → sửa **1 chỗ** (20 test cùng dùng `login()` không phải sửa); code tái sử dụng, dễ đọc như test case, ít trùng lặp. Không đặt assertion trong Page; Page lưu `By` locator, tìm element tại thời điểm thao tác.

**Reusable method (BasePage)** — viết một lần, dùng nhiều nơi (nguyên tắc DRY), có sẵn wait:

```java
public abstract class BasePage {
    protected WebDriver driver;
    protected WebDriverWait wait;

    protected BasePage(WebDriver driver) {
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
```

**Test Data & Configuration:** không viết cứng trong code — test data để trong file (JSON, CSV, Excel) hoặc `@DataProvider`; cấu hình (baseUrl, browser, timeout) trong `config.properties` → đổi môi trường không sửa code.

```properties
baseUrl=https://qa.example.com
browser=chrome
timeout=10
```

**Report:** tổng số test, pass/fail/skip, thời gian, lỗi chi tiết, screenshot khi fail (TestNG `test-output`, Extent Reports, Allure).

**Tạo automation project (Maven):**

```text
selenium-java-demo/
├── pom.xml                  # selenium-java, testng
├── testng.xml               # test suite
└── src/test/
    ├── java/
    │   ├── base/BaseTest.java          # mở/đóng trình duyệt
    │   ├── pages/BasePage.java, LoginPage.java
    │   ├── tests/LoginTest.java        # kịch bản + assertion
    │   └── utils/ConfigReader.java
    └── resources/
        ├── config.properties
        └── testdata/login-data.json
```

Chạy bằng `testng.xml` trong IDE hoặc `mvn test`. PageFactory (`@FindBy`) là cách khai báo locator khác — mức nhận biết.

## Ghi nhớ nhanh
- Nên automation: lặp lại, ổn định, quan trọng, nhiều dữ liệu. Không thay thế manual.
- Script → Library → W3C WebDriver → Browser Driver → Browser. `close()` ≠ `quit()`.
- Locator: duy nhất + ổn định; ID → Name → CSS → Relative XPath. XPath tìm được theo text và đi lên cha.
- `findElement` → exception; `findElements` → List rỗng.
- **Wait**: Explicit là chính; Implicit chỉ chờ DOM; Fluent tùy chỉnh polling; `Thread.sleep` chậm và flaky; không trộn Implicit + Explicit.
- POM: Page = locator + action; Test = kịch bản + assertion; BasePage chứa hàm dùng chung.
