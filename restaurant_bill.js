function calculateBill(items) {
    let subtotal = 0;
    
    // 1. Tính tổng hóa đơn ban đầu
    for (let i = 0; i < items.length; i++) {
        subtotal += (items[i].qty * items[i].price);
    }

    // 2. Xét mức giảm giá
    let discountPercent = 0;
    if (subtotal > 1000000) {
        discountPercent = 15;
    } else if (subtotal > 500000) {
        discountPercent = 10;
    }

    // 3. Xét ngày thứ 4 (Wednesday - getDay() === 3)
    let today = new Date().getDay();
    if (today === 3) {
        discountPercent += 5; // Cầm cộng dồn giảm thêm 5%
    }

    // 4. Tính toán số tiền
    let discountAmount = subtotal * (discountPercent / 100);
    let afterDiscount = subtotal - discountAmount;
    
    let vatAmount = afterDiscount * 0.08; // VAT 8%
    let tipAmount = afterDiscount * 0.05; // Tip 5%

    let total = afterDiscount + vatAmount + tipAmount;

    // --- RENDER BẢNG ---
    const width = 38;
    console.log(`╔${"═".repeat(width)}╗`);
    console.log(`║ ${"HÓA ĐƠN NHÀ HÀNG".padStart(26).padEnd(36)} ║`);
    console.log(`╠${"═".repeat(width)}╣`);

    // Render món ăn
    for (let i = 0; i < items.length; i++) {
        let item = items[i];
        let name = `${i+1}. ${item.name}`.padEnd(16);
        let qtyStr = `x${item.qty}`.padEnd(4);
        let priceStr = `@${item.price/1000}k`.padEnd(5);
        let totalStr = `= ${(item.qty * item.price) / 1000}k`;
        
        let line = `${name} ${qtyStr} ${priceStr} ${totalStr}`;
        console.log(`║ ${line.padEnd(36)} ║`);
    }

    console.log(`╠${"═".repeat(width)}╣`);

    // Render thông số
    console.log(`║ Tổng cộng:         ${subtotal.toLocaleString()}đ`.padEnd(39) + "║");
    console.log(`║ Giảm giá (${discountPercent}%):    -${discountAmount.toLocaleString()}đ`.padEnd(39) + "║");
    console.log(`║ VAT (8%):          ${vatAmount.toLocaleString()}đ`.padEnd(39) + "║");
    console.log(`║ Tip (5%):          ${tipAmount.toLocaleString()}đ`.padEnd(39) + "║");

    console.log(`╠${"═".repeat(width)}╣`);
    console.log(`║ THANH TOÁN:        ${total.toLocaleString()}đ`.padEnd(39) + "║");
    console.log(`╚${"═".repeat(width)}╝`);
}

// Data Test
const orders = [
    { name: "Phở bò", qty: 2, price: 65000 },
    { name: "Trà đá", qty: 3, price: 5000 },
    { name: "Bún chả", qty: 1, price: 55000 }
];

const bigOrders = [
    { name: "Tôm Hùm", qty: 1, price: 800000 },
    { name: "Cua Cà Mau", qty: 2, price: 400000 }
];

calculateBill(orders);
console.log("\n\n");
calculateBill(bigOrders); // Test hóa đơn lớn để thấy giảm giá