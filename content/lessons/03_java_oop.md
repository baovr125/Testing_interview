# Bài 3 — Java cơ bản & OOP

> Trọng số Audit: **Java 10% + OOP 5%**

## 1. Nền tảng Java: JDK, JRE, JVM

| Thành phần | Vai trò |
|---|---|
| **JVM** (Java Virtual Machine) | Máy ảo chạy bytecode → Java chạy được trên nhiều hệ điều hành |
| **JRE** (Java Runtime Environment) | JVM + thư viện để **chạy** chương trình |
| **JDK** (Java Development Kit) | JRE + công cụ **phát triển** (trình biên dịch `javac`…) |

```text
LoginTest.java --(javac)--> LoginTest.class (bytecode) --(JVM)--> chạy trên Windows/macOS/Linux
```

**JDK ⊃ JRE ⊃ JVM.** Viết code automation cần cài **JDK**.

## 2. Kiểu dữ liệu

- **8 kiểu nguyên thủy** (lưu trực tiếp giá trị): `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`.
- **Kiểu tham chiếu** (biến lưu tham chiếu tới object): `String`, mảng, class, interface. **String không phải kiểu nguyên thủy.**
- **Wrapper class**: `Integer`, `Double`, `Boolean`… — Collection chỉ chứa object nên dùng `List<Integer>`, không dùng `List<int>`. Java tự chuyển `int` ↔ `Integer` (autoboxing).

```java
int quantity = 2;
double price = 19.99;
boolean isActive = true;
String name = "tester01";
List<Integer> ids = new ArrayList<>();
ids.add(quantity);          // autoboxing: int → Integer
```

## 3. Điều kiện và vòng lặp

| Cấu trúc | Dùng khi |
|---|---|
| `if / else`, `switch` | Rẽ nhánh theo điều kiện / theo giá trị |
| `for` | Biết trước số lần lặp |
| `while` | Lặp đến khi điều kiện sai |
| `do-while` | Chạy ít nhất một lần |
| `for-each` | Duyệt mảng, Collection |
| `break` / `continue` | Thoát vòng lặp / bỏ qua lần lặp hiện tại |

```java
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
        continue;
    }
    System.out.println(item.getText());
}
```

## 4. Array và Collections

| | Array | ArrayList |
|---|---|---|
| Kích thước | Cố định | Tự thay đổi |
| Phần tử | Nguyên thủy hoặc object | Chỉ object |
| Số phần tử | `length` | `size()` |

| Collection | Đặc điểm | Dùng trong Selenium |
|---|---|---|
| `List` (`ArrayList`) | Có thứ tự, cho phép trùng | `findElements()`, `Select.getOptions()` |
| `Set` (`HashSet`) | Không trùng | `getWindowHandles()` |
| `Map` (`HashMap`) | Key – Value | Test data, cấu hình |

```java
String[] browsers = {"chrome", "firefox", "edge"};      // browsers.length = 3

List<WebElement> results = driver.findElements(By.cssSelector(".product-name"));
for (WebElement item : results) {
    Assert.assertTrue(item.getText().toLowerCase().contains("phone"));
}

Set<String> handles = driver.getWindowHandles();

Map<String, String> account = new HashMap<>();
account.put("username", "tester01");
account.put("password", "Abc@1234");
```

## 5. String

- **`==`** so sánh hai biến có trỏ cùng một object không; **`equals()`** so sánh **nội dung** → so sánh text trên UI luôn dùng `equals()` hoặc assertion.
- String **bất biến**: `trim()`, `replace()`, `toLowerCase()` trả về chuỗi **mới**, không sửa chuỗi cũ → phải gán lại `s = s.trim();`.
- Nối chuỗi nhiều lần trong vòng lặp → dùng `StringBuilder`.

```java
String expected = "Dashboard";
String actual = new String("Dashboard");
actual == expected;          // false — khác object
actual.equals(expected);     // true  — cùng nội dung

String cleaned = "  Welcome, Tester01  ".trim();      // "Welcome, Tester01"
cleaned.toLowerCase().contains("tester01");          // true
cleaned.equalsIgnoreCase("welcome, tester01");       // true
cleaned.split(", ")[1];                              // "Tester01"
```

## 6. `static` và `final`

- **`static`**: thuộc về **class**, gọi qua tên class, không cần tạo object (hàm tiện ích, hằng số dùng chung).
- **`final`**: **không thay đổi** được — biến không gán lại, method không override, class không kế thừa.
- Hằng số trong framework: `public static final`.

```java
public class Constants {
    public static final int TIMEOUT = 10;
    public static final String BASE_URL = "https://qa.example.com";
}

public class DataUtils {
    public static String randomEmail() {
        return "auto_" + System.currentTimeMillis() + "@test.com";
    }
}

driver.get(Constants.BASE_URL + "/register");
String email = DataUtils.randomEmail();
```

## 7. Exception

- **Exception** là lỗi xảy ra khi chương trình chạy. Xử lý bằng `try-catch`, `finally` luôn chạy.
- **Checked**: kiểm tra lúc biên dịch, bắt buộc xử lý (`IOException`, `FileNotFoundException`).
- **Unchecked**: kế thừa `RuntimeException`, xảy ra lúc chạy, không bắt buộc xử lý (`NullPointerException`, `ArrayIndexOutOfBoundsException`). **Exception của Selenium là unchecked.**
- **`throw`** ném ra một exception; **`throws`** khai báo method có thể ném exception.
- Không dùng try-catch để "nuốt" lỗi làm test pass sai. Import đúng `org.openqa.selenium.NoSuchElementException`.

```java
public static Properties loadConfig(String path) throws IOException {     // throws
    Properties prop = new Properties();
    try (FileInputStream input = new FileInputStream(path)) {
        prop.load(input);
    }
    return prop;
}

public boolean isErrorDisplayed() {
    try {
        return driver.findElement(By.id("error-message")).isDisplayed();
    } catch (NoSuchElementException e) {
        return false;
    }
}

if (browser == null) {
    throw new IllegalArgumentException("Chưa cấu hình browser");          // throw
}
```

| Exception Selenium | Nguyên nhân thường gặp |
|---|---|
| `NoSuchElementException` | Locator sai, element chưa xuất hiện, nằm trong iframe |
| `TimeoutException` | Explicit Wait hết thời gian |
| `StaleElementReferenceException` | Trang/element đã tải lại sau khi tìm |
| `ElementNotInteractableException` | Element bị ẩn, chưa tương tác được |
| `ElementClickInterceptedException` | Element bị phần tử khác che |

## 8. OOP

### Class, Object, Method, Constructor
- **Class**: bản thiết kế gồm thuộc tính và method. **Object**: thực thể tạo từ class bằng `new` (`new ChromeDriver()`, `new LoginPage(driver)`).
- **Method**: khối code thực hiện một hành động. **Constructor**: cùng tên class, không có kiểu trả về, chạy khi tạo object, dùng để khởi tạo.
- **`this`**: object hiện tại (`this.driver = driver`). **`super`**: class cha (`super(driver)` gọi constructor của BasePage).

### Access modifier

| Modifier | Phạm vi |
|---|---|
| `private` | Chỉ trong class |
| (mặc định) | Trong cùng package |
| `protected` | Cùng package + class con |
| `public` | Mọi nơi |

### 4 tính chất OOP

| Tính chất | Ý nghĩa | Ví dụ trong framework |
|---|---|---|
| **Encapsulation** | Ẩn dữ liệu (`private`), truy cập qua method `public` | Locator `private` trong `LoginPage`; test chỉ gọi `login()` |
| **Inheritance** | Class con dùng lại code class cha (`extends`) | `LoginTest extends BaseTest`, `LoginPage extends BasePage` |
| **Polymorphism** | Một kiểu, nhiều hình thái | `WebDriver driver = new ChromeDriver()` — đổi sang `new FirefoxDriver()` chỉ sửa 1 dòng |
| **Abstraction** | Ẩn chi tiết, chỉ đưa ra cái cần dùng | Interface `WebDriver`, abstract class `BasePage` |

### Overloading và Overriding

| | Overloading | Overriding |
|---|---|---|
| Ở đâu | Cùng một class | Class cha – class con |
| Tham số | Khác nhau | Giống hệt |
| Quyết định lúc | Biên dịch | Chạy chương trình |
| Đánh dấu | — | `@Override` |

```java
public class BasePage {
    protected WebDriver driver;

    protected void click(By locator) {                       // overloading
        click(locator, 10);
    }

    protected void click(By locator, int timeoutSeconds) {   // overloading
        new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds))
                .until(ExpectedConditions.elementToBeClickable(locator)).click();
    }

    public boolean isLoaded() {
        return true;
    }
}

public class LoginPage extends BasePage {
    @Override
    public boolean isLoaded() {                              // overriding
        return driver.getCurrentUrl().contains("/login");
    }
}
```

### Abstract class và Interface

| | Abstract class | Interface |
|---|---|---|
| Tạo object trực tiếp | Không | Không |
| Method | Có code + method abstract | Chủ yếu abstract (Java 8+ có `default`, `static`) |
| Biến | Mọi loại | Chỉ hằng số `public static final` |
| Constructor | Có | Không |
| Kế thừa | `extends` một class | `implements` nhiều interface |
| Dùng khi | Các class con có **code chung** (BasePage) | Chỉ cần **hợp đồng/khả năng** (WebDriver, TakesScreenshot) |

```java
public abstract class BasePage {
    protected WebDriver driver;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
    }

    protected void type(By locator, String text) {
        driver.findElement(locator).clear();
        driver.findElement(locator).sendKeys(text);
    }

    public abstract boolean isLoaded();
}

// ChromeDriver implement nhiều interface: WebDriver, TakesScreenshot, JavascriptExecutor…
File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
```

## 9. Java trong một project Selenium

- Thư viện **selenium-java** cho phép điều khiển trình duyệt bằng code Java.
- **Maven** (`pom.xml`) quản lý thư viện: selenium-java, testng.
- **TestNG** tổ chức test, setup/teardown, assertion, report.
- OOP dùng để xây **Page Object Model**: `BaseTest` (mở/đóng trình duyệt), `BasePage` (hàm dùng chung), các Page (locator `private` + action `public`), các Test (kịch bản + assertion).

## 10. Bài tập code cơ bản

```java
// Đảo ngược chuỗi
String input = "tester";
String reversed = "";
for (int i = input.length() - 1; i >= 0; i--) {
    reversed += input.charAt(i);
}
// hoặc: new StringBuilder(input).reverse().toString()  → "retset"

// Đếm số lần xuất hiện của mỗi ký tự
Map<Character, Integer> counts = new HashMap<>();
for (char c : input.toCharArray()) {
    counts.put(c, counts.getOrDefault(c, 0) + 1);
}
// t=2, e=2, s=1, r=1 (HashMap không đảm bảo thứ tự)

// Tìm số lớn nhất trong mảng
int[] numbers = {5, 12, 3, 9};
int max = numbers[0];
for (int n : numbers) {
    if (n > max) {
        max = n;
    }
}
// max = 12
```

Khi làm bài tập trực tiếp: **nói ý tưởng trước**, rồi mới viết code.

## Ghi nhớ nhanh
- JDK ⊃ JRE ⊃ JVM. 8 kiểu nguyên thủy; String là kiểu tham chiếu.
- So sánh text: `equals()`. String bất biến → gán lại kết quả.
- `static` = thuộc class; `final` = không đổi. Exception Selenium là unchecked; `throw` ≠ `throws`.
- 4 tính chất OOP + ví dụ framework. Overloading = khác tham số; Overriding = class con viết lại.
- Abstract class (code chung, extends 1) vs Interface (hợp đồng, implements nhiều).
