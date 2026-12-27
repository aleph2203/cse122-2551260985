# Bài 11 – Thư viện ảnh danh thắng Việt Nam

## 1. Giới thiệu

Bài tập xây dựng trang **Thư viện ảnh Việt Nam** bằng HTML5 và CSS3. Trang giới thiệu sáu danh thắng tiêu biểu, sử dụng các thẻ ngữ nghĩa `figure` và `figcaption` để nhóm hình ảnh với chú thích tương ứng.

## 2. Cấu trúc thư mục

```text
cse122-ma-sinh-vien/
├── README.md
└── ex11/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 2-son-doong.jpg
    │   ├── 3-thac-ban-gioc.jpg
    │   ├── 4-fansipan.jpg
    │   ├── 5-mekong.jpg
    │   └── 6-phong-nha.jpg
    └── screenshots/
        └── ket-qua.png
```

## 3. Cách chạy

1. Giải nén thư mục bài tập.
2. Mở `ex11/index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.
3. Đảm bảo thư mục `css` và `images` nằm cùng cấp với `index.html` để các đường dẫn tương đối hoạt động.

Không cần cài đặt thư viện hoặc chạy máy chủ riêng.

## 4. Thông số kỹ thuật

- Nền trang: `#0f172a`; chữ chính: `#e2e8f0`; chữ phụ: `#94a3b8`.
- Khung thư viện: rộng tối đa `1000px`, căn giữa bằng `margin: 0 auto`.
- Lưới ảnh: `display: grid`, `grid-template-columns: repeat(3, 1fr)`, `gap: 18px`.
- Mỗi ảnh nằm trong một thẻ `figure`, nền `#1e293b`, bo góc `10px`, `margin: 0`.
- Ảnh: `width: 100%`, `height: 170px`, `object-fit: cover`, `display: block`.
- Chú thích: thẻ `figcaption`, màu `#cbd5e1`, cỡ chữ `13px`, `padding: 10px 14px`.
- Có media query để bố cục thích ứng với màn hình vừa và nhỏ.
- Mỗi ảnh khai báo `alt`, `width` và `height` ngay trong HTML.

## 5. Danh sách hình ảnh

1. Hình 1. Vịnh Hạ Long.
2. Hình 2. Hang Sơn Đoòng.
3. Hình 3. Thác Bản Giốc.
4. Hình 4. Fansipan.
5. Hình 5. Đồng bằng sông Cửu Long.
6. Hình 6. Động Phong Nha.

Ảnh trong thư mục `images` là ảnh minh họa được tạo cho bài tập; không phải ảnh gốc do giảng viên cung cấp.

## 6. Tác giả

- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: CSE122 – HTML5 cơ bản và thẻ ngữ nghĩa

## 7. Ảnh demo

Ảnh kết quả sau khi mở trang bằng trình duyệt được lưu tại `ex11/screenshots/ket-qua.png`.
