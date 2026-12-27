# CSE122 – Bài 20: Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter

## Giới thiệu
Bài thực hành xây dựng phòng thí nghiệm thử nghiệm 13 hiệu ứng ảnh bằng HTML5, CSS3 Filter, Transform và SVG Filter.
Giao diện gồm khu vực xem trước ảnh, dòng chữ nghệ thuật và hai hàng nút điều khiển.

## Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── .gitignore
├── README.md
└── ex20/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── hoahong.gif
        └── rose-source.png
```

## Cách chạy
1. Giải nén repository vào máy tính.
2. Mở thư mục `ex20`.
3. Mở tệp `index.html` bằng Chrome, Edge hoặc Firefox hiện đại.
4. Nhấn từng nút hiệu ứng để xem ảnh thay đổi.

## Danh sách hiệu ứng
- Gray: grayscale(1).
- Xray: invert(1) grayscale(1).
- Invert: invert(1).
- FlipH: transform scaleX(-1).
- FlipV: transform scaleY(-1).
- Glow: drop-shadow màu vàng.
- Shadow: bóng đổ mềm.
- Bold Shadow: bóng đổ đậm.
- DropShadow: bóng đổ lệch xa.
- Blur: blur(3px).
- Wave: SVG feTurbulence và feDisplacementMap, kết hợp skewX(6deg).
- Mask: contrast(1.8) brightness(0.85).
- Alpha: opacity(0.4).

## Công nghệ
- HTML5: cấu trúc và điều khiển tương tác.
- CSS3: bố cục, màu sắc, hiệu ứng, responsive và transition.
- SVG: bộ lọc biến dạng sóng.
- JavaScript thuần: cập nhật hiệu ứng và trạng thái nút được chọn.

## Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## Ảnh demo
Ảnh chụp giao diện sau khi mở `ex20/index.html` được lưu tại `ex20/images/demo.png`.

## Ghi chú
Ảnh hoa hồng là tài nguyên minh họa được tạo riêng cho bài thực hành. Tệp GIF là ảnh động/ảnh GIF tương thích với đường dẫn tài nguyên mà đề yêu cầu.
