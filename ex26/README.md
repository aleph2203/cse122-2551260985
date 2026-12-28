# Bài 26 – Form đăng ký CLB Lập trình Web

##  Giới thiệu
Bài tập xây dựng biểu mẫu đăng ký Câu lạc bộ Lập trình Web bằng Bootstrap 6.
Giao diện gồm thông tin sinh viên, lựa chọn kỹ năng, mục tiêu tham gia và xác nhận cam kết.
Biểu mẫu có kiểm tra dữ liệu bắt buộc và thông báo kết quả bằng JavaScript.

##  Công nghệ sử dụng
- HTML5 để xây dựng cấu trúc biểu mẫu có ngữ nghĩa.
- Bootstrap 6.0.0-alpha.2 được nạp qua CDN jsDelivr.
- CSS riêng nằm trong `ex26/css/style.css`.
- JavaScript riêng nằm trong `ex26/js/script.js`.
- Không sử dụng ảnh bên ngoài trong giao diện.

##  Cách chạy
1. Giải nén thư mục bài tập.
2. Mở `cse122-ma-sinh-vien/ex26/index.html` bằng trình duyệt.
3. Cần có kết nối Internet để tải Bootstrap từ CDN.
4. Điền các trường bắt buộc và chọn kỹ năng yêu thích.
5. Nhấn **Đăng ký ngay** để xem thông báo đăng ký thành công.
6. Nhấn **Nhập lại** để đưa form về trạng thái ban đầu và ẩn thông báo.

##  Chức năng
- Họ tên, mã sinh viên và email là các trường bắt buộc.
- Danh sách lớp gồm 64KTPM1, 64KTPM2, 64CNTT1 và 64HTTT1.
- Nhóm radio cho phép chọn một kỹ năng; HTML5 / CSS3 được chọn mặc định.
- Checkbox cam kết được chọn mặc định và bắt buộc.
- JavaScript ngăn form tải lại trang, kiểm tra `checkValidity()` và hiển thị kết quả.

##  Ảnh demo
Ảnh minh họa giao diện ở kích thước desktop được lưu tại `ex26/images/demo.png`.
