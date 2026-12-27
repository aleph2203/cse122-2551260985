# Bài 12 – Ứng dụng In lịch theo Ngày – Tháng – Năm

## 1. Giới thiệu

Bài tập xây dựng ứng dụng lịch bloc truyền thống kết hợp biểu mẫu tra cứu ngày, tháng và năm. Ứng dụng hiển thị năm, tháng, ngày, thứ trong tuần và lời chào theo giờ thực tế của máy tính. Khi gửi biểu mẫu, lịch được cập nhật ngay mà không tải lại trang.

## 2. Cấu trúc thư mục

```text
cse122-ma-sinh-vien/
├── README.md
├── .gitignore
└── ex12/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── Nen.gif
    └── screenshots/
        └── ket-qua.png
```

## 3. Cách chạy

1. Giải nén thư mục bài tập.
2. Mở `ex12/index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.
3. Nhập ngày, tháng, năm vào biểu mẫu.
4. Nhấn nút **In lịch** để cập nhật tờ lịch. Trang không tải lại khi gửi biểu mẫu.

## 4. Chức năng

- Tạo đối tượng ngày bằng `new Date(nam, thang - 1, ngay)`.
- Xác định thứ trong tuần bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Hiển thị lời chào theo giờ thực tế: trước 12 giờ là buổi sáng, từ 12 giờ đến trước 17 giờ là buổi chiều, từ 17 giờ trở đi là buổi tối.
- Xử lý sự kiện `submit` và gọi `event.preventDefault()` để không tải lại trang.
- Kiểm tra ngày hợp lệ, bao gồm ngày cuối tháng và năm nhuận.

## 5. Thông số giao diện

- Khung chính rộng tối đa 420px, nền `rgba(255, 255, 255, 0.94)`, bo góc 10px.
- Tờ lịch nền trắng, viền `1px solid #ccc`.
- Năm: `#C62828`, 14px.
- Tháng: `#1565C0`, 18px.
- Ngày: `#C62828`, 52px, in đậm.
- Thứ: `#1565C0`, 18px.
- Lời chào: `#C62828`, 17px, in nghiêng, margin 16px 0.
- Biểu mẫu: viền `2px solid #1565C0`, bo góc 8px, Flexbox, gap 10px, căn giữa.
- Ảnh nền `images/Nen.gif` được lặp lại trên trang.

## 6. Tác giả

- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: CSE122 – Lập trình Web

## 7. Ảnh demo

Ảnh demo giao diện nằm tại `ex12/screenshots/ket-qua.png`.

![Ảnh demo ứng dụng In lịch](ex12/screenshots/ket-qua.png)
