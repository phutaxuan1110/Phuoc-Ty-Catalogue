# Đối soát dữ liệu Phước Tỷ · 20/12/2026

## Kết quả

Sheet **Tổng hợp** là nguồn duy nhất. Đối soát theo STT cột A từ 1 đến 2.822. Tên lấy nguyên văn từ E, phân loại lấy từ B. Chuyển giá trị số nguyên thành chuỗi không kèm phần thập phân. Không lọc tồn kho. Không xuất cột C, D hay nội dung kho.

| Chỉ tiêu | Số lượng |
|---|---:|
| Dòng hợp lệ | 2.822 |
| Tên khác nhau | 2.821 |
| Dòng ngừng kinh doanh | 389 |
| Dòng nội bộ | 11 |
| Sản phẩm công khai, cũng là tổng A–Z | 2.422 |
| Cần xác nhận | 0 |
| ID công khai giữ nguyên | 2.422 |
| ID cũ bị loại | 399 |
| ID mới hoặc trùng | 0 |

Hai cách ghi Ngưng và Ngừng tương ứng 30 và 359 dòng. Trong 400 dòng loại có một tên trùng với hàng đang kinh doanh. **B 1100 1/64** chỉ giữ một bản Kim tuyến 02.01, không trừ trùng lần nữa. Tất cả dòng đều có phân loại hoặc trạng thái xác định.

Trong số công khai, 1.419 giữ nhóm con, 266 chuyển nhóm và 737 chuyển từ chờ xác nhận sang chính thức. 14 bản ghi chờ xác nhận cũ còn lại thuộc phạm vi loại. Giữ metadata ngoài bốn trường phân loại và trạng thái. Không suy luận công dụng từ tên.

## Danh mục sau cập nhật

Giữ 8 nhóm chính, 27 nhóm con cũ và thêm **02.07** cùng **04.05**. Nhóm 08.01 tách biệt với 02.07. Có 17 nhóm con có dữ liệu và 12 nhóm trống. Dòng đậm là tổng của các dòng con.

| ID | Tiếng Việt | English | Sản phẩm |
|---|---|---|---:|
| **01** | **Sản phẩm in** | **Printing Products** | **856** |
| 01.01 | Mực gốc nước | Water-based | 258 |
| 01.02 | Mực Plastisol | Plastisol | 0 |
| 01.03 | Mực gốc dầu | Solvent-based | 570 |
| 01.04 | Mực UV | UV Inks | 28 |
| 01.05 | Tinh màu | Pigment Pastes | 0 |
| 01.06 | Mực hiệu ứng đặc biệt | Specialty Effect Inks | 0 |
| **02** | **Sản phẩm phủ & tạo hiệu ứng** | **Coating** | **1021** |
| 02.01 | Kim tuyến | Glitter | 601 |
| 02.02 | Camai | Pearlescent Pigments | 263 |
| 02.03 | Bột nhung | Flock Powder | 24 |
| 02.04 | Nhũ kim loại | Metallic Pigments | 54 |
| 02.05 | Bột đổi màu | Thermochromic & Photochromic | 10 |
| 02.06 | Giấy ép nhũ | Hot Stamping Foil | 0 |
| 02.07 | Bột huỳnh quang | Fluorescent Pigments | 69 |
| **03** | **Keo & hóa chất phụ trợ** | **Adhesives & Auxiliary Chemicals** | **252** |
| 03.01 | Keo chụp bản & keo dán bàn | Emulsions & Pallet Adhesives | 50 |
| 03.02 | Chất tăng bám & đóng rắn | Adhesion Promoters & Hardeners | 1 |
| 03.03 | Phụ gia | Additives | 201 |
| 03.04 | Hóa chất tẩy rửa | Screen Cleaning | 0 |
| **04** | **Vật tư & dụng cụ ngành in** | **Printing Supplies & Tools** | **248** |
| 04.01 | Khung & lưới | Frames & Mesh | 161 |
| 04.02 | Dao gạt & băng keo | Squeegees & Tapes | 0 |
| 04.03 | Phôi | Blanks | 72 |
| 04.04 | Film, đèn chụp & máy sấy | Film, Exposure & Curing | 0 |
| 04.05 | Khác | Other Supplies | 15 |
| **05** | **Chuyển nhiệt** | **Heat Transfer** | **1** |
| 05.01 | Film & mực chuyển nhiệt | Film & DTF Inks | 1 |
| 05.02 | Bột keo nóng chảy | Hot-melt Powder | 0 |
| **06** | **Dung môi** | **Solvents** | **44** |
| 06.01 | Dung môi | Solvents | 44 |
| **07** | **Masterbatch & phụ gia nhựa** | **Plastic Masterbatch** | **0** |
| 07.01 | Masterbatch màu | Color Masterbatch | 0 |
| 07.02 | Masterbatch hiệu ứng | Effect Masterbatch | 0 |
| 07.03 | Phụ gia nhựa | Functional Masterbatch | 0 |
| **08** | **Bột màu văn phòng phẩm** | **Fluorescent Pigments for Stationery** | **0** |
| 08.01 | Bột huỳnh quang | Fluorescent Pigment | 0 |

## Kiểm thử

| Phạm vi | Kết quả |
|---|---|
| Đối soát độc lập | Đạt. So khớp toàn bộ cặp tên và phân loại với Excel, từng ID và metadata với nguồn cũ. Không có ID loại trong JS, HTML, JSON của cả hai bản build. Không đóng gói bảng tính. |
| Node.js 22.24.0 | npm install, npm run build, node scripts/smoke.mjs và npm run build:static đều thành công. Vite cảnh báo gói JS 847,84 kB vượt 500 kB do nhúng dữ liệu. |
| Mô phỏng DOM | Đạt 10 chương, 29 nhóm con, các trang chi tiết của 2.422 sản phẩm ở VI và EN, breadcrumb, phân trang, ba chế độ xem, lọc nhóm và màu, hiệu ứng, liên kết cũ, trạng thái trống, yêu thích và giới hạn so sánh 4. |
| Chromium cục bộ | Đạt trên bản static ở chiều rộng 1.440 và 390 px, Vite ở 820 px. Kiểm tra A–Z, tìm mã số, nhóm mới, nhóm trống, review, ID đã loại, liên kết chi tiết, 8 ô ảnh Kim tuyến, mở ảnh và Escape, lọc cỡ 64, chuyển EN. Nạp lại với 399 ID đã loại và một ID hợp lệ trong cả hai danh sách, chỉ còn ID hợp lệ. Không ghi nhận lỗi JavaScript hoặc HTTP trong luồng thử. |

Chưa triển khai lên GitHub hay Vercel và chưa kiểm thử trên thiết bị vật lý hoặc Safari. Các mẫu màu và hình ảnh hiện hữu chỉ hỗ trợ tra cứu. Không bổ sung xác nhận kỹ thuật mới. Số lượng trong kiểm thử là mốc kiểm toán của lần nhập này, cần đối soát lại khi đổi Excel. Giao diện tính số lượng trực tiếp từ dữ liệu.

## Tệp thay đổi

- `scripts/build-static.mjs`
- `scripts/smoke.mjs`
- `src/catalogue/runtime.js`
- `src/data/products.json`
- `src/data/taxonomy.json`
- `src/locales/en.js`
- `src/locales/vi.js`
- `src/services/storage.js`
- `UPDATE_INSTRUCTIONS.md` cập nhật hướng dẫn.
- `DATA_MIGRATION_REPORT.md` thêm mới.
