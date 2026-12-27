# Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Giới thiệu

Bài tập xây dựng ứng dụng quản lý danh sách việc cần làm bằng HTML5, CSS3 và JavaScript thuần. Người dùng có thể thêm công việc, đánh dấu hoàn thành, xóa công việc và theo dõi số việc chưa hoàn thành. Danh sách được quản lý bằng mảng trạng thái JavaScript và giao diện được cập nhật thông qua DOM.

## 2. Cấu trúc thư mục

```text
cse122-ma-sinh-vien/
├── README.md
├── .gitignore
└── ex16/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── screenshots/
        └── ket-qua.png
```

## 3. Công nghệ sử dụng

- HTML5: cấu trúc trang, biểu mẫu, danh sách và các phần tử ngữ nghĩa.
- CSS3: bố cục Flexbox, màu sắc, trạng thái hoàn thành và responsive.
- JavaScript: quản lý mảng công việc, thao tác DOM và xử lý sự kiện.

## 4. Cách chạy

1. Giải nén hoặc mở repository trên máy tính.
2. Mở thư mục `ex16`.
3. Mở tệp `index.html` bằng trình duyệt Chrome, Edge hoặc Firefox.
4. Nhập nội dung vào ô nhập và nhấn nút **Thêm** hoặc phím Enter.
5. Chọn ô vuông hoặc nhấn vào tên công việc để đổi trạng thái hoàn thành.
6. Nhấn **Xóa** để loại bỏ một công việc khỏi danh sách.

Ứng dụng không cần cài đặt thư viện hoặc chạy máy chủ.

## 5. Chức năng

- Hiển thị danh sách công việc mẫu khi mở trang.
- Thêm công việc mới; tự động bỏ khoảng trắng thừa ở đầu và cuối.
- Không thêm công việc nếu nội dung rỗng.
- Đánh dấu hoặc bỏ đánh dấu hoàn thành.
- Hiển thị gạch ngang và màu chữ xám cho công việc đã hoàn thành.
- Xóa từng công việc.
- Tự động cập nhật số công việc chưa hoàn thành sau mỗi thao tác.
- Hỗ trợ thêm công việc bằng phím Enter.

## 6. Tác giả

- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: CSE122 – Lập trình Web

## 7. Ảnh demo

Ảnh giao diện được lưu tại `ex16/screenshots/ket-qua.png`.

![Giao diện ứng dụng To-do List](ex16/screenshots/ket-qua.png)

## 8. Ghi chú

Dữ liệu công việc được lưu trong mảng JavaScript trong phiên chạy hiện tại. Khi tải lại trang, danh sách trở về dữ liệu mẫu ban đầu; đề bài không yêu cầu lưu dữ liệu lâu dài.

> **Ghi chú về ảnh demo:** `ex16/screenshots/ket-qua.png` là ảnh xem trước giao diện được dựng theo bố cục HTML/CSS. Bạn nên mở trang bằng Chrome và tự chụp lại màn hình nếu giảng viên yêu cầu ảnh chụp trực tiếp từ trình duyệt.
