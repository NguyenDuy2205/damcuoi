// ============================================================
//  THIỆP NHÀ TRAI  (link: .../damcuoi/nha-trai/)
//  Dùng chung mọi thứ trong data.js (tên, ảnh, nhạc, mừng cưới...),
//  chỉ ghi đè những phần khác dưới đây.
//  Ảnh xem trước khi gửi link (og:...) của trang này sửa trong build.sh.
// ============================================================
Object.assign(window.WEDDING.party, {
  datetime: "2026-12-26T16:00", lunar: "Nhằm ngày 18 tháng 11 năm Bính Ngọ",
  welcome: "15:30", start: "16:30",
  venue: "Nhà hàng Đường Tàu 3", city: "Xã Núi Thành, Thành phố Đà Nẵng",
  mapEmbed: "https://www.google.com/maps?q=15.4387422,108.6509165&z=17&output=embed",
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=15.4387422,108.6509165"
});

// Thiệp nhà trai không có mục Hộp quà mừng
window.WEDDING.gift = [];

window.WEDDING.schedule = [
  { time: "15:30", title: "Đón khách" },
  { time: "16:30", title: "Phần lễ & khai tiệc" },
  { time: "20:00", title: "Kết thúc tiệc" }
];
