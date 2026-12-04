# Phước Tỷ Digital Catalogue — V3

Catalogue 10 chương, 8 danh mục chính và 27 danh mục con song ngữ. Master V3 được người dùng phê duyệt toàn bộ 2.070 phân loại chính thức và 751 hồ sơ cần xác nhận, tổng 2.821. Không dùng sản phẩm mẫu từ HTML tham chiếu. Không đưa workbook, dòng nguồn, tồn kho, lý do phân loại hoặc ghi chú duyệt vào website.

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

`src/data/products.json`: dữ liệu sản phẩm công khai, giữ ID và tên gốc. `categoryId` và `subcategoryId` là mã chuỗi, `category` là nhãn danh mục con để hiển thị, `verificationStatus` là trạng thái công khai. Với hồ sơ cần xác nhận: `categoryId=review`, `subcategoryId=null`. `src/data/taxonomy.json` là cấu hình dùng chung. 

Khi tích hợp Master mới: lấy ID, tên, mã chính (G), mã con (J) từ sheet 01 Master và đối chiếu trạng thái duyệt; đối chiếu nhãn và quan hệ với sheet 11 Taxonomy V3. Ghép chính xác theo ID và tên; giữ metadata hợp lệ từ JSON trước đó; chỉ xuất trường công khai. Không dùng tên sản phẩm để tự phân loại. Không xuất các sheet Excel nội bộ. Kiểm tra tổng, ID duy nhất, tên gốc, nhóm chờ xác nhận và chạy smoke test.

`src/catalogue/runtime.js`: chương, tabs, routes, danh sách, tìm kiếm, bộ lọc, chi tiết, yêu thích, so sánh, thư viện hình ảnh. `src/styles/`: CSS. `public/assets/`: ảnh giữ nguyên. Local Storage vẫn dùng `pt-state-v2`; không đổi ID. Link chuẩn: `#cat-01/01.03`, `#cat-02/02.01`, `#p/<id>`; các link cũ được chuyển hướng an toàn. Trang review công khai theo yêu cầu. Không có giỏ báo giá.

## Kiểm thử

`node scripts/smoke.mjs` chạy smoke test với DOM mô phỏng. Xem TEST-REPORT.md (V3). Chưa triển khai thật lên GitHub/Vercel.
