# Phước Tỷ — Language update patch

## Thay đổi
- Loại bỏ component thông báo ảnh AI toàn cục khỏi HTML và CSS; giữ cảnh báo chính xác riêng của swatch/ảnh minh họa và dữ liệu kỹ thuật.
- VI mặc định; VI/EN trên toolbar, bản dịch tập trung trong hai module locale, nhãn taxonomy lấy từ dữ liệu V3. Tên sản phẩm gốc không dịch. Lựa chọn lưu trong `phuoc-ty-language`, tách biệt khỏi `pt-state-v2`.
- Cùng route, bộ lọc, page, view, Favorite và Compare khi chuyển ngôn ngữ. Hỗ trợ tìm kiếm tên danh mục Anh/Việt. Không gọi API dịch.

## Áp dụng
Baseline: V3 Full Source + Fix 404 Production + Sidebar UI Update. Giữ `scripts/build-static.mjs` của Fix 404 và `src/data/taxonomy.json` đã có. Giải nén đè đúng đường dẫn:
- **Thêm:** `src/locales/vi.js`, `src/locales/en.js`, `src/utils/i18n.js`.
- **Ghi đè:** `index.html`, `src/main.js`, `src/catalogue/runtime.js`, `src/styles/caption-cleanup.css`, `src/styles/editorial.css`, `scripts/smoke.mjs`.
- Không xóa file nào, không thêm dependency. Tài liệu này có thể đặt ngoài repo.
- Kiểm tra `node scripts/smoke.mjs` rồi `npm run build:static` (Node 22). Vercel: Build Command `npm run build:static`, Output Directory `dist`. Kiểm tra Preview trước production, không tự động deploy. Rollback về commit trước nếu cần.

## Kiểm thử
PASS: DOM mô phỏng 10 chương, 27 danh mục con và 2.821 detail cả hai ngôn ngữ; số lượng, filters, search, pagination, trạng thái page 3, view, Favorites/Compare, chuyển route, nhãn taxonomy EN, empty states, locale key parity. PASS: preference khởi tạo từ storage trong Node, lưu lại VI. PASS: static production build và module data production không cần fetch. PASS: so sánh byte-for-byte products.json và taxonomy.json với baseline. PASS: không tìm thấy chuỗi disclaimer hoặc class container cũ trong source. 
NOT TESTED: độ bao phủ toàn bộ bản dịch bằng kiểm tra trực quan, keyboard/screen reader, refresh thực tế, gallery click/zoom trực tiếp, scroll chính xác, responsive desktop/tablet/mobile. Thử Playwright Chromium bị chặn ngay navigation với ERR_BLOCKED_BY_ADMINISTRATOR. Không xác nhận deployment Vercel thực tế. Không chạy Vite build riêng. Những tên sản phẩm và mã kỹ thuật gốc có thể chứa tiếng Việt trong EN theo yêu cầu.
