# Bài 9 — Git

> Trọng số Audit: **5%**

## 1. Git và GitHub

- **Git**: hệ thống quản lý phiên bản **phân tán** — lưu lịch sử thay đổi, nhiều người cùng làm việc, quay lại phiên bản cũ, làm việc song song trên nhiều nhánh.
- **GitHub** (GitLab, Bitbucket): dịch vụ lưu repository Git trên mạng, có Pull Request, review code, quản lý issue.
- Tester dùng Git để quản lý **code automation**, test data, cấu hình; cộng tác qua nhánh và Pull Request; lấy code mới nhất để chạy test.

## 2. Ba vùng làm việc

```text
Working Directory --git add--> Staging Area --git commit--> Local Repository --git push--> Remote (GitHub)
        ^                                                                                      |
        └--------------------------------------- git pull -------------------------------------┘
```

| Vùng | Ý nghĩa |
|---|---|
| Working Directory | Thư mục chứa file đang sửa |
| Staging Area | Thay đổi đã chọn bằng `git add` cho commit tiếp theo |
| Local Repository | Lịch sử commit trên máy |
| Remote Repository | Bản trên server, đồng bộ bằng `push` / `pull` |

## 3. Lệnh cơ bản

| Lệnh | Ý nghĩa |
|---|---|
| `git clone <url>` | Lấy repository về máy |
| `git status` | Xem file thay đổi |
| `git add <file>` | Đưa thay đổi vào staging |
| `git commit -m "..."` | Tạo commit kèm mô tả |
| `git push` | Đẩy commit lên remote |
| `git pull` | Lấy code mới về và gộp |
| `git fetch` | Chỉ tải thay đổi về, chưa gộp |
| `git log` / `git diff` | Xem lịch sử / chi tiết thay đổi |
| `git branch` / `git switch -c <tên>` | Xem nhánh / tạo và chuyển sang nhánh mới |

```bash
git clone https://github.com/team/automation-tests.git
cd automation-tests
git switch -c feature/login-tests
git status
git add src/test/java/tests/LoginTest.java
git commit -m "Add login tests with invalid data"
git push -u origin feature/login-tests
```

## 4. Branch và Pull Request

**Branch**: nhánh phát triển độc lập, làm việc mới không ảnh hưởng nhánh chính.

Quy trình: từ `main` tạo nhánh cho từng việc (`feature/login-tests`) → commit, push → tạo **Pull Request** → đồng đội review → sửa theo góp ý → approve → merge vào `main`. Trước khi tạo PR, cập nhật code mới nhất của `main` để xử lý conflict sớm và chạy lại test. **Không commit trực tiếp lên main.**

## 5. `fetch` và `pull`

**`git pull` = `git fetch` + `git merge`.** `fetch` an toàn để xem trước có gì mới; `pull` gộp luôn vào nhánh hiện tại và có thể phát sinh conflict.

```bash
git fetch origin
git log main..origin/main --oneline     # các commit mới trên remote
git pull origin main
```

## 6. Merge conflict

Xảy ra khi hai nhánh cùng sửa một đoạn trong cùng file; Git đánh dấu:

```text
<<<<<<< HEAD
    private By loginButton = By.id("login-btn");
=======
    private By loginButton = By.cssSelector("button[type='submit']");
>>>>>>> feature/update-locators
```

Xử lý: đọc cả hai phần → trao đổi với người sửa phần kia nếu cần → giữ nội dung đúng → xóa các ký hiệu → `git add` → `git commit` → **chạy lại test**.

## 7. `.gitignore` — những gì không commit

```text
target/
test-output/
screenshots/
*.log
.idea/
*.iml
.env
```

Không commit: thư mục build, kết quả chạy, report, screenshot, file IDE, và **tuyệt đối không** commit mật khẩu, token. Lỡ commit mật khẩu → đổi mật khẩu ngay (xóa ở commit sau thì vẫn còn trong lịch sử).

## 8. Khôi phục: `revert`, `reset`, `stash`

| Lệnh | Tác dụng | Dùng khi |
|---|---|---|
| `git revert <commit>` | Tạo commit mới đảo ngược thay đổi; lịch sử giữ nguyên | Commit **đã push**, nhánh dùng chung — an toàn |
| `git reset --soft HEAD~1` | Bỏ commit cuối, giữ thay đổi trong staging | Commit **chưa push** |
| `git reset --hard <commit>` | Đưa nhánh về commit cũ, **xóa** thay đổi | Cẩn thận — mất dữ liệu |
| `git stash` / `git stash pop` | Cất tạm / lấy lại thay đổi chưa commit | Cần chuyển nhánh xử lý việc gấp |

## Ghi nhớ nhanh
- Git = quản lý phiên bản; GitHub = lưu repository + cộng tác.
- add → commit → push. pull = fetch + merge.
- Mỗi việc một nhánh → Pull Request → review → merge.
- Conflict: đọc → chọn → xóa ký hiệu → add → commit → chạy lại test.
- Đã push → revert; chưa push → reset. Không commit build, report, mật khẩu.
