// Selecting HTML elements
let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// Variables
let currentValue = "0";
let storedValue = null;
let operator = null;
let waitingForNewValue = false;

// Display update function
function updateDisplay() {
    display.value = currentValue;
}

// Enter numbers
function appendNumber(number) {

    if (waitingForNewValue) {
        currentValue = number;
        waitingForNewValue = false;
    }
    else if (currentValue === "0") {
        currentValue = number;
    }
    else {
        currentValue += number;
    }

    updateDisplay();
}

// Enter decimal point
function appendDecimal() {

    if (waitingForNewValue) {
        currentValue = "0";
        waitingForNewValue = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(op) {

    if (storedValue !== null && operator !== null
        && !waitingForNewValue) {
        calculateResult();
    }

    storedValue = Number(currentValue);
    operator = op;
    waitingForNewValue = true;
}

// Calculation function
function calculateResult() {

    let secondValue = Number(currentValue);
    let result;

    switch (operator) {

        case "+":
            result = storedValue + secondValue;
            break;

        case "-":
            result = storedValue - secondValue;
            break;

        case "*":
            result = storedValue * secondValue;
            break;

        case "/":
            if (secondValue === 0) {
                alert("Cannot divide by zero!");
                return false;
            }
            result = storedValue / secondValue;
            break;

        case "%":
            result = storedValue % secondValue;
            break;

        default:
            return false;
    }

    currentValue = String(
        Number(result.toPrecision(12))
    );

    return true;
}

// Calculate and display result
function calculate() {

    if (operator === null || waitingForNewValue) {
        return;
    }

    let first = storedValue;
    let second = Number(currentValue);
    let selectedOperator = operator;

    let expression =
        first + " " + selectedOperator + " " + second;

    if (!calculateResult()) {
        updateDisplay();
        return;
    }

    let result = currentValue;

    // Add calculation to history
    addHistory(expression, result);

    storedValue = null;
    operator = null;
    waitingForNewValue = true;

    updateDisplay();
}

// Add history
function addHistory(expression, result) {

    if (historyList.children.length === 1 &&
        historyList.children[0].textContent ===
        "No calculations yet") {
        historyList.innerHTML = "";
    }

    let item = document.createElement("li");

    item.textContent = expression + " = " + result;

    historyList.prepend(item);
}

// Clear calculator
function clearDisplay() {

    currentValue = "0";
    storedValue = null;
    operator = null;
    waitingForNewValue = false;

    updateDisplay();
}

// Delete last digit
function deleteNumber() {

    if (waitingForNewValue) {
        return;
    }

    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    }
    else {
        currentValue = "0";
    }

    updateDisplay();
}

// Clear history
function clearHistory() {

    historyList.innerHTML =
        "<li>No calculations yet</li>";
}