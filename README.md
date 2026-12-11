# fanbinder-legal

Trang web của 推冊 trên GitHub Pages: homepage, Privacy Policy, Support và Terms of Use. Đây là các link điền vào App Store Connect.

- Homepage / Marketing URL: https://datnntqn.github.io/fanbinder-legal/
- Privacy Policy URL: https://datnntqn.github.io/fanbinder-legal/privacy.html
- Support URL: https://datnntqn.github.io/fanbinder-legal/support.html
- Terms: https://datnntqn.github.io/fanbinder-legal/terms.html

## Cấu trúc
- `index.html`, `privacy.html`, `support.html`, `terms.html`: HTML tĩnh, không cần build. Mỗi trang có đủ 繁體中文 và English; trình duyệt tiếng Trung thấy 中文, còn lại thấy English, nút EN/中文 để đổi (nhớ trong localStorage).
- `assets/site.css`: style chung, token lấy từ `Design/Theme.swift` và DESIGN.md của app (應援手幅 · Slogan & Ticket).
- `assets/site.js`: link App Store cho mọi nút tải (`APP_STORE_URL`, hiện là https://apps.apple.com/app/id6843595726); để trống thì nút hiện "Coming soon / 即將上架", và chọn ngôn ngữ.
- `assets/icon-512.png`, `apple-touch-icon.png`, `favicon.png`: thu nhỏ từ `ios/FanBinder/Assets.xcassets/AppIcon.appiconset/AppIcon.png`.
- Không dùng ảnh idol/nhóm thật; card trên trang là hình vẽ CSS, ghi "示範 / SAMPLE".

## Việc thường làm
- Xem thử trên máy: `python3 -m http.server 8000` rồi mở http://localhost:8000. Muốn xem trên iPhone (cùng Wi‑Fi) thì thêm `--bind 0.0.0.0` và mở địa chỉ IP của Mac.
- Khi app lên App Store: điền `APP_STORE_URL` trong `assets/site.js` và thêm `<meta name="apple-itunes-app" content="app-id=…">` vào `index.html`.
- Đổi giá, giới hạn bản miễn phí hay cách lưu dữ liệu trong app thì sửa cả `index.html`, `terms.html`, `privacy.html` (và `docs/privacy-policy.md` trong repo fanbinder).

## Bật GitHub Pages
Settings › Pages › Deploy from a branch › `main` / `(root)`.
