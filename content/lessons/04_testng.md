# Bài 4 — Unit Test với TestNG

> Trọng số Audit: **10%**

## 1. TestNG là gì

**TestNG** là testing framework cho Java dùng để tổ chức và chạy test:
- Đánh dấu method test bằng **annotation**.
- Chạy code chuẩn bị/dọn dẹp trước và sau test (**setup/teardown**).
- Kiểm tra kết quả bằng **assertion**, tạo **report**.
- Tính năng mạnh cho automation: DataProvider, groups, parameters từ XML, parallel, retry, listener, cấu hình suite bằng `testng.xml`.

## 2. Annotation và thứ tự chạy

```text
@BeforeSuite → @BeforeTest → @BeforeClass → @BeforeMethod → @Test → @AfterMethod → @AfterClass → @AfterTest → @AfterSuite
```

| Annotation | Chạy | Thường dùng để |
|---|---|---|
| `@BeforeSuite` / `@AfterSuite` | 1 lần cho cả suite | Khởi tạo report, cấu hình chung |
| `@BeforeTest` / `@AfterTest` | 1 lần cho mỗi thẻ `<test>` trong testng.xml | Cấu hình theo nhóm test |
| `@BeforeClass` / `@AfterClass` | 1 lần cho mỗi class | Chuẩn bị dữ liệu dùng chung cho class |
| `@BeforeMethod` / `@AfterMethod` | Trước / sau **mỗi** `@Test` | Mở / đóng trình duyệt |

Lỗi hay nhầm: `@BeforeTest` gắn với thẻ **`<test>` trong testng.xml**, không phải với từng method `@Test`.

```java
public class BaseTest {
    protected WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
```

Với 2 test A, B trong một class, thứ tự in ra:

```text
BeforeSuite → BeforeTest → BeforeClass
BeforeMethod → Test A → AfterMethod
BeforeMethod → Test B → AfterMethod
AfterClass → AfterTest → AfterSuite
```

JUnit 5 tương ứng: `@BeforeAll`, `@BeforeEach`, `@Test`, `@AfterEach`, `@AfterAll`.

## 3. Assertion

| | Hard Assert (`Assert`) | Soft Assert (`SoftAssert`) |
|---|---|---|
| Khi fail | **Dừng** test ngay | Ghi nhận, **chạy tiếp** |
| Tổng hợp | — | Bắt buộc gọi **`assertAll()`** ở cuối (quên → test luôn pass) |
| Dùng cho | Điều kiện bắt buộc (đăng nhập thành công) | Kiểm tra nhiều trường trên cùng màn hình |

```java
Assert.assertEquals(driver.getTitle(), "Dashboard");               // (actual, expected)
Assert.assertTrue(driver.getCurrentUrl().contains("/dashboard"));
Assert.assertFalse(loginPage.isErrorDisplayed());

SoftAssert soft = new SoftAssert();
soft.assertEquals(profilePage.getFullName(), "Nguyen Van An");
soft.assertEquals(profilePage.getEmail(), "an@gmail.com");
soft.assertAll();
```

Thứ tự tham số: TestNG là `(actual, expected)`, JUnit 5 là `(expected, actual)`. Không có assertion thì script chỉ "chạy", không phải "test".

## 4. testng.xml

Cấu hình việc chạy test mà **không sửa code**: chọn class/method, group, tham số, chạy song song. Chạy bằng IDE hoặc `mvn test` (khai báo trong plugin Surefire).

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

Cấu trúc: **suite → test → classes → class → methods**.

## 5. Data-driven với `@DataProvider`

- DataProvider trả về `Object[][]`: **mỗi hàng = một lần chạy, mỗi cột = một tham số**.
- Test khai báo `dataProvider = "tên"`; DataProvider ở class khác → thêm `dataProviderClass` (method thường để `static`).
- Dữ liệu có thể đọc từ CSV, Excel, JSON thay vì viết cứng.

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

@Test(dataProvider = "invalidLogin", dataProviderClass = LoginData.class)
public void loginWithInvalidData(String username, String password, String expectedError) {
    LoginPage loginPage = new LoginPage(driver);
    loginPage.login(username, password);
    Assert.assertEquals(loginPage.getErrorMessage(), expectedError);
}
```

→ Test chạy 3 lần, report hiện kết quả cho từng bộ dữ liệu.

## 6. Parameterized test với `@Parameters`

- Lấy giá trị từ thẻ `<parameter>` trong testng.xml — dùng cho **cấu hình chạy** (browser, môi trường, URL).
- `@Optional` cung cấp giá trị mặc định khi XML không khai báo (chạy trực tiếp từ IDE).

```java
@Parameters({"browser"})
@BeforeMethod
public void setUp(@Optional("chrome") String browser) {
    driver = browser.equals("firefox") ? new FirefoxDriver() : new ChromeDriver();
}
```

| | `@Parameters` | `@DataProvider` |
|---|---|---|
| Nguồn | testng.xml | Method trong code (có thể đọc file) |
| Dùng cho | Cấu hình chạy | Nhiều bộ dữ liệu test |

## 7. Groups (Filter)

- Gắn nhãn: `@Test(groups = {"smoke", "login"})`; một test thuộc được nhiều group.
- Chọn group trong testng.xml bằng `include` / `exclude` (ví dụ chỉ chạy smoke khi có build mới).
- Setup/teardown thêm `alwaysRun = true` để vẫn chạy khi lọc theo group.

```java
@Test(groups = {"smoke", "login"})
public void loginSuccess() { /* ... */ }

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

## 8. Kiểm tra exception

- `@Test(expectedExceptions = ...)`: pass khi method ném đúng exception, fail nếu không có exception.
- `expectedExceptionsMessageRegExp` kiểm tra nội dung thông báo; hoặc dùng `Assert.assertThrows`.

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

## 9. Timeout và Retry

- **`timeOut`** (mili-giây): test chạy quá thời gian → fail, tránh test treo làm kẹt suite.
- **Retry**: class implement `IRetryAnalyzer`, method `retry()` trả `true` nếu còn lượt; gắn bằng `retryAnalyzer`.
- Retry giảm ảnh hưởng lỗi tạm thời (mạng chậm) nhưng **không thay thế** việc tìm và sửa flaky test.

```java
public class RetryAnalyzer implements IRetryAnalyzer {
    private int count = 0;
    private static final int MAX_RETRY = 2;

    @Override
    public boolean retry(ITestResult result) {
        if (count < MAX_RETRY) {
            count++;
            return true;
        }
        return false;
    }
}

@Test(timeOut = 30000, retryAnalyzer = RetryAnalyzer.class)
public void checkoutSuccess() { /* ... */ }
```

## 10. Chạy song song (Parallel)

- testng.xml: `parallel="methods | classes | tests | instances"` + `thread-count`.
- Mỗi luồng phải có **WebDriver riêng** → lưu trong `ThreadLocal<WebDriver>`; dữ liệu test cũng phải độc lập.
- DataProvider có thể chạy song song bằng `@DataProvider(parallel = true)`.

```java
public class DriverManager {
    private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();

    public static WebDriver getDriver() { return DRIVER.get(); }

    public static void setDriver(WebDriver driver) { DRIVER.set(driver); }

    public static void quitDriver() {
        DRIVER.get().quit();
        DRIVER.remove();
    }
}
```

## 11. ITestContext

- Object TestNG cung cấp, chứa thông tin của thẻ **`<test>` đang chạy**: tên, test đã pass/fail, thời gian.
- Nhận làm tham số của method TestNG; chia sẻ dữ liệu giữa các test trong cùng `<test>` bằng `setAttribute` / `getAttribute`.

```java
@BeforeClass
public void login(ITestContext context) {
    context.setAttribute("token", authApi.login("tester01", "Abc@1234"));
}

@Test
public void getProfile(ITestContext context) {
    String token = (String) context.getAttribute("token");
}
```

## 12. Các thuộc tính khác của `@Test`

| Thuộc tính | Ý nghĩa |
|---|---|
| `priority` | Thứ tự chạy, số nhỏ chạy trước (mặc định theo tên method) |
| `dependsOnMethods` | Test phụ thuộc test khác; test kia fail → test này bị **skip** |
| `enabled = false` | Tạm tắt test |
| `invocationCount` | Chạy một test nhiều lần |
| `groups`, `dataProvider`, `timeOut`, `retryAnalyzer`, `expectedExceptions` | Như các phần trên |

Test tốt nên **độc lập** → hạn chế `priority` và `dependsOnMethods` (khó chạy riêng, khó chạy song song).

## 13. Listener và Report

- **Listener** lắng nghe sự kiện khi chạy test (bắt đầu, pass, fail, skip). Phổ biến: `ITestListener.onTestFailure` để **chụp screenshot khi fail**.
- Khai báo bằng `@Listeners(...)` trên class hoặc thẻ `<listeners>` trong testng.xml.
- Report: TestNG tạo HTML trong `test-output`; chạy bằng Maven thì ở `target/surefire-reports`. Report đẹp hơn: Extent Reports, Allure.

```java
public class ScreenshotListener implements ITestListener {
    @Override
    public void onTestFailure(ITestResult result) {
        File screenshot = ((TakesScreenshot) DriverManager.getDriver()).getScreenshotAs(OutputType.FILE);
        System.out.println("Fail: " + result.getName() + " — " + screenshot.getAbsolutePath());
    }
}

@Listeners(ScreenshotListener.class)
public class LoginTest extends BaseTest { /* ... */ }
```

## Ghi nhớ nhanh
- Thứ tự: **Suite → Test → Class → Method → @Test → Method → Class → Test → Suite**.
- Hard Assert dừng ngay; Soft Assert cần `assertAll()`.
- `@DataProvider` (`Object[][]`) = nhiều bộ dữ liệu; `@Parameters` = cấu hình từ XML.
- Groups + include/exclude; `expectedExceptions`; `timeOut`; `IRetryAnalyzer`.
- Parallel → `ThreadLocal<WebDriver>`. ITestContext → chia sẻ dữ liệu trong `<test>`. Listener → screenshot khi fail.
