// ============================================================
//  DỮ LIỆU THIỆP CƯỚI: chỉ cần sửa file này
//  (Dùng data.js thay vì data.json để mở thẳng index.html trong
//   trình duyệt hoặc Live Server mà không bị chặn CORS.)
//  Tên khách lấy từ link: index.html?ten=Anh%20Minh
// ============================================================
window.WEDDING = {
  groom: { short: "Duy", full: "Nguyễn Hoài Nam Duy", father: "Nguyễn Hoài Nam", mother: "Nguyễn Thị Ái Tuyết", address: "Thôn Khương Quang (Khối 5 cũ), Xã Núi Thành, Thành phố Đà Nẵng" },
  // Để trống father/mother thì dòng đó tự ẩn, chữ "Ông Bà" tự đổi thành "Ông" hoặc "Bà"
  bride: { short: "Tuyền", full: "Nguyễn Thị Tuyền", father: "", mother: "Hồ Thị Nữ", address: "Thôn Khương Quang (Khối 5 cũ), Xã Núi Thành, Thành phố Đà Nẵng" },
  // datetime chỉ có ngày ("YYYY-MM-DD") thì thiệp không hiện giờ làm lễ
  ceremony: { datetime: "2026-12-24", lunar: "Nhằm ngày 16 tháng 11 năm Bính Ngọ", venue: "Tư gia nhà trai" },
  party: {
    // Ngày giờ tiệc: dùng cho bìa, đếm ngược, lịch tháng và nút thêm vào lịch
    datetime: "2026-12-27T11:00", lunar: "Nhằm ngày 19 tháng 11 năm Bính Ngọ",
    welcome: "", start: "11:00", // welcome để trống thì ẩn mục "Đón khách"
    venue: "Nhà hàng Tiệc cưới Đường Tàu 1", city: "Xã Núi Thành, Thành phố Đà Nẵng",
    mapEmbed: "https://www.google.com/maps?q=15.4339944,108.6467372&z=17&output=embed",
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=15.4339944,108.6467372"
  },
  dressCode: ["#F4F1EC", "#A9BCDD", "#7A93BF", "#2E4766"],
  schedule: [
    { time: "09:00", title: "Lễ gia tiên tại nhà gái" },
    { time: "10:30", title: "Đón dâu" },
    { time: "11:30", title: "Lễ gia tiên tại nhà trai" },
    { time: "17:00", title: "Đón khách" },
    { time: "18:00", title: "Nghi thức thành hôn" },
    { time: "18:20", title: "Rót rượu giao bôi, cắt bánh" },
    { time: "18:30", title: "Khai tiệc" },
    { time: "19:30", title: "Cô dâu chú rể chúc mừng từng bàn" },
    { time: "21:00", title: "Kết thúc tiệc" }
  ],
  photos: { groom: "img/anh-2.jpg", bride: "img/anh-1.jpg", cover: "img/bia-ngang.jpg", coverMobile: "img/bia-doc.jpg", hero: "img/anh-3.jpg", band: "img/anh-4.jpg" },
  album: ["img/anh-1.jpg", "img/anh-3.jpg", "img/anh-2.jpg", "img/anh-5.jpg", "img/anh-4.jpg", "img/anh-6.jpg"],
  music: "audio/bg.mp3",
  gift: [
    { label: "Chú Rể", bank: "Tên ngân hàng", account: "0123456789", holder: "HO TEN CHU RE", qr: "img/qr-chu-re.svg" },
    { label: "Cô Dâu", bank: "Tên ngân hàng", account: "9876543210", holder: "HO TEN CO DAU", qr: "img/qr-co-dau.svg" }
  ],
  // Bản thật: dán URL Google Apps Script để lưu xác nhận và lời chúc vào Google Sheet
  sheetUrl: ""
};
