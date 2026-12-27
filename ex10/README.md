# Bài 10 – Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## 1. Giới thiệu
Đây là bài thực hành HTML5 Form xây dựng biểu mẫu “Liên hệ với chúng tôi”.
Giao diện sử dụng HTML5 và CSS thuần, không sử dụng thư viện hoặc hình ảnh bên ngoài.
Bố cục chính gồm phần tiêu đề màu xanh cổ vịt và phần nội dung biểu mẫu nền trắng.

## 2. Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── README.md
└── ex10/
    ├── index.html
    └── css/
        └── style.css
```
Ảnh demo được lưu tại `ex10/screenshots/ket-qua.png`.

## 3. Cách chạy
1. Giải nén thư mục dự án.
2. Mở `ex10/index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.
3. Không cần cài đặt package hay chạy máy chủ riêng.

## 4. Thành phần biểu mẫu
- Họ và tên: `input type="text"`.
- Email: `input type="email"`.
- Số điện thoại: `input type="tel"`.
- Chủ đề: `select` gồm Hỏi về khóa học, Hỗ trợ kỹ thuật và Khác.
- Nội dung: `textarea rows="4"`.
- Đồng ý nhận email phản hồi: `input type="checkbox"`.
- Gửi liên hệ và Nhập lại: hai nút `submit` và `reset`.

## 5. Thông số giao diện
- Khung form rộng tối đa 660px, nền trắng, bo góc 12px, ẩn phần tràn và có đổ bóng.
- Header dùng nền `#0f766e`, chữ trắng, padding `20px 26px`.
- Hai hàng trường ngắn dùng CSS Grid `1fr 1fr`, khoảng cách 16px.
- Các ô nhập, select và textarea có viền `1px solid #cbd5e1`, bo góc 6px.
- Nút gửi dùng nền `#0f766e`; nút nhập lại dùng nền `#e2e8f0`.
- Có media query để chuyển các hàng hai cột thành một cột trên màn hình nhỏ.

## 6. Tác giả
- Họ và tên: [Điền họ tên sinh viên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: HTML5 cơ bản và thẻ ngữ nghĩa

## 7. Ảnh demo
Ảnh chụp kết quả giao diện được lưu trong `ex10/screenshots/ket-qua.png`.

![Ảnh demo biểu mẫu liên hệ](ex10/screenshots/ket-qua.png)
