# Phước Tỷ Digital Catalogue — V2

Catalogue 6 chương và trang Sản phẩm cần xác nhận. Dữ liệu 2.821 tên duy nhất từ sheet 01 Master của Master Product Classification V2 đã duyệt; 2.308 thuộc danh mục chính, 513 chờ xác nhận tại lần migration này. Tên số 7117 được chuyển thành chuỗi để hiển thị. Không đưa cột B, tồn kho, ghi chú nghiên cứu hoặc Excel nội bộ vào bản deploy. Nhóm biến thể dùng khóa băm từ khóa gom nhóm V2.

## Chạy và triển khai (khuyến nghị: static, không cần dependency)

Node.js 22. Tại thư mục chứa package.json:

```sh
npm run build:static
python -m http.server 8000 --directory dist
```

Mở http://localhost:8000. Không mở trực tiếp index.html bằng file://.

GitHub: tạo repository, upload toàn bộ nội dung thư mục này (không upload dist hoặc node_modules). Vercel: Import Git repository, Framework Preset Other, Root Directory ./, Install Command `echo No dependencies required for static build`, Build Command `npm run build:static`, Output Directory `dist`. Không cần environment variables. vercel.json đã cấu hình. Sau khi deploy, mỗi commit lên nhánh production sẽ kích hoạt deploy theo cấu hình Vercel.

## Vite (tùy chọn)

`npm install`, `npm run dev`, `npm run build`, `npm run preview`. Vite là tùy chọn giữ từ source gốc, chưa kiểm thử build Vite trong môi trường hiện tại vì npm cache không có dependency. Không có lockfile giả.

## Cập nhật dữ liệu

`src/data/products.json`: tên gốc, categoryId và subcategoryId (taxonomy tập trung tại src/catalogue/taxonomy.js), dòng, biến thể, màu/kích thước nhận diện theo tên. Không đổi ID nếu tên không đổi. Dữ liệu chưa xác nhận hiển thị ở #review, không đưa vào A–Z . 279 nhóm nhiều biến thể theo V2. Màu và hiệu ứng là gợi ý theo từ khóa, không phải đặc tính đã xác minh. Ảnh hiện có là hình minh họa, không phải ảnh SKU. Các nhóm mới chưa có ảnh xác minh nên dùng danh sách văn bản.

`src/catalogue/runtime.js`: chương, điều hướng, danh sách, tìm kiếm, bộ lọc, phân trang, chi tiết, yêu thích, so sánh, báo giá dạng sao chép, thư viện hình ảnh. `src/styles/`: CSS gốc và bổ sung tab, phân trang. `public/assets/`: ảnh gốc.

ID và localStorage V2 mới để tránh gán nhầm yêu thích/so sánh của 246 SKU cũ. Link chi tiết cũ không còn tương ứng; link chương mới dùng hash. Trang review công khai theo yêu cầu, không phải trang quản trị.

## Kiểm thử

`node scripts/smoke.mjs` chạy smoke test với DOM mô phỏng. Xem TEST-REPORT.md. Chưa triển khai thật lên GitHub/Vercel.
