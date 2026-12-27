# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Giới thiệu
Bài tập xây dựng thư viện gồm sáu ảnh danh thắng Việt Nam.
Các ảnh được trình bày trên lưới ba cột bằng CSS Grid.
Khi rê chuột lên một ảnh, ảnh được phóng to mượt mà.
Lớp phủ gradient ở cạnh dưới hiển thị tên địa danh bằng chữ trắng.

## 2. Cấu trúc thư mục
```text
bai23_submission/
├── .gitignore
├── README.md
└── ex23/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-hang-son-doong.jpg
        ├── 3-thac-ban-gioc.jpg
        ├── 4-cao-nguyen-da-dong-van.jpg
        ├── 5-dong-bang-song-cuu-long.jpg
        └── 6-phong-nha.jpg
```

## 3. Cách chạy
1. Giải nén bộ bài tập.
2. Mở thư mục `ex23`.
3. Mở tệp `index.html` bằng trình duyệt web.
4. Di chuyển con trỏ lên từng ảnh để xem hiệu ứng Hover Zoom.

## 4. Thông số chính
- Lưới ảnh: `grid-template-columns: repeat(3, 1fr)`.
- Khoảng cách giữa các ảnh: `16px`.
- Khung ảnh: cao `180px`, bo góc `12px`, `overflow: hidden`.
- Ảnh: `object-fit: cover`; khi hover dùng `transform: scale(1.12)`.
- Chuyển động: `transition: transform 0.45s ease`.
- Lớp phủ: `position: absolute` và `linear-gradient` đen mờ.
- Có bố cục responsive cho màn hình vừa và nhỏ.

## 5. Tác giả
- Họ và tên: [Điền họ và tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## 6. Ảnh demo
Ảnh chụp giao diện sau khi mở trang được lưu tại `ex23/images/demo.png`.
