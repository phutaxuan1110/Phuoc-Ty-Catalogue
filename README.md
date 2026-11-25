# Phước Tỷ — Digital Product Catalogue
Catalogue tương tác dành cho khách hàng và nhân viên kinh doanh. Nguồn gốc: Phuoc_Ty_Digital_Catalogue_v11.html (phiên bản V11 có sẵn trong cuộc hội thoại). Không cần backend, API key hoặc biến môi trường.

## Công nghệ và cấu trúc
Node.js 22 LTS, Vite 6.4.1, HTML5, CSS, JavaScript ES modules, JSON, localStorage. `src/main.js` khởi động ứng dụng; `src/catalogue/runtime.js` giữ các renderer và chuỗi override theo thứ tự gốc để hạn chế sai lệch; `src/services` quản lý dữ liệu và storage; `src/utils` chứa helper; `src/styles` chứa 10 lớp CSS theo cascade gốc; `src/data` chứa 246 sản phẩm và mapping ảnh; `public/assets/images` chứa ảnh gốc đã giải mã. Không đưa HTML gốc vào repository.

## Cài đặt và chạy
Do môi trường tạo gói không truy cập được npm registry, chưa có package-lock.json. Trên máy có Internet, chạy:
```bash
npm install
npm run dev
npm run build
npm run preview
```
Commit package-lock.json được npm tạo thật; sau đó có thể dùng `npm ci`. Không có lockfile giả. Kiểm thử render không cần browser: `node scripts/smoke.mjs`.

## Phương án static không cần npm dependencies
```bash
npm run build:static
python3 -m http.server 8080 --directory dist
```
Mở http://localhost:8080. Script copy tài nguyên và dùng loader JSON qua fetch. Đây là phương án dự phòng, không phải kết quả Vite build. Không mở index.html trực tiếp bằng file://.

## GitHub
Tạo repository private `phuoc-ty-digital-catalogue` trước khi xác nhận quyền công bố ảnh và dữ liệu. Giải nén ZIP, mở thư mục dự án. Có thể upload toàn bộ nội dung (kể cả .gitignore) qua Add file > Upload files, hoặc dùng CLI:
```bash
git init
git add .
git commit -m "Initial Phuoc Ty Digital Catalogue"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
Thay YOUR_GITHUB_REPOSITORY_URL bằng URL repository thật. Không upload node_modules, dist hoặc metadata nội bộ.

## Vercel
Đăng nhập Vercel > Add New Project > Import repository GitHub. Framework Vite; Root Directory là thư mục chứa package.json; Install Command `npm install` (đổi thành `npm ci` sau khi commit lockfile); Build Command `npm run build`; Output Directory `dist`; không cần biến môi trường. Deploy và mở URL được cấp. Hash routes không cần rewrite. Nếu dùng phương án static, chọn Other, bỏ install command hoặc đặt `echo skip`, build `npm run build:static`, output `dist`. Sau khi có domain thật, cập nhật og:image thành URL tuyệt đối.

## Bảo trì
Sửa `src/data/products.json` để cập nhật/thêm sản phẩm, giữ ID duy nhất và các trường hiện có. Thay ảnh trong public/assets/images và cập nhật mapping JSON, manifest hash/kích thước nếu đổi file. Màu kim tuyến nằm trong glitterSwatchAssets.json và assets/images/glitter/colors. Kiến thức và câu hỏi nằm trong runtime.js; CSS chỉnh trong lớp tương ứng, chú ý thứ tự cascade ở index.html. Commit/push lên GitHub để Vercel tự redeploy. Local storage theo origin nên dữ liệu từ file HTML cũ không tự chuyển sang domain mới. Báo giá tạo nội dung để sao chép, không gửi tự động.

## Quyền sử dụng và giới hạn
Đã bỏ trường source/status nội bộ khỏi dataset công khai; bản metadata riêng không nằm trong ZIP. Ảnh chưa được xác minh độc lập quyền công bố thương mại; metadata nguồn và trạng thái ảnh được giữ trong JSON. Kiểm tra quyền sử dụng trước khi public. Chưa xác minh toàn bộ tương tác hoặc visual regression trên browser do Chromium bị chặn điều hướng trong môi trường này. Vite build chưa chạy thành công vì registry không truy cập được. Xem TEST-REPORT.md.
