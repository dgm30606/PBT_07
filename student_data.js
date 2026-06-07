const students = [
    { name: "An", math: 8, physics: 7, cs: 9, gender: "M" },
    { name: "Bình", math: 6, physics: 9, cs: 7, gender: "F" },
    { name: "Chi", math: 9, physics: 6, cs: 8, gender: "F" },
    { name: "Dũng", math: 5, physics: 5, cs: 6, gender: "M" },
    { name: "Em", math: 10, physics: 8, cs: 9, gender: "F" },
    { name: "Phong", math: 3, physics: 4, cs: 5, gender: "M" },
    { name: "Giang", math: 7, physics: 7, cs: 7, gender: "F" },
    { name: "Huy", math: 4, physics: 6, cs: 3, gender: "M" },
];

let stats = {
    Gioi: 0, Kha: 0, TB: 0, Yeu: 0,
    totalMath: 0, totalPhysics: 0, totalCs: 0,
    totalMaleTB: 0, maleCount: 0,
    totalFemaleTB: 0, femaleCount: 0
};

let minTB = 11, maxTB = -1;
let topStudent = "", bottomStudent = "";

console.log(`| STT | Tên     | TB   | Xếp loại   |`);
console.log(`|-----|---------|------|------------|`);

for (let i = 0; i < students.length; i++) {
    let s = students[i];
    
    // 1. Tính điểm TB
    let tb = s.math * 0.4 + s.physics * 0.3 + s.cs * 0.3;
    s.tb = Number(tb.toFixed(1)); // Làm tròn 1 chữ số thập phân

    // 2. Xếp loại
    let rank = "";
    if (s.tb >= 8.0) { rank = "Giỏi"; stats.Gioi++; }
    else if (s.tb >= 6.5) { rank = "Khá"; stats.Kha++; }
    else if (s.tb >= 5.0) { rank = "Trung bình"; stats.TB++; }
    else { rank = "Yếu"; stats.Yeu++; }

    // 3. In bảng kết quả (Dùng padEnd để format)
    console.log(`| ${String(i+1).padEnd(3)} | ${s.name.padEnd(7)} | ${s.tb.toFixed(1).padEnd(4)} | ${rank.padEnd(10)} |`);

    // Min/Max
    if (s.tb > maxTB) { maxTB = s.tb; topStudent = s.name; }
    if (s.tb < minTB) { minTB = s.tb; bottomStudent = s.name; }

    // Cộng dồn điểm môn học
    stats.totalMath += s.math;
    stats.totalPhysics += s.physics;
    stats.totalCs += s.cs;

    // Cộng dồn theo giới tính
    if (s.gender === "M") {
        stats.totalMaleTB += s.tb;
        stats.maleCount++;
    } else {
        stats.totalFemaleTB += s.tb;
        stats.femaleCount++;
    }
}

// 4. Số lượng mỗi loại
console.log("\n--- THỐNG KÊ ---");
console.log(`Giỏi: ${stats.Gioi}, Khá: ${stats.Kha}, Trung bình: ${stats.TB}, Yếu: ${stats.Yeu}`);

// 5. Cao nhất / Thấp nhất
console.log(`Cao nhất: ${topStudent} (${maxTB})`);
console.log(`Thấp nhất: ${bottomStudent} (${minTB})`);

// 6. Điểm TB môn học
let numStudents = students.length;
console.log(`TB Môn Toán: ${(stats.totalMath / numStudents).toFixed(2)}`);
console.log(`TB Môn Lý: ${(stats.totalPhysics / numStudents).toFixed(2)}`);
console.log(`TB Môn Tin: ${(stats.totalCs / numStudents).toFixed(2)}`);

// 7. Điểm TB theo giới tính
console.log(`TB Nam: ${(stats.totalMaleTB / stats.maleCount).toFixed(2)}`);
console.log(`TB Nữ: ${(stats.totalFemaleTB / stats.femaleCount).toFixed(2)}`);