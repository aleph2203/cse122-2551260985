'use strict';

// Tach hang chuc va hang don vi theo yeu cau bai tap.
function capNhatCapChuSo(idHangChuc, idHangDonVi, giaTri) {
    const hangChuc = Math.floor(giaTri / 10);
    const hangDonVi = giaTri % 10;
    capNhatChuSo(idHangChuc, hangChuc);
    capNhatChuSo(idHangDonVi, hangDonVi);
}

// Gan anh GIF tuong ung voi chu so.
function capNhatChuSo(id, giaTri) {
    const anh = document.getElementById(id);
    anh.src = `images/0${giaTri}.gif`;
    anh.alt = String(giaTri);
}

// Cap nhat dong ho theo thoi gian hien hanh cua may tinh.
function capNhatDongHo() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    capNhatCapChuSo('gio-chuc', 'gio-don-vi', gio);
    capNhatCapChuSo('phut-chuc', 'phut-don-vi', phut);
    capNhatCapChuSo('giay-chuc', 'giay-don-vi', giay);
    capNhatLoiChao(gio);
}

// Hien thi loi chao theo gio he thong.
function capNhatLoiChao(gio) {
    const loiChao = document.getElementById('loi-chao');

    if (gio >= 5 && gio < 12) {
        loiChao.textContent = 'Chào buổi sáng!';
    } else if (gio >= 12 && gio < 18) {
        loiChao.textContent = 'Chào buổi chiều!';
    } else {
        loiChao.textContent = 'Chào buổi tối!';
    }
}

// Cap nhat ngay khi mo trang va lap lai sau moi 1.000 mili giay.
capNhatDongHo();
setInterval(capNhatDongHo, 1000);
