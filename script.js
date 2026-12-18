const display = document.getElementById('display');
const history = document.getElementById('history');
let currentInput = '0';
let shouldResetScreen = false;

function updateDisplay() {
    display.value = currentInput;
}

function appendNumber(num) {
    if (currentInput === '0' || currentInput === 'خطأ' || shouldResetScreen) {
        currentInput = (num === '.') ? '0.' : num;
        shouldResetScreen = false;
    } else {
        // منع تكرار الفاصلة العشرية في نفس الرقم
        const parts = currentInput.split(/[\+\-\*\/\%]/);
        const lastPart = parts[parts.length - 1];
        if (num === '.' && lastPart.includes('.')) return;
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === 'خطأ') currentInput = '0';
    shouldResetScreen = false;

    const lastChar = currentInput.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    history.textContent = '';
    shouldResetScreen = false;
    updateDisplay();
}

function deleteLast() {
    if (currentInput === 'خطأ' || shouldResetScreen) {
        clearAll();
        return;
    }
    currentInput = currentInput.slice(0, -1);
    if (currentInput === '' || currentInput === '-') {
        currentInput = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        if (currentInput === 'خطأ') return;
        const expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        const result = Function('"use strict";return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            currentInput = 'خطأ';
        } else {
            history.textContent = currentInput + ' =';
            currentInput = String(Number(result.toFixed(8)));
            shouldResetScreen = true;
        }
    } catch (error) {
        currentInput = 'خطأ';
    }
    updateDisplay();
}

// دعم اختصارات لوحة المفاتيح
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if ((key >= '0' && key <= '9') || key === '.') {
        appendNumber(key);
    } else if (['+', '-', '*', '/', '%'].includes(key)) {
        event.preventDefault();
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearAll();
    }
});
