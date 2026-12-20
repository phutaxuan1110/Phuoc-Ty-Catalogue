# Phước Tỷ · Cập nhật dữ liệu ngày 20/12/2026

Áp dụng cho repository có `package.json`, `vercel.json`, `src/` và `scripts/` ở thư mục gốc. Đây là bản vá, cần giữ nguyên các tệp còn lại.

## Tệp thay thế

- `scripts/build-static.mjs`
- `scripts/smoke.mjs`
- `src/catalogue/runtime.js`
- `src/data/products.json`
- `src/data/taxonomy.json`
- `src/locales/en.js`
- `src/locales/vi.js`
- `src/services/storage.js`
- `UPDATE_INSTRUCTIONS.md` (hướng dẫn này)

## Tệp mới

- `DATA_MIGRATION_REPORT.md` (đối soát và kiểm thử)

Không có tệp cần xóa thủ công.

## Áp dụng và kiểm tra

1. Dùng nhánh đang triển khai làm gốc. Kiểm tra `git status`, lưu riêng mọi thay đổi chưa commit và ghi lại kết quả `git rev-parse HEAD`. Tạo nhánh bằng `git switch -c update/catalogue-data-20261220`.
2. Đặt ZIP bên ngoài repo. Tại thư mục gốc repo, chạy `unzip -o /duong-dan/Phuoc_Ty_Product_Data_Update.zip` với đường dẫn thực tế. Trên Windows, giải nén ra thư mục tạm rồi chép đè từng tệp đúng đường dẫn. Chỉ hợp nhất thư mục, tuyệt đối không thay nguyên thư mục src hoặc scripts.
3. Dùng Node.js 22. Nếu có package-lock.json dùng npm ci thay cho lệnh cài bên dưới. Bản gốc được cung cấp chưa có lockfile.

```bash
npm install --no-package-lock
npm run build
node scripts/smoke.mjs
npm run build:static
python3 -m http.server 8080 --directory dist
```

4. Mở http://localhost:8080/#products qua HTTP. Kiểm tra 2.422 sản phẩm, tìm 7117, đổi VI/EN, thử lưu và so sánh. Kiểm tra #cat-02/02.07 có 69 sản phẩm, #cat-04/04.05 có 15, #review hiển thị trạng thái trống. Dừng máy chủ bằng Ctrl+C.
5. Kiểm tra đúng phạm vi trước khi đẩy lên GitHub.

```bash
git status --short
git add scripts/build-static.mjs scripts/smoke.mjs src/catalogue/runtime.js src/data/products.json src/data/taxonomy.json src/locales/en.js src/locales/vi.js src/services/storage.js UPDATE_INSTRUCTIONS.md DATA_MIGRATION_REPORT.md
git diff --cached --stat
git commit -m "Sync catalogue with approved Excel categories and public products"
git push -u origin update/catalogue-data-20261220
```

## Vercel và hoàn tác

Mở pull request vào nhánh production. Giữ cấu hình vercel.json hiện tại với lệnh npm run build:static và đầu ra dist. Kiểm tra log Preview, tải lại các URL ở bước 4 và thử ảnh Kim tuyến. Sau khi đạt, merge và kiểm tra lại deployment production đúng commit. Không upload riêng ZIP hoặc thư mục dist làm repository.

Nếu Preview lỗi, giữ nguyên production. Nếu đã triển khai, có thể khôi phục deployment tốt gần nhất trong Vercel, sau đó tạo nhánh sửa từ production và chạy `git revert <SHA-commit-cap-nhat>` với SHA thực của commit dữ liệu hoặc squash. Với merge commit, xác định nhánh cha production trước khi dùng `git revert -m 1 <SHA-merge>`. Kiểm tra lại, push và merge qua pull request để đồng bộ GitHub và Vercel. Hoàn tác mã nguồn không khôi phục ID đã dọn khỏi bộ nhớ trình duyệt. Bản cũ có thể hiển thị lại hàng đã loại, cần kiểm tra quyền công khai trước khi khôi phục.
