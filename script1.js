document.addEventListener('DOMContentLoaded', () => {

    // 1. กำหนดค่าเริ่มต้นและตัวแปรที่จำเป็น
    let accountBalance = 1000;
    let cashBalance = 1000;
    const USD_TO_THB_RATE = 36.70;

    // 2. ดึง Element ที่ต้องใช้จากหน้า HTML
    const balanceInfo = document.getElementById('balance-info');
    const accBalanceInput = document.getElementById('acc-balance');
    const cashBalanceInput = document.getElementById('cash-balance');
    
    const proceedBtn = document.getElementById('proceed-btn');
    const operationType = document.getElementById('operation-type');
    const operationAmount = document.getElementById('operation-amount');

    const convertBtn = document.getElementById('convert-btn');
    const inputBalance = document.getElementById('input-balance');
    const outputBalance = document.getElementById('output-balance');
    const currency = document.getElementById('currency');

    // 3. สร้างฟังก์ชันเพื่ออัปเดตการแสดงผลยอดเงิน
    function updateDisplay() {
        balanceInfo.textContent = `1. Current account balance: ${accountBalance}, Current cash balance: ${cashBalance}`;
        accBalanceInput.value = accountBalance;
        cashBalanceInput.value = cashBalance;
    }

    // 4. กำหนด Event Listener ให้กับปุ่มต่างๆ

    // ปุ่ม "Proceed" สำหรับฝาก-ถอน
    proceedBtn.addEventListener('click', () => {
        const amount = parseFloat(operationAmount.value);
        if (isNaN(amount) || amount <= 0) {
            alert('Please enter a valid amount.');
            return;
        }

        if (operationType.value === 'deposit') {
            cashBalance += amount;
            alert(`Deposit successful: ${amount}`);
        } else if (operationType.value === 'withdraw') {
            if (amount > cashBalance) {
                alert('Insufficient cash balance.');
            } else {
                cashBalance -= amount;
                alert(`Withdrawal successful: ${amount}`);
            }
        }
        updateDisplay();
    });

    // ปุ่ม "Convert" สำหรับแปลงสกุลเงิน
    convertBtn.addEventListener('click', () => {
        const amount = parseFloat(inputBalance.value);
         if (isNaN(amount) || amount < 0) {
            alert('Please enter a valid amount to convert.');
            return;
        }

        let result = 0;
        if (currency.value === 'usd') {
            result = amount * USD_TO_THB_RATE;
            outputBalance.value = `${result.toFixed(2)} THB`;
        } else if (currency.value === 'thb') {
            result = amount / USD_TO_THB_RATE;
            outputBalance.value = `${result.toFixed(2)} USD`;
        }
    });

    // ปุ่ม Change (ตัวอย่าง: โอนเงินสดทั้งหมดเข้าบัญชี)
    document.getElementById('change-btn').addEventListener('click', () => {
        if (cashBalance > 0) {
            accountBalance += cashBalance;
            cashBalance = 0;
            alert('All cash has been moved to the account balance.');
            updateDisplay();
        } else {
            alert('No cash to move.');
        }
    });

    // 5. เรียกใช้ฟังก์ชันอัปเดตการแสดงผลครั้งแรกเมื่อหน้าเว็บโหลดเสร็จ
    updateDisplay();
});