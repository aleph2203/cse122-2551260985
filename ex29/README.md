# Bài 29 – Bảng dữ liệu sinh viên & Phân trang

## 1. Giới thiệu
Bài tập xây dựng bảng kết quả học tập sinh viên bằng Bootstrap 6.0.0-alpha.2.
Giao diện gồm tiêu đề, huy hiệu học kỳ, bảng dữ liệu 6 cột và thanh phân trang.
Trang hỗ trợ màn hình nhỏ bằng vùng cuộn ngang của `.table-responsive`.

## 2. Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── README.md
├── .gitignore
└── ex29/
    ├── index.html
    └── css/
        └── style.css
```

## 3. Công nghệ sử dụng
- HTML5 với cấu trúc heading và bảng ngữ nghĩa.
- Bootstrap 6.0.0-alpha.2 được nạp qua CDN.
- CSS riêng trong `ex29/css/style.css`.
- JavaScript ES Module xử lý trạng thái phân trang.
- CSS Variables khai báo màu dùng chung trong `:root`.

## 4. Cách chạy
1. Giải nén repository.
2. Mở thư mục `ex29`.
3. Mở `index.html` bằng trình duyệt hoặc dùng Live Server.
4. Cần kết nối Internet để tải Bootstrap từ CDN.

## 5. Chức năng
- Hiển thị 5 sinh viên với mã SV, họ tên, lớp, điểm trung bình và trạng thái.
- Huy hiệu trạng thái dùng `theme-success` và `theme-warning`.
- Thanh phân trang có nút Trước, các trang 1–3 và nút Sau.
- Khi chọn trang, lớp `active` và thuộc tính `aria-current` được cập nhật.
- Nút Trước/Sau tự chuyển trạng thái disabled ở trang đầu/cuối.
- Bảng có thể cuộn ngang trên màn hình hẹp.

## 6. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## 7. Ảnh demo
Ảnh demo của bài được lưu tại `ex29/images/demo.png` trong gói nộp bài.

Ảnh demo được lưu trong `ex29/images/demo.png` để tiện xem bố cục mục tiêu. Ảnh này là bản dựng minh họa, không phải ảnh chụp trình duyệt.
