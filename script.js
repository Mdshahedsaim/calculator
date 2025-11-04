// Variables
let currentInput = '0';
let previousInput = '';
let operation = null;

// Get display elements
const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');

// Update display function
function updateDisplay() {
    currentDisplay.textContent = currentInput;
    if (operation && previousInput) {
        previousDisplay.textContent = `${previousInput} ${getOperatorSymbol(operation)}`;
    } else {
        previousDisplay.textContent = '';
    }
}

// Get operator symbol
function getOperatorSymbol(op) {
    const symbols = {'+': '+', '-': '−', '*': '×', '/': '÷'};
    return symbols[op] || op;
}

// Append number to display
function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) return;
    
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

// Append operator
function appendOperator(op) {
    if (operation && previousInput && currentInput !== '0') {
        calculate();
    }
    
    operation = op;
    previousInput = currentInput;
    currentInput = '0';
    updateDisplay();
}

// Calculate result
function calculate() {
    if (!operation || !previousInput) return;
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;

    switch(operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentInput = 'Error';
                previousInput = '';
                operation = null;
                updateDisplay();
                setTimeout(() => {
                    clearAll();
                }, 1500);
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = Number.isInteger(result) ? result.toString() : result.toFixed(8).replace(/\.?0+$/, '');
    operation = null;
    previousInput = '';
    updateDisplay();
}

// Clear all
function clearAll() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    updateDisplay();
}

// Delete last digit
function deleteDigit() {
    if (currentInput.length === 1) {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Escape') clearAll();
    if (e.key === 'Backspace') deleteDigit();
});

