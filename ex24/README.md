# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp

## 1. Giới thiệu
Bài tập xây dựng giao diện bảng giá khóa học gồm ba gói Starter, Pro và Team.
Gói Pro được làm nổi bật ở vị trí chính giữa theo yêu cầu của đề bài.
Giao diện sử dụng HTML5 và CSS3 thuần, không sử dụng Bootstrap hay thư viện ngoài.

## 2. Cấu trúc thư mục
```text
ex24/
├── index.html
└── css/
    └── style.css
```
Ảnh demo kết quả nằm tại `ex24/images/demo.png`.

## 3. Cách chạy
1. Giải nén bộ bài tập.
2. Mở thư mục `ex24`.
3. Mở tệp `index.html` bằng trình duyệt web.
4. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục responsive.

## 4. Nội dung giao diện
- Starter: 0 đ; 12 bài HTML/CSS; video hướng dẫn; hỗ trợ qua email.
- Pro: 499 k/tháng; 30 bài HTML/CSS/JS; Bootstrap 6; chấm bài và phản hồi; hỗ trợ 1-1.
- Team: 1.2 tr/tháng; mọi quyền lợi gói Pro; dự án nhóm; mentor riêng.

## 5. Kỹ thuật sử dụng
- CSS Grid với `repeat(3, 1fr)` và `gap: 20px` để bố trí ba thẻ.
- Flexbox theo chiều dọc để các nút nằm thẳng hàng ở đáy thẻ.
- Gói Pro dùng `.plan.hot`, viền `2px solid #4f46e5`,
  `translateY(-10px)` và bóng `rgba(79, 70, 229, 0.22)`.
- Nhãn gói dùng nền `#eef2ff`, chữ `#4338ca`, bo tròn `999px`.
- Giá dùng cỡ chữ `36px`, đơn vị giá dùng cỡ chữ `14px` và màu `#64748b`.
- Ở màn hình rộng tối đa `768px`, lưới chuyển thành một cột và bỏ hiệu ứng nâng gói Pro.

## 6. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## 7. Ảnh demo
![Ảnh demo giao diện Bài 24](ex24/images/demo.png)
