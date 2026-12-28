# Bài 28 – Trình chiếu ảnh Carousel & Tabs

## 1. Giới thiệu
Bài tập xây dựng trang giới thiệu hành trình du lịch với trình chiếu ảnh Carousel và thanh điều hướng Nav Pills / Tab Content.
Giao diện được thiết kế theo ảnh mẫu và thông số trong đề Bài 28.
Trang giới thiệu ba điểm đến: Vịnh Hạ Long, Hang Sơn Đoòng và Thác Bản Giốc.
Các thành phần chính gồm tiêu đề, trình chiếu ảnh, nút điều khiển, chỉ mục ảnh và ba tab thông tin.

## 2. Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── .gitignore
├── README.md
└── ex28/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        ├── 3-thac-ban-gioc.jpg
        └── demo.png
```

## 3. Cách chạy
1. Giải nén toàn bộ thư mục bài tập.
2. Mở thư mục `cse122-ma-sinh-vien/ex28`.
3. Mở `index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.
4. Cần có kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ jsDelivr và font Roboto.
5. Nhấn nút mũi tên hoặc các chấm chỉ mục để chuyển ảnh.
6. Chọn các tab Giới thiệu, Lịch trình hoặc Chi phí để xem nội dung tương ứng.

## 4. Thành phần và thông số
- Bootstrap CDN: `6.0.0-alpha.2`.
- Vùng nội dung: `.container`, `max-width: 900px`.
- Tiêu đề: `h1.text-center.text-primary.fw-bold`.
- Carousel: `#trinh`, gồm 3 `.carousel-item`, slide đầu có `active`.
- Ảnh carousel: rộng 100%, cao 360px trên desktop, `object-fit: cover`.
- Chú thích: nền đen trong suốt 50%, chữ trắng, căn giữa.
- Điều khiển: nút trước, nút tiếp và 3 chỉ mục.
- Thanh tab: `.nav.nav-pills`, có 3 nút.
- Nội dung tab: `.tab-content` gồm 3 `.tab-pane`, tab đầu hiển thị mặc định.
- JavaScript tùy chỉnh được viết trong thẻ `<script type="module">` của `index.html`; Bootstrap bundle cũng được nạp dạng module từ CDN.
- CSS Variables được khai báo tập trung trong `:root`.
- Responsive: chiều cao ảnh giảm còn 240px trên màn hình nhỏ.

## 5. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]
- Môn học: CSE122 – Lập trình Web

## 6. Ảnh demo
Ảnh demo được lưu tại `ex28/images/demo.png`.
Ảnh thể hiện giao diện trang ở trạng thái mặc định, slide Vịnh Hạ Long và tab Giới thiệu đang được chọn.

## 7. Ghi chú nguồn ảnh
- Cả ba tệp ảnh trong `images/` là hình minh họa phong cảnh được tạo cục bộ theo chủ đề điểm đến; không phải ảnh tư liệu gốc do giảng viên cung cấp.
- Không cần tải thêm ảnh để mở trang.

## 8. Kiểm tra
Đã kiểm tra đường dẫn tương đối, cấu trúc HTML, các nút điều khiển slide, ba tab nội dung và sự tồn tại của ba tệp ảnh.

![Ảnh demo](ex28/images/demo.png)
