# Bài 25 – Trang du lịch với Navbar & Grid

## 1. Giới thiệu
Bài thực hành xây dựng trang giới thiệu ba điểm đến du lịch Việt Nam cho CSE.TLU Travel.
Giao diện sử dụng Bootstrap 6.0.0-alpha.2 qua CDN và CSS tùy chỉnh.
Trang gồm thanh điều hướng, phần Hero, lưới ba thẻ địa danh và chân trang.

## 2. Cấu trúc thư mục
```text
cse122-<ma-sinh-vien>/
└── ex25/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 3-thac-ban-gioc.jpg
        └── 4-fansipan.jpg
```

## 3. Cách chạy
1. Giải nén thư mục bài làm.
2. Mở `ex25/index.html` bằng trình duyệt hiện đại.
3. Cần kết nối Internet để tải Bootstrap 6 alpha 2 từ jsDelivr CDN.
4. Ở màn hình rộng, menu hiển thị ngang; dưới 1024px, dùng nút hamburger để mở Drawer từ bên phải.

## 4. Nội dung và thông số chính
- Navbar: `navbar navbar-expand-lg bg-primary`, giao diện tối bằng `data-bs-theme="dark"`.
- Hero: `p-7 mb-7 bg-white rounded-5 shadow-sm`, tiêu đề `fs-3xl fw-bold`.
- Grid: `row g-7`; mỗi cột `col-12 col-md-4`.
- Card: `card h-100 shadow-sm`; ảnh cao 180px và `object-fit: cover`.
- Footer: `bg-black text-white text-center py-5`.
- Các ảnh có `width`, `height`, `alt`; mọi đường dẫn ảnh là tương đối.

## 5. Ảnh minh họa
Ảnh demo nằm trong `ex25/images/demo.png`.
Ba ảnh địa danh được cắt từ hình minh họa giao diện mục tiêu ở trang 1 của PDF đề bài để giữ bố cục và sắc thái gần ảnh mẫu. Đây là ảnh độ phân giải tham khảo, không phải bộ ảnh gốc độ phân giải cao.

## 6. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## 7. Ghi chú
Thư mục gốc cần được đổi tên thành `cse122-<ma sinh viên>` theo quy chuẩn nộp bài.
Không đưa file PDF đề bài vào thư mục nộp.
