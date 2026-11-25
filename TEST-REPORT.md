# Báo cáo migration V11
- 246/246 records, 246 ID duy nhất; so sánh JSON chính xác sau khi loại hai trường source/status.
- 45 ảnh nhúng, 45 file duy nhất, 0 trùng byte; 13,931,880 byte ảnh. SHA-256 khớp với dữ liệu gốc, tất cả giải mã được bằng Pillow.
- 10 lớp CSS giữ thứ tự gốc; runtime giữ các override, không tuyên bố đã loại hết mã cũ.
- Node syntax check: pass. Static build: pass. Smoke render bằng DOM mock: pass 17 route (home, finder, wizard, effects, effect/Kim tuyến, colors, Poly, Plastisol, glitter, Camai, phụ trợ, knowledge, products, p/p161, favorites, compare, quote/p161). Không thay thế kiểm thử tương tác trình duyệt.
- npm install: fail EAI_AGAIN registry.npmjs.org. npm ci: fail thiếu lockfile. npm run build/preview: fail vite chưa cài. Không có lockfile giả.
- Chromium: ERR_BLOCKED_BY_ADMINISTRATOR khi điều hướng localhost và URL test. Chưa kiểm thử responsive, visual regression, ảnh tải trong browser, tương tác đầy đủ. Chưa deploy GitHub/Vercel.
