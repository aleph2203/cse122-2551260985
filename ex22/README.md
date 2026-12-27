# Bài 22 - Chuyển đổi giao diện Sáng / Tối

## 1. Giới thiệu
Bài tập minh họa kỹ thuật Dark / Light Theme bằng CSS Variables và JavaScript.
Giao diện có một nút gạt để chuyển đổi giữa hai chế độ màu.
Ba thẻ nội dung giải thích biến CSS, thao tác JavaScript và hiệu ứng chuyển màu.

## 2. Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
└── ex22/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
```
Thư mục `images/` được giữ theo quy chuẩn nộp bài; bài này không sử dụng ảnh ngoài.

## 3. Cách chạy
1. Tải hoặc sao chép thư mục bài làm về máy.
2. Mở thư mục `ex22`.
3. Mở tệp `index.html` bằng trình duyệt web hiện đại.
4. Nhấn nút gạt ở góc trên bên phải để đổi giữa chế độ Tối và Sáng.
5. Quan sát màu nền, màu chữ, màu thẻ và dòng trạng thái thay đổi.

## 4. Kỹ thuật sử dụng
- Khai báo năm biến màu `--nen`, `--chu`, `--the`, `--vien`, `--nhan` trong `:root`.
- Ghi đè các biến màu trong selector `body.toi`.
- JavaScript dùng `classList.toggle('toi')` để chuyển chế độ.
- Nút gạt có kích thước 64px × 32px, bo tròn 999px.
- Chấm tròn được dịch chuyển bằng `transform: translateX(32px)`.
- Các thuộc tính màu có hiệu ứng `transition` 0.3s.
- Có trạng thái hỗ trợ trình đọc màn hình qua `aria-checked` và `aria-live`.
- Có điều chỉnh bố cục cho màn hình nhỏ.

## 5. Ảnh demo
Ảnh demo giao diện ở chế độ Tối nằm tại `ex22/images/demo.png`.

## 6. Tác giả
- Họ và tên: [Điền họ và tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp học phần]

## 7. Kiểm tra trước khi nộp
- [ ] Giữ nguyên tên thư mục `ex22` và tên các tệp theo yêu cầu.
- [ ] Thử bật/tắt nút gạt nhiều lần.
- [ ] Kiểm tra giao diện ở cả chế độ Sáng và Tối.
- [ ] Kiểm tra giao diện trên màn hình điện thoại.
- [ ] Điền thông tin tác giả trong README.
