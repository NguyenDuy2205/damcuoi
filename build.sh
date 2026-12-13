#!/usr/bin/env bash
# Tạo thư mục _site để deploy:
#   /           thiệp nhà gái  (troi-bien/index.html + data.js)
#   /nha-trai/  thiệp nhà trai (cùng index.html, thêm data-nha-trai.js)
# Chạy: bash build.sh   (GitHub Actions cũng chạy file này)
set -euo pipefail
cd "$(dirname "$0")"

BASE="https://nguyenduy2205.github.io/damcuoi"

rm -rf _site
cp -r troi-bien _site
mkdir -p _site/nha-trai

# Trang nhà trai: <base> để dùng chung ảnh, css, js ở thư mục cha;
# nạp thêm data-nha-trai.js; đổi link và lời mời khi chia sẻ qua Zalo/Facebook.
sed \
  -e 's#<head>#<head>\n<base href="../">#' \
  -e 's#<script src="data.js"></script>#<script src="data.js"></script>\n<script src="data-nha-trai.js"></script>#' \
  -e "s#content=\"$BASE/\"#content=\"$BASE/nha-trai/\"#" \
  -e 's#11:00 Chủ Nhật 27.12.2026 tại Nhà hàng Tiệc cưới Đường Tàu 1#16:00 Thứ Bảy 26.12.2026 tại Nhà hàng Đường Tàu 3#g' \
  -e 's#Thiệp cưới 27.12.2026#Thiệp cưới 26.12.2026#' \
  -e 's#Trân trọng kính mời bạn đến dự tiệc cưới của \(chúng mình\|Duy &amp; Tuyền\), #Trân trọng kính mời quý khách đến tham dự lễ thành hôn của con chúng tôi, #g' \
  troi-bien/index.html > _site/nha-trai/index.html

# Dừng nếu có chỗ không thay được (vd. sửa chữ og trong index.html mà quên sửa ở đây)
out=_site/nha-trai/index.html
for must in '<base href="../">' 'data-nha-trai.js' "$BASE/nha-trai/" 'Nhà hàng Đường Tàu 3' 'Thiệp cưới 26.12.2026' 'lễ thành hôn của con chúng tôi, 16:00'; do
  grep -qF "$must" "$out" || { echo "build.sh: thiếu '$must' trong $out" >&2; exit 1; }
done
if grep -qF '27.12.2026' "$out"; then echo "build.sh: $out vẫn còn ngày 27.12.2026" >&2; exit 1; fi

echo "Đã tạo _site/ (nhà gái: /, nhà trai: /nha-trai/)"
