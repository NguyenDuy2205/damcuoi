# Thiệp cưới online – "Trời Biển"

Tông màu lấy từ bộ ảnh cưới: trời xanh lavender, sóng xanh ngọc, cát kem, voan trắng. Nét chỉ mảnh màu cát champagne.

Mở thư mục này trong VS Code, cài extension **Live Server**, bấm chuột phải `index.html` › *Open with Live Server*. Cũng có thể mở thẳng `index.html` bằng trình duyệt.

## Sửa nội dung
Mọi thông tin nằm trong `data.js`: tên, cha mẹ, ngày giờ, địa điểm, bản đồ, lịch trình, ảnh, album, nhạc, tài khoản mừng cưới.

- Ảnh: bỏ ảnh vào `img/` và đổi đường dẫn trong `data.js`:
  - `photos.cover`: ảnh bìa ngang (máy tính), `photos.coverMobile`: ảnh bìa dọc (điện thoại). Nên chọn ảnh có nhiều bầu trời phía trên để đặt chữ.
  - `photos.bride` / `photos.groom`: 2 ảnh dọc, dùng ở phần mở đầu và Save the date.
  - `photos.band`: ảnh ngang cho dải ảnh biển giữa thiệp.
  - `album`: danh sách ảnh album.
  - Nên nén ảnh còn khoảng 1600px cạnh dài để thiệp tải nhanh.
- Nhạc: chép file nhạc vào `music/` rồi sửa `music` trong `data.js`. Nhạc phát sau khi khách bấm "Mở thiệp".
- Mã QR: tạo ảnh VietQR từ app ngân hàng, lưu vào `img/` và sửa `gift[].qr`.
- Bản đồ: Google Maps › Chia sẻ › Nhúng bản đồ › copy link trong `src="..."` dán vào `party.mapEmbed`.
- Màu sắc: sửa các biến ở đầu `style.css` (`--sky`, `--blue`, `--gold`...).

## Link riêng cho từng khách
`https://ten-mien-cua-ban/?ten=Anh%20Minh` → bìa hiện "Trân trọng kính mời Anh Minh", ô tên trong form tự điền sẵn.

## Lưu xác nhận và lời chúc
Hiện lời chúc chỉ lưu trên máy người gửi. Để nhận danh sách, tạo Google Apps Script ghi vào Google Sheet và dán URL vào `sheetUrl` trong `data.js`.
