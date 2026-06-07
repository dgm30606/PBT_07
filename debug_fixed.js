// debug_fixed.js — fixed version of provided buggy code
function tinhGiaGiamGia(giaBan, phanTramGiam) {
    const price = Number(giaBan);
    const pct = Number(phanTramGiam);
    if (Number.isNaN(price) || Number.isNaN(pct)) return 'Lỗi: Giá hoặc phần trăm không hợp lệ';
    if (pct < 0 || pct > 100) return "Phần trăm giảm không hợp lệ";

    const giamGia = price * pct / 100;
    const giaSauGiam = price - giamGia;

    if (giaSauGiam === 0) {
        console.log("Sản phẩm miễn phí!");
    }

    return giaSauGiam;
}

// Test
const gia = tinhGiaGiamGia("100000", 20);
console.log("Giá sau giảm: " + gia + "đ");

const gia2 = tinhGiaGiamGia(50000, 110);
console.log("Giá: " + gia2);

for (let i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log("Item " + i);
    }, 1000);
}

module.exports = { tinhGiaGiamGia };