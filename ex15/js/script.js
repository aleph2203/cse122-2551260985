const phepTinhElement = document.getElementById('phep-tinh');
const ketQuaElement = document.getElementById('ket-qua');
const luoiPhim = document.querySelector('.luoi-phim');

let bieuThuc = '';
let vuaTinhXong = false;

function capNhatManHinh() {
    phepTinhElement.textContent = bieuThuc || '0';
}

function themKyTu(kyTu) {
    if (vuaTinhXong && /[0-9.(]/.test(kyTu)) {
        bieuThuc = '';
    }
    vuaTinhXong = false;
    bieuThuc += kyTu;
    capNhatManHinh();
}

function themNgoac() {
    const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
    const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);
    const canDongNgoac = soNgoacMo > soNgoacDong && /[0-9.)]/.test(kyTuCuoi);
    themKyTu(canDongNgoac ? ')' : '(');
}

function xoaManHinh() {
    bieuThuc = '';
    vuaTinhXong = false;
    phepTinhElement.textContent = '0';
    ketQuaElement.textContent = '0';
}

// Bộ phân tích cú pháp đệ quy: chỉ chấp nhận số, dấu toán học và ngoặc.
// Biểu thức được phân tích cú pháp an toàn, không thực thi mã JavaScript tùy ý.
function tinhBieuThuc(input) {
    const tokens = input.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
        .match(/\d+(?:\.\d*)?|\.\d+|[()+\-*/%]/g);

    if (!tokens || tokens.join('') !== input.replace(/\s/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')) {
        throw new Error('Biểu thức không hợp lệ');
    }

    let viTri = 0;

    function docSoHang() {
        const token = tokens[viTri];
        if (token === '+') {
            viTri++;
            return docSoHang();
        }
        if (token === '-') {
            viTri++;
            return -docSoHang();
        }
        if (token === '(') {
            viTri++;
            const giaTri = docBieuThuc();
            if (tokens[viTri] !== ')') throw new Error('Thiếu dấu đóng ngoặc');
            viTri++;
            return giaTri;
        }
        if (token === undefined || !/^\d+(?:\.\d*)?$|^\.\d+$/.test(token)) {
            throw new Error('Thiếu số');
        }
        viTri++;
        return Number(token);
    }

    function docNhanChia() {
        let giaTri = docSoHang();
        while (['*', '/', '%'].includes(tokens[viTri])) {
            const toanTu = tokens[viTri++];
            const soHang = docSoHang();
            if ((toanTu === '/' || toanTu === '%') && soHang === 0) {
                throw new Error('Không thể chia cho 0');
            }
            if (toanTu === '*') giaTri *= soHang;
            if (toanTu === '/') giaTri /= soHang;
            if (toanTu === '%') giaTri %= soHang;
        }
        return giaTri;
    }

    function docBieuThuc() {
        let giaTri = docNhanChia();
        while (tokens[viTri] === '+' || tokens[viTri] === '-') {
            const toanTu = tokens[viTri++];
            const soHang = docNhanChia();
            giaTri = toanTu === '+' ? giaTri + soHang : giaTri - soHang;
        }
        return giaTri;
    }

    const ketQua = docBieuThuc();
    if (viTri !== tokens.length || !Number.isFinite(ketQua)) {
        throw new Error('Biểu thức không hợp lệ');
    }
    return Number.parseFloat(ketQua.toPrecision(12));
}

function tinhKetQua() {
    if (!bieuThuc) return;
    try {
        const ketQua = tinhBieuThuc(bieuThuc);
        ketQuaElement.textContent = String(ketQua);
        vuaTinhXong = true;
    } catch (error) {
        ketQuaElement.textContent = 'Lỗi';
        vuaTinhXong = false;
    }
}

luoiPhim.addEventListener('click', function (event) {
    const phim = event.target.closest('button');
    if (!phim) return;

    if (phim.dataset.action === 'clear') {
        xoaManHinh();
    } else if (phim.dataset.action === 'parenthesis') {
        themNgoac();
    } else if (phim.dataset.action === 'equals') {
        tinhKetQua();
    } else if (phim.dataset.value) {
        themKyTu(phim.dataset.value);
    }
});

document.addEventListener('keydown', function (event) {
    const phimTat = {
        Enter: '=',
        '=': '=',
        Escape: 'clear',
        Backspace: 'backspace',
        '*': '×',
        '/': '÷'
    };
    const kyTu = phimTat[event.key] || event.key;

    if (/^[0-9.+()%\-]$/.test(kyTu) || ['×', '÷'].includes(kyTu)) {
        event.preventDefault();
        themKyTu(kyTu);
    } else if (kyTu === '=') {
        event.preventDefault();
        tinhKetQua();
    } else if (kyTu === 'clear') {
        xoaManHinh();
    } else if (kyTu === 'backspace') {
        event.preventDefault();
        bieuThuc = bieuThuc.slice(0, -1);
        vuaTinhXong = false;
        capNhatManHinh();
    }
});
