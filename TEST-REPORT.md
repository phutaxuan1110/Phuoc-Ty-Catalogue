# Kiểm thử V2

- Đối chiếu 2.822 dòng nguồn, 2.821 tên duy nhất; một tên số 7117 chuyển thành chuỗi. 2.441 chính thức theo phân loại V2, 380 cần xác nhận. 279 nhóm nhiều biến thể.
- Kiểm tra các URL ảnh trong bộ dữ liệu: không có file thiếu.
- Node syntax và static build: đạt.
- Smoke test DOM mô phỏng: 18 route, số lượng A–Z và review, chuyển grid và tìm kiếm không kết quả: đạt.
- Chromium thực tế: môi trường chặn điều hướng (ERR_BLOCKED_BY_ADMINISTRATOR), chưa xác minh giao diện, responsive hoặc tương tác ảnh trong trình duyệt.
- Vite: npm install offline không có dependency trong cache, chưa chạy build Vite. Dùng static build không cần cài dependency cho Vercel.
- Chưa deploy GitHub/Vercel, chưa tạo ảnh mới cho nhóm vật tư/phôi; giữ nguyên ảnh hiện có.
