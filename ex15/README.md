# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản

## 1. Giới thiệu
Đây là bài tập CSE122 xây dựng máy tính bỏ túi bằng HTML5, CSS3 và JavaScript.
Giao diện gồm màn hình hiển thị biểu thức, kết quả và bàn phím 4 cột × 5 hàng.
Máy tính hỗ trợ cộng, trừ, nhân, chia, chia lấy dư và phép tính có dấu ngoặc (phím ngoặc tự chọn mở/đóng).

## 2. Cấu trúc thư mục
```text
cse122-ma-sinh-vien/
├── README.md
├── .gitignore
└── ex15/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── screenshots/
        └── ket-qua.png
```

## 3. Công nghệ sử dụng
- HTML5: xây dựng cấu trúc và các nút bấm.
- CSS3: tạo vỏ máy tính, màn hình và bàn phím Grid.
- JavaScript: xử lý sự kiện chuột, bàn phím và tính toán biểu thức.
- Không sử dụng thư viện hoặc hình ảnh bên ngoài.

## 4. Cách chạy
1. Giải nén thư mục bài tập.
2. Mở thư mục `ex15`.
3. Nhấp đúp `index.html` hoặc mở tệp bằng trình duyệt Chrome/Edge/Firefox.
4. Bấm các nút trên máy tính hoặc nhập bằng bàn phím.

## 5. Cách sử dụng
- Nhập số và toán tử để tạo biểu thức.
- Dùng `(` và `)` để nhóm phép tính.
- Nhấn `=` hoặc Enter để tính kết quả.
- Nhấn `C` hoặc Escape để xóa toàn bộ.
- Backspace xóa ký tự cuối cùng.
- Phím `*` và `/` tương ứng với nhân và chia.

## 6. Thông số giao diện
- Vỏ máy tính rộng 320px, nền `#111827`, bo góc 16px.
- Đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- Màn hình nền `#022c22`, chữ `#4ade80`, font Courier New.
- Bàn phím sử dụng `repeat(4, 1fr)` và `gap: 9px`.
- Nút số `#25313f`; nút phép tính `#0d6efd`.
- Nút xóa `#dc2626`; nút bằng `#16a34a`.
- Nút số 0 chiếm hai cột bằng `grid-column: span 2`.

## 7. An toàn và kiểm tra dữ liệu
JavaScript dùng bộ phân tích cú pháp biểu thức tự viết, không sử dụng `eval()`.
Biểu thức chỉ chấp nhận số, dấu thập phân, toán tử và dấu ngoặc được hỗ trợ.
Chia cho 0, ngoặc sai và biểu thức không hợp lệ sẽ hiển thị thông báo lỗi.

## 8. Tác giả
- Họ và tên: [Điền họ tên]
- Mã sinh viên: [Điền mã sinh viên]
- Môn học: CSE122
- Bài tập: Bài 15 – Calculator

## 9. Ảnh demo
Ảnh giao diện sau khi chạy nằm tại `ex15/screenshots/ket-qua.png`.

## 10. Ghi chú nộp bài
Đổi tên thư mục gốc theo mẫu `cse122-<ma-sinh-vien>` trước khi nộp.
Đảm bảo giữ nguyên tên thư mục `ex15`, `css`, `js` và các tên tệp theo đề.

## 11. Lưu ý về ảnh demo
Tệp `ex15/screenshots/ket-qua.png` là ảnh xem trước minh họa bố cục theo CSS.
Hãy mở `index.html` trên trình duyệt và tự chụp lại màn hình thực tế trước khi nộp.
