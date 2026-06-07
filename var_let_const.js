console.log("Đoạn 1:");
try {
    console.log(x); // undefined
    var x = 5;
} catch (e) {
    console.log(e.message);
}

// Đoạn 2
console.log("\nĐoạn 2:");
try {
    console.log(y); // Sẽ văng lỗi ReferenceError (nằm trong TDZ)
    let y = 10;
} catch (e) {
    console.log("Lỗi:", e.message);
}

// Đoạn 3
console.log("\nĐoạn 3:");
try {
    const z = 15;
    z = 20; // Sẽ văng lỗi TypeError
    console.log(z);
} catch (e) {
    console.log("Lỗi:", e.message);
}

// Đoạn 4
console.log("\nĐoạn 4:");
const arr = [1, 2, 3];
arr.push(4);
console.log(arr); // [1, 2, 3, 4]

// Đoạn 5
console.log("\nĐoạn 5:");
let a = 1;
{
    let a = 2;
    console.log("Trong block:", a); // 2
}
console.log("Ngoài block:", a); // 1