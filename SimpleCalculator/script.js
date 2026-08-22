const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function appendNumber(number) {
    if (display.value === "Error") {
        clearCalculator();
    }

    if (waitingForSecondNumber) {
        display.value = number;
        waitingForSecondNumber = false;
    } else if (display.value === "0") {
        display.value = number;
    } else {
        display.value += number;
    }
}

function appendDecimal() {
    if (waitingForSecondNumber) {
        display.value = "0.";
        waitingForSecondNumber = false;
        return;
    }

    if (!display.value.includes(".")) {
        display.value += ".";
    }
}

function chooseOperator(selectedOperator) {
    const currentNumber = parseFloat(display.value);

    if (isNaN(currentNumber)) {
        return;
    }

    if (operator !== null && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = parseFloat(display.value);
    operator = selectedOperator;
    waitingForSecondNumber = true;
}

function calculate() {
    if (operator === null || firstNumber === null) {
        return;
    }

    const secondNumber = parseFloat(display.value);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            result = firstNumber / secondNumber;
            break;

        default:
            return;
    }

    result = Number(result.toFixed(10));

    display.value = result;

    firstNumber = result;
    operator = null;
    waitingForSecondNumber = true;
}

function clearCalculator() {
    display.value = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}