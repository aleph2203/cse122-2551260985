# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript

## Giới thiệu
Đây là bài thực hành Form Validation thuộc học phần CSE122.
Trang web mô phỏng biểu mẫu đăng ký tài khoản theo giao diện mẫu trong đề bài.
Dữ liệu được kiểm tra ở phía trình duyệt bằng JavaScript.

## Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── .gitignore
├── README.md
└── ex17/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        └── demo.png
```

## Chức năng
- Họ và tên không được để trống và phải có ít nhất 2 ký tự.
- Email phải đúng định dạng địa chỉ thư điện tử.
- Mật khẩu phải có ít nhất 6 ký tự.
- Xác nhận mật khẩu phải được nhập và trùng khớp mật khẩu.
- Kiểm tra dữ liệu khi người dùng nhập hoặc chỉnh sửa.
- Kiểm tra lại toàn bộ dữ liệu khi nhấn nút Đăng ký.
- Hiển thị trạng thái hợp lệ màu xanh và lỗi màu đỏ ngay dưới từng ô nhập.

## Cách chạy
1. Tải hoặc giải nén repository về máy tính.
2. Mở thư mục `ex17`.
3. Mở tệp `index.html` bằng trình duyệt web (Chrome, Edge hoặc Firefox).
4. Chỉnh sửa các trường dữ liệu để xem thông báo kiểm tra.
5. Nhấn nút **Đăng ký** để kiểm tra toàn bộ biểu mẫu.

Không cần cài đặt thư viện hoặc chạy máy chủ riêng.

## Ảnh demo
Ảnh chụp giao diện thực tế nằm tại `ex17/images/demo.png`.

![Ảnh demo Bài 17](ex17/images/demo.png)

## Công nghệ sử dụng
- HTML5: xây dựng cấu trúc biểu mẫu.
- CSS3: định dạng giao diện và trạng thái hợp lệ/lỗi.
- JavaScript: kiểm tra dữ liệu phía trình duyệt.

## Tác giả
- Họ và tên: [Điền họ và tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## Ghi chú nộp bài
Thay `ma-sinh-vien` trong tên thư mục bằng mã sinh viên thật trước khi nộp.
Kiểm tra lại thông tin tác giả trong README trước khi đẩy lên GitHub.
