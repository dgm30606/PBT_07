function startGame() {
    const targetNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    const maxAttempts = 7;
    let guessedHistory = [];

    alert(`Chào mừng đến với game Đoán Số!\nMáy đã chọn một số từ 1-100.\nBạn có ${maxAttempts} lượt đoán.`);

    while (attempts < maxAttempts) {
        let input = prompt(`Lượt ${attempts + 1}/${maxAttempts}. Nhập một số từ 1-100:`);

        // Xử lý Hủy bỏ
        if (input === null) {
            alert("Bạn đã thoát game.");
            return;
        }

        let guess = parseInt(input);

        // Validate
        if (isNaN(guess) || guess < 1 || guess > 100) {
            alert("Input không hợp lệ! Vui lòng nhập số từ 1-100.");
            continue; // Không tính là một lượt đoán
        }

        // Kiểm tra số trùng lặp
        if (guessedHistory.includes(guess)) {
            alert(`Bạn đã đoán số ${guess} này rồi! Hãy chọn số khác.`);
            continue; 
        }

        guessedHistory.push(guess);
        attempts++;

        // Logic check
        if (guess === targetNumber) {
            alert(`🎉 CHÍNH XÁC! Bạn đã đoán đúng số ${targetNumber} sau ${attempts} lần!`);
            return;
        } else if (guess < targetNumber) {
            alert("Thấp quá! Bạn cần đoán Cao hơn.");
        } else {
            alert("Cao quá! Bạn cần đoán Thấp hơn.");
        }
    }

    // Hết lượt
    alert(`💥 GAME OVER! Bạn đã hết ${maxAttempts} lượt.\nĐáp án đúng là: ${targetNumber}`);
}