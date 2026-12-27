# Bài 09 – Trang Hồ sơ cá nhân trực tuyến (CV Online)

## 1. Giới thiệu

Đây là bài thực hành HTML5 và CSS3 xây dựng trang hồ sơ cá nhân trực tuyến (CV Online) theo yêu cầu Bài 09 trong giáo trình.

Giao diện gồm hai cột: cột trái hiển thị avatar chữ viết tắt, họ tên, chức danh và thông tin liên hệ; cột phải trình bày giới thiệu, kỹ năng, học vấn và liên kết cá nhân.

Avatar được tạo hoàn toàn bằng HTML và CSS, không sử dụng ảnh bên ngoài.

## 2. Cấu trúc thư mục

```text
cse122-ma-sinh-vien/
├── README.md
└── ex09/
    ├── index.html
    ├── css/
    │   └── style.css
    └── screenshots/
        └── ket-qua.png
```

## 3. Công nghệ sử dụng

- HTML5: cấu trúc nội dung và các vùng ngữ nghĩa.
- CSS3: Grid, Flexbox, linear-gradient, border-radius và media query.
- Không sử dụng thư viện hoặc framework bên ngoài.

## 4. Thông số giao diện theo đề bài

- Khung CV rộng 860px, bo góc 12px.
- Bố cục hai cột: `280px 1fr`.
- Cột trái sử dụng `linear-gradient(180deg, #1565C0, #0d3f7a)` và chữ trắng.
- Avatar kích thước 110px × 110px, nền trắng, chữ `NA` màu `#1565C0`, bo tròn 50%, căn giữa bằng Flexbox.
- Cột phải có nền trắng.
- Tiêu đề mục có màu `#1565C0`, đường phân cách `2px solid #e3ebf5`.
- Chip kỹ năng có nền `#e3f0ff`, chữ `#0d3f7a`, bo góc `999px`, padding `5px 14px`.

## 5. Cách chạy bài

1. Giải nén thư mục dự án.
2. Mở thư mục `ex09`.
3. Mở tệp `index.html` bằng trình duyệt Google Chrome, Microsoft Edge hoặc Firefox.
4. Để kiểm tra responsive, thu nhỏ chiều rộng cửa sổ trình duyệt.

Không cần cài đặt thêm phần mềm hoặc chạy máy chủ.

## 6. Nội dung hồ sơ

Thông tin mẫu trong đề được giữ nguyên: Nguyễn Văn An, Sinh viên CNTT – K67; email `an.nv@tlu.edu.vn`; số điện thoại `0987 654 321`; Hà Nội; GitHub `github.com/annv`. Các mục nội dung gồm Giới thiệu, Kỹ năng, Học vấn và Liên kết.

## 7. Ảnh demo

Ảnh xem trước được kết xuất từ HTML/CSS nằm tại `ex09/screenshots/ket-qua.png`. Hãy mở `index.html` bằng Chrome hoặc Edge để kiểm tra trực tiếp trước khi nộp.

## 8. Thông tin tác giả

- Họ tên: [Điền họ tên sinh viên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: CSE122 – Lập trình Web
- Bài thực hành: Bài 09 – CV Online


![Ảnh xem trước giao diện CV](ex09/screenshots/ket-qua.png)
