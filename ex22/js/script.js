const congGat = document.getElementById('cong-gat');
const trangThai = document.getElementById('trang-thai');

function capNhatCheDo() {
    const dangBatCheDoToi = document.body.classList.contains('toi');

    congGat.setAttribute('aria-checked', String(dangBatCheDoToi));
    trangThai.textContent = dangBatCheDoToi
        ? 'Đây là giao diện ở chế độ Tối (đang bật).'
        : 'Đây là giao diện ở chế độ Sáng (đang bật).';
}

congGat.addEventListener('click', function () {
    document.body.classList.toggle('toi');
    capNhatCheDo();
});

capNhatCheDo();
