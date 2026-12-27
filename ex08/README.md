# Bài 08 – Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?”

## 1. Giới thiệu
Bài tập xây dựng một trang thông tin nhiều chuyên mục bằng HTML5 và CSS3.
Giao diện gồm menu điều hướng dọc bên trái và vùng nội dung chính bên phải.
Các liên kết trong menu sử dụng liên kết neo nội bộ để di chuyển đến chuyên mục.

## 2. Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── README.md
└── ex08/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── traucau.jpg
    │   ├── comtrua.jpg
    │   ├── Suc_khoe_03.jpg
    │   ├── nosmoke.jpg
    │   ├── Am_thuc.jpg
    │   ├── nhac_thieu_nhi.jpg
    │   └── Nhac_dan_ca.jpg
    └── screenshots/
        └── ket-qua.png
```

## 3. Thông số giao diện theo đề
- Khung trang rộng tối đa 1040px.
- Viền dưới 3px solid `#1668C1`.
- Bố cục hai cột bằng CSS Grid: `210px 1fr`.
- Menu dọc rộng 210px, nền `#f7fafd`, viền phải `#dce6f2`.
- Thanh tiêu đề chuyên mục nền `#1668C1`, chữ trắng, padding `7px 12px`, bo góc 3px, cỡ chữ 16px.
- Bài viết nhỏ dùng CSS Grid `1fr 140px`, khoảng cách 16px.
- Ảnh bài viết rộng 140px; thẻ `img` có khai báo `width` và `height`.
- Cuộn đến liên kết neo mượt bằng `scroll-behavior: smooth`.
- Có media query để bố cục thích ứng trên màn hình nhỏ.

## 4. Nội dung
- Tình yêu và gia đình: Trầu cau; Xây dựng hạnh phúc gia đình qua những bữa cơm hằng ngày.
- Sức khỏe: 10 lời khuyên trong dinh dưỡng; Làm sao để bỏ thuốc lá?
- Ẩm thực: Các món ăn dân dã.
- Âm nhạc: Nhạc thiếu nhi; Dân ca.

**Lưu ý về đề bài:** Trang 1 liệt kê 5 liên kết menu, trong đó có “Du lịch”, nhưng phần mô tả nội dung và ảnh giao diện mẫu không có chuyên mục Du lịch. Bài làm giữ liên kết “Du lịch” và một điểm neo tương ứng, không thêm thanh chuyên mục/bài viết mới để tránh làm sai bố cục mẫu.

## 5. Cách chạy
1. Giải nén dự án.
2. Mở thư mục `ex08`.
3. Mở tệp `index.html` bằng Chrome, Edge hoặc Firefox.
4. Không cần cài thư viện hay chạy máy chủ.

## 6. Ảnh demo
Ảnh dưới đây được chụp từ trang HTML đã kết xuất bằng Chromium ở khung nhìn desktop.

![Ảnh demo giao diện Bài 08](ex08/screenshots/ket-qua.png)

## 7. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Học phần: CSE122 – Lập trình Web

## 8. Tài nguyên hình ảnh
Các ảnh minh họa trong thư mục `images/` được tạo riêng cho bài thực hành để minh họa đúng chủ đề từng bài viết. Nếu giảng viên cung cấp bộ ảnh gốc, thay các ảnh này bằng ảnh gốc nhưng giữ nguyên tên tệp.
