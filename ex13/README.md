# Bài 13 – Đồng hồ số điện tử thời gian thực

## 1. Giới thiệu
Bài tập xây dựng đồng hồ điện tử hiển thị giờ, phút và giây theo thời gian thực.
Đồng hồ sử dụng ảnh GIF cho từng chữ số và dấu hai chấm.
Lời chào thay đổi theo giờ hiện hành của máy tính.
Trang web tự động cập nhật mỗi giây bằng JavaScript `setInterval()`.

## 2. Cấu trúc thư mục
```text
ex13/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif ... 09.gif
│   └── haicham.gif
└── demo/
    └── screenshot.png
```

## 3. Công nghệ sử dụng
- HTML5: xây dựng cấu trúc và nội dung trang.
- CSS3: định dạng đồng hồ, khung lời chào và bố cục responsive.
- JavaScript: lấy thời gian hệ thống, tách chữ số và cập nhật giao diện.
- GIF: hiển thị các chữ số LED và dấu hai chấm nhấp nháy.

## 4. Cách chạy
1. Giải nén thư mục bài tập.
2. Mở thư mục `ex13`.
3. Mở tệp `index.html` bằng trình duyệt (Chrome, Edge hoặc Firefox).
4. Đồng hồ tự chạy ngay khi trang được mở; không cần bấm nút.

## 5. Thông số giao diện
- Khung đồng hồ: nền `#000000`, bo góc `8px`, padding `10px 14px` theo yêu cầu đề.
- Ảnh chữ số: chiều cao `52px`.
- Khung lời chào: nền `#FFFFFF`, chữ `#c62828`.
- Lời chào: cỡ chữ `22px`, in nghiêng, padding `10px 24px`.
- Chu kỳ cập nhật: `1000ms`.

## 6. Cách hoạt động
- `new Date()` lấy thời gian hiện tại của máy tính.
- `getHours()`, `getMinutes()` và `getSeconds()` lấy giờ, phút và giây.
- `Math.floor(n / 10)` lấy chữ số hàng chục; `n % 10` lấy chữ số hàng đơn vị.
- Hàm `capNhatCapChuSo()` áp dụng phép tách trên cho giờ, phút và giây.
- Hàm `capNhatChuSo()` đổi từng chữ số thành đường dẫn ảnh GIF tương ứng.
- `setInterval(capNhatDongHo, 1000)` gọi hàm cập nhật sau mỗi 1.000 mili giây.
- Lời chào được chọn theo giờ: 05:00–11:59 là buổi sáng, 12:00–17:59 là buổi chiều, các giờ còn lại là buổi tối.

## 7. Ảnh demo
Ảnh chụp giao diện sau khi chạy được lưu tại `demo/screenshot.png`.

![Ảnh demo đồng hồ điện tử](demo/screenshot.png)

## 8. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: CSE122
- Bài tập: Bài 13
