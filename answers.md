# KẾT QUẢ PHIẾU BÀI TẬP 07

## PHẦN A — KIỂM TRA ĐỌC HIỂU

### Câu A1 — var / let / const
- **Đoạn 1:** In ra `undefined`. 
  - *Giải thích:* Do cơ chế *hoisting*, khai báo `var x` được đưa lên đầu phạm vi, nhưng giá trị `5` chưa được gán tại thời điểm gọi `console.log(x)`.
- **Đoạn 2:** Lỗi `ReferenceError`. 
  - *Giải thích:* `let` cũng được hoist nhưng nằm trong vùng "Temporal Dead Zone" (TDZ) cho đến khi dòng code gán giá trị được chạy, nên không thể truy cập trước khi khởi tạo.
- **Đoạn 3:** Lỗi `TypeError`. 
  - *Giải thích:* Biến `const` (hằng số) không thể được gán lại giá trị mới sau khi đã khởi tạo.
- **Đoạn 4:** In ra `[1, 2, 3, 4]`. 
  - *Giải thích:* `const` ngăn chặn việc gán lại toàn bộ biến bằng một giá trị mới (reassignment), nhưng đối với kiểu dữ liệu tham chiếu như Object/Array, ta vẫn có thể thay đổi (mutate) nội dung bên trong nó bằng các phương thức như `push()`.
- **Đoạn 5:** In ra `Trong block: 2`, sau đó in ra `Ngoài block: 1`. 
  - *Giải thích:* `let` có phạm vi hoạt động theo khối (block scope). Biến `a` bên trong ngoặc nhọn `{}` là một biến hoàn toàn độc lập với biến `a` bên ngoài.

### Câu A2 — Data Types & Coercion
- `typeof null` → `"object"` *(Đây là một lỗi lịch sử của JS từ những ngày đầu).*
- `typeof undefined` → `"undefined"`
- `typeof NaN` → `"number"` *(Not-A-Number nhưng xét về kiểu dữ liệu gốc nó vẫn thuộc nhóm số).*
- `"5" + 3` → `"53"`
- `"5" - 3` → `2`
- `"5" * "3"` → `15`
- `true + true` → `2` *(true bị ép kiểu thành 1).*
- `[] + []` → `""` *(Cả 2 mảng trống bị ép thành chuỗi rỗng và nối với nhau).*
- `[] + {}` → `"[object Object]"`
- `{} + []` → `"[object Object]"` *(Khi chạy trong console).*

**Tại sao `"5" + 3` và `"5" - 3` khác nhau?**
- Toán tử `+` có 2 vai trò: cộng toán học và nối chuỗi. JS ưu tiên **nối chuỗi** nếu 1 trong 2 toán hạng là String.
- Toán tử `-` chỉ có 1 chức năng là phép trừ. JS tự động **ép kiểu** (coercion) chuỗi `"5"` thành số `5` để tính toán.

### Câu A3 — So sánh == vs ===
- `5 == "5"` → `true`
- `5 === "5"` → `false`
- `null == undefined` → `true`
- `null === undefined` → `false`
- `NaN == NaN` → `false` *(Theo chuẩn IEEE 754, NaN không bao giờ bằng bất kỳ giá trị nào, kể cả chính nó).*
- `0 == false` → `true`
- `0 === false` → `false`
- `"" == false` → `true`

**Quy tắc rút ra:** Từ giờ LUÔN dùng `===`. 
**Tại sao?** Vì `===` (Strict equality) so sánh cả giá trị lẫn kiểu dữ liệu mà không tự ý ép kiểu ngầm định. Việc dùng `==` dễ sinh ra những bug logic rất khó lường trong thực tế.

### Câu A4 — Truthy & Falsy
**Tất cả 8 giá trị Falsy trong JS:** `false`, `0`, `-0`, `0n`, `""` (chuỗi rỗng), `null`, `undefined`, `NaN`. (Tất cả giá trị còn lại đều là Truthy).

**Kết quả dự đoán:**
- `if ("0")` → **In A** *(Chuỗi chứa ký tự khác rỗng là Truthy).*
- `if ("")` → **Không in B** *(Chuỗi rỗng là Falsy).*
- `if ([])` → **In C** *(Array trống là Object, mà Object luôn là Truthy).*
- `if ({})` → **In D** *(Object trống là Truthy).*
- `if (null)` → **Không in E** *(Falsy).*
- `if (0)` → **Không in F** *(Falsy).*
- `if (-1)` → **In G** *(Số khác 0 là Truthy).*
- `if (" ")` → **In H** *(Chuỗi chứa một dấu cách (space) là Truthy).*

### Câu A5 — Template Literals
```javascript
// Cách 1:
var greeting = `Xin chào ${name}! Bạn ${age} tuổi.`;

// Cách 2:
var url = `https://api.example.com/users/${userId}/orders?page=${page}`;

// Cách 3:
var html = `
<div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
    <span>Giá: ${price}đ</span>
</div>`;
PHẦN C — SUY LUẬN
Câu C1 — Debug JavaScript
1. Liệt kê TẤT CẢ các lỗi và giải thích:

Lỗi logic so sánh gán nhầm: if (giaSauGiam = 0). Dấu = là phép gán, gán biểu thức bằng 0 sẽ trả về 0 (Falsy), khiến khối lệnh console.log miễn phí không bao giờ chạy được. Cách sửa: Đổi thành so sánh tuyệt đối === 0.

Lỗi báo lỗi (Return String thay vì Error): Khi phanTramGiam không hợp lệ, hàm return một chuỗi thông báo lỗi. Tuy nhiên bên dưới lại lấy chuỗi này ghép vào "Giá: " + gia2 tạo ra kết quả vô nghĩa: "Giá: Phần trăm giảm không hợp lệ". Cách sửa: Nên dùng throw new Error(...) để bắt lỗi ngoại lệ, hoặc check đầu ra của hàm kỹ hơn.

Lỗi Input không chuẩn: Truyền giá bán là chuỗi "100000" (ở gia). Mặc dù phép nhân/chia trong JS tự ép kiểu được, nhưng đây là thói quen dễ sinh lỗi khi code hệ thống lớn. Cách sửa: Ép kiểu Number(giaBan) hoặc truyền số ngay từ đầu.

Lỗi thiếu dấu chấm phẩy (Bad practice): Không bắt buộc nhưng việc thiếu ; ở cuối các câu lệnh gán biến dễ gây lỗi Automatic Semicolon Insertion (ASI) nếu dòng tiếp theo bắt đầu bằng [, (, hoặc backtick.

Lỗi lỏng lẻo khi check % giảm: phanTramGiam > 100 là đúng, nhưng nên check thêm typeof phanTramGiam !== 'number' đề phòng truyền bậy.

Lỗi ẩn cực kỳ nghiêm trọng trong vòng lặp (var vs setTimeout): ```javascript
for (var i = 0; i < 5; i++) {
setTimeout(function() { console.log("Item " + i) }, 1000)
}
function tinhGiaGiamGia(giaBan, phanTramGiam) {
    giaBan = Number(giaBan); // Ép kiểu an toàn

    if (phanTramGiam < 0 || phanTramGiam > 100) {
        throw new Error("Phần trăm giảm không hợp lệ"); // Quăng lỗi rõ ràng
    }
    
    let giamGia = (giaBan * phanTramGiam) / 100;
    let giaSauGiam = giaBan - giamGia;
    
    // Sửa lỗi gán (=) thành so sánh tuyệt đối (===)
    if (giaSauGiam === 0) {
        console.log("Sản phẩm miễn phí!");
    }
    
    return giaSauGiam;
}

// Test 1: Sửa thành số học
try {
    const gia = tinhGiaGiamGia(100000, 20);
    console.log("Giá sau giảm: " + gia + "đ");
} catch (e) {
    console.log(e.message);
}

// Test 2: Bắt lỗi thay vì nối chuỗi vô nghĩa
try {
    const gia2 = tinhGiaGiamGia(50000, 110);
    console.log("Giá: " + gia2);
} catch (e) {
    console.log("Lỗi hệ thống: " + e.message); // Sẽ in ra: Lỗi hệ thống: Phần trăm giảm không hợp lệ
}

// Sửa lỗi vòng lặp: Thay var bằng let
for (let i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log("Item " + i);
    }, 1000);
}