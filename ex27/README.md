# Bài 27 – Trang sản phẩm du lịch với Card, Modal & Accordion

## Giới thiệu
Bài tập xây dựng trang giới thiệu ba danh lam thắng cảnh Việt Nam bằng Bootstrap 6.
Giao diện gồm lưới Card responsive, hộp thoại chi tiết dùng phần tử HTML `<dialog>` và Accordion dùng `<details>`.

## Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── .gitignore
├── README.md
└── ex27/
    ├── index.html
    ├── css/style.css
    └── images/
        ├── 2-son-doong.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg
```

## Công nghệ
- HTML5 và CSS3.
- Bootstrap 6.0.0-alpha.2 được nạp qua jsDelivr CDN.
- JavaScript module/ES6 (đặt trong `index.html`) để cập nhật nội dung Dialog.
- Phần tử `<dialog>` gốc của trình duyệt cho hộp thoại.
- `<details name="ac">` để nhóm Accordion, tự đóng mục còn lại trên trình duyệt hỗ trợ.

## Cách chạy
1. Giải nén toàn bộ thư mục dự án.
2. Mở `ex27/index.html` bằng trình duyệt hiện đại hoặc dùng Live Server.
3. Cần kết nối Internet để tải Bootstrap 6 từ CDN và phông chữ Google Fonts.
4. Nhấn nút **Chi tiết** trên mỗi thẻ để mở Dialog tương ứng.
5. Nhấn **Đóng**, nút × hoặc vùng nền tối để đóng Dialog.
6. Mở mục Accordion để xem nội dung; mục còn lại sẽ tự đóng ở trình duyệt hỗ trợ thuộc tính `name` của `<details>`.

## Nội dung trang
- Hang Sơn Đoòng – Quảng Bình.
- Đồng bằng sông Cửu Long.
- Động Phong Nha – Quảng Bình.
- Kinh nghiệm du lịch và chi phí dự kiến.

## Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Lớp: [Điền lớp]

## Ảnh demo
Ảnh xem trước: `ex27/images/demo.png`.
Ảnh demo là phần giao diện mục tiêu được cắt từ trang 1 của PDF để đối chiếu bố cục; không giả nhận là ảnh chụp trình duyệt của bản chạy.

## Ghi chú
Tên thư mục `ma-sinh-vien` cần được thay bằng mã sinh viên thật trước khi nộp.
Ảnh trong thư mục `images/` được cắt từ ảnh giao diện mục tiêu trong PDF bài tập để giữ đúng chủ đề và bố cục tham khảo.
