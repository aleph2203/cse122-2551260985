# Bài 30 – Bảng điều khiển quản trị Admin Dashboard

## 1. Giới thiệu
Bài thực hành xây dựng giao diện quản trị học phần Web cho CSE.TLU bằng HTML5, CSS3 và Bootstrap 6. Giao diện gồm thanh điều hướng bên trái, bốn thẻ thống kê và danh sách tiến độ theo chương.

## 2. Cấu trúc thư mục
```text
bai30_admin_dashboard/
├── README.md
├── .gitignore
└── ex30/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        └── demo.png
```

## 3. Công nghệ sử dụng
- HTML5: xây dựng cấu trúc nội dung có ngữ nghĩa.
- CSS3: định dạng sidebar, màu sắc, thanh tiến độ và responsive.
- Bootstrap 6.0.0-alpha.2: sử dụng hệ thống lưới, card, button, badge, progress và list group.
- Bootstrap CSS và JavaScript được nạp từ jsDelivr CDN.

## 4. Cách chạy
1. Giải nén thư mục bài tập.
2. Mở `ex30/index.html` bằng trình duyệt web.
3. Đảm bảo thiết bị có kết nối Internet để tải Bootstrap từ CDN.
4. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục responsive.

## 5. Nội dung giao diện
- Sidebar cố định chiều rộng 230px ở màn hình từ 768px trở lên.
- Tiêu đề chính: “Bảng điều khiển học phần Web”.
- Bốn chỉ số: Sinh viên 128 (80%), Đã nộp 96 (75%), Chưa nộp 32 (25%), Điểm TB 7.8 (78%).
- Tiến độ chương: HTML5 Cơ bản – Hoàn thành 100%; JavaScript DOM – Đang học 85%; CSS3 Hiện đại – Đang học 70%; Bootstrap 6 – Mới mở 50%.
- Ở màn hình nhỏ, sidebar chuyển thành thanh điều hướng phía trên và các thẻ thống kê xếp thành một cột.

## 6. Ảnh demo
Ảnh chụp giao diện sau khi chạy trang được lưu tại `ex30/images/demo.png`.

## 7. Tác giả
- Sinh viên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Học phần: Lập trình Web
