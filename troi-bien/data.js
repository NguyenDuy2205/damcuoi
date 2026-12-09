// ============================================================
//  DỮ LIỆU THIỆP CƯỚI: chỉ cần sửa file này
//  (Dùng data.js thay vì data.json để mở thẳng index.html trong
//   trình duyệt hoặc Live Server mà không bị chặn CORS.)
//  Tên khách lấy từ link: index.html?ten=Anh%20Minh
// ============================================================
window.WEDDING = {
  groom: { short: "Duy", tag: "Nam Duy", full: "Nguyễn Hoài Nam Duy", father: "Nguyễn Hoài Nam", mother: "Nguyễn Thị Ái Tuyết", address: "Thôn Khương Quang (Khối 5 cũ), Xã Núi Thành, Thành phố Đà Nẵng" },
  // Để trống father/mother thì dòng đó tự ẩn, chữ "Ông Bà" tự đổi thành "Ông" hoặc "Bà"
  bride: { short: "Tuyền", tag: "Nguyễn Tuyền", full: "Nguyễn Thị Tuyền", father: "", mother: "Hồ Thị Nữ", address: "Thôn Khương Quang (Khối 5 cũ), Xã Núi Thành, Thành phố Đà Nẵng" },
  // datetime chỉ có ngày ("YYYY-MM-DD") thì thiệp không hiện giờ làm lễ
  ceremony: { datetime: "2026-12-24", lunar: "Nhằm ngày 16 tháng 11 năm Bính Ngọ", venue: "Tại tư gia nam" },
  party: {
    // Ngày giờ tiệc: dùng cho bìa, đếm ngược, lịch tháng và nút thêm vào lịch
    datetime: "2026-12-27T11:00", lunar: "Nhằm ngày 19 tháng 11 năm Bính Ngọ",
    welcome: "11:00", start: "11:30", // welcome để trống thì ẩn mục "Đón khách"
    venue: "Nhà hàng Tiệc cưới Đường Tàu 1", city: "Xã Núi Thành, Thành phố Đà Nẵng",
    mapEmbed: "https://www.google.com/maps?q=15.4339944,108.6467372&z=17&output=embed",
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=15.4339944,108.6467372"
  },
  schedule: [
    { time: "11:00", title: "Đón khách" },
    { time: "11:30", title: "Phần lễ & khai tiệc" },
    { time: "14:00", title: "Kết thúc tiệc" }
  ],
  photos: { groom: "img/anh-2.jpg", bride: "img/anh-1.jpg", cover: "img/bia-ngang.jpg", coverMobile: "img/bia-doc.jpg", hero: "img/anh-7.jpg", band: "img/anh-4.jpg" },
  album: ["img/anh-1.jpg", "img/anh-7.jpg", "img/anh-2.jpg", "img/anh-8.jpg", "img/anh-4.jpg", "img/anh-3.jpg"],
  music: "music/a-thousand-years-piano.mp3",
  gift: [
    { label: "Chú Rể", bank: "Tên ngân hàng", account: "3330109211002", holder: "NGUYEN HOAI NAM DUY", qr: "img/qr-chu-re.jpg" },
    { label: "Cô Dâu", bank: "Techcombank", account: "2524220503", holder: "NGUYEN THI TUYEN", qr: "img/qr-co-dau.jpg" }
  ],
  // Bản thật: dán URL Google Apps Script để lưu xác nhận và lời chúc vào Google Sheet
  sheetUrl: ""
};
