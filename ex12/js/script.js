'use strict';

const formLich = document.getElementById('form-lich');
const ngayNhap = document.getElementById('ngay-nhap');
const thangNhap = document.getElementById('thang-nhap');
const namNhap = document.getElementById('nam-nhap');
const namHienThi = document.getElementById('nam');
const thangHienThi = document.getElementById('thang');
const ngayHienThi = document.getElementById('ngay');
const thuHienThi = document.getElementById('thu');
const loiChao = document.getElementById('loi-chao');
const thongBao = document.getElementById('thong-bao');

function capNhatLoiChao() {
    const gioHienTai = new Date().getHours();
    let loiChaoTheoBuoi;

    if (gioHienTai < 12) {
        loiChaoTheoBuoi = 'Chào buổi sáng!';
    } else if (gioHienTai < 17) {
        loiChaoTheoBuoi = 'Chào buổi chiều!';
    } else {
        loiChaoTheoBuoi = 'Chào buổi tối!';
    }

    loiChao.textContent = loiChaoTheoBuoi;
}

function capNhatToLich(ngay, thang, nam) {
    const ngayDuocChon = new Date(nam, thang - 1, ngay);

    // JavaScript quy đổi năm 0–99 thành 1900–1999; đặt lại năm để giữ đúng dữ liệu nhập.
    if (nam >= 1 && nam <= 99) {
        ngayDuocChon.setFullYear(nam);
    }

    if (
        ngayDuocChon.getFullYear() !== nam ||
        ngayDuocChon.getMonth() !== thang - 1 ||
        ngayDuocChon.getDate() !== ngay
    ) {
        thongBao.textContent = 'Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.';
        return;
    }

    const tenThu = new Intl.DateTimeFormat('vi-VN', {
        weekday: 'long'
    }).format(ngayDuocChon);

    namHienThi.textContent = nam;
    thangHienThi.textContent = `Tháng ${thang}`;
    ngayHienThi.textContent = ngay;
    thuHienThi.textContent = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);
    thongBao.textContent = '';
}

formLich.addEventListener('submit', function (event) {
    event.preventDefault();

    const ngay = Number(ngayNhap.value);
    const thang = Number(thangNhap.value);
    const nam = Number(namNhap.value);

    if (
        !Number.isInteger(ngay) ||
        !Number.isInteger(thang) ||
        !Number.isInteger(nam) ||
        ngay < 1 || ngay > 31 ||
        thang < 1 || thang > 12 ||
        nam < 1 || nam > 9999
    ) {
        thongBao.textContent = 'Vui lòng nhập ngày, tháng và năm hợp lệ.';
        return;
    }

    capNhatToLich(ngay, thang, nam);
});

capNhatLoiChao();
capNhatToLich(24, 12, 2026);
