# Kiểm thử Phước Tỷ Catalogue V3

## Kết quả thực tế
- PASS: `node --check src/catalogue/runtime.js`.
- PASS: `node scripts/smoke.mjs` trên DOM mô phỏng: 10 chương, 27 danh mục con, sidebar phẳng, chỉ báo chương, tất cả 2.821 trang chi tiết và breadcrumb, các danh mục rỗng, phân trang từng danh mục, 3 display modes, bộ lọc cha/con A–Z, tìm kiếm Blue kết hợp lọc màu, favorites, compare tối đa 4, chuyển hướng legacy, CTA Kim tuyến và bộ lọc kích thước, gợi ý hiệu ứng không có sản phẩm review, số lượng review và A–Z. Nút chương trước/sau và fallback tab không hợp lệ được kiểm tra ở mức logic.
- PASS: `npm run build:static` bằng Node 22.16.0, theo vercel.json. Kiểm tra HTTP GET taxonomy từ dist thành công.
- PASS: kiểm tra file tồn tại cho 90 tham chiếu ảnh trong các JSON mapping (bao gồm tham chiếu lặp). Tài nguyên ảnh không thay đổi so với baseline.
- PASS: đối chiếu ID/tên của 2.821 sản phẩm với Master, quan hệ parent/subcategory, 2.070 official + 751 review, nhóm D giữ trong review; không đưa Excel vào gói deploy.
- PASS: kiểm tra source CSS vẫn có font-weight 400 cho class product-name và màu trắng cho small ở tab active. Không đồng nghĩa kiểm tra giao diện thực tế.
- NOT TESTED: tương tác browser thực tế, back/forward, focus và điều hướng bàn phím thực tế, image zoom/viewer, fullscreen, clipboard, Local Storage qua reload, render ảnh trong browser, responsive ở 390/768/1280/1440px, horizontal overflow và visual regression. Chromium headless chạy quá 12 giây và bị timeout, không tạo DOM có thể đánh giá. Không tuyên bố PASS các mục này.
- NOT TESTED: npm install/npm run build (Vite tùy chọn), lint/typecheck (không có script cấu hình), triển khai GitHub/Vercel thật. Build static là build thực tế đang cấu hình.
- NOT TESTED: đối chiếu trực tiếp file tồn kho gốc do chưa có file. Chỉ xác nhận đối chiếu với Master V3 và database source trước đó. Taxonomy khớp cấu trúc const G đã đọc ở giai đoạn phân loại; không có raw HTML trong container hiện tại để chạy kiểm tra lại.
- NOT TESTED: toàn bộ kết hợp thuộc tính, từng mã màu và size, mọi thao tác ở mọi viewport. Smoke test kiểm tra tập trường hợp đại diện.

## Lưu ý
Source code chuẩn bị triển khai nhưng chưa xác nhận đủ tiêu chí production-ready trên browser. Không tự động push/deploy. Không thay đổi phân loại Master đã duyệt. Cần thử staging trước khi cập nhật production.
