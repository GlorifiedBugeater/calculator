function add(a, b) { return a + b }
function subtract(a, b) { return a - b }
function multiply(a, b) { return a * b }
function divide(a, b) {
    if (b === 0) return "Nice try 🤨"
    return a / b
}

function operate(op, a, b) {
    a = Number(a)
    b = Number(b)

    switch (op) {
        case "add": return add(a, b)
        case "subtract": return subtract(a, b)
        case "multiply": return multiply(a, b)
        case "divide": return divide(a, b)
    }
}


let firstNumber = ""
let secondNumber = ""
let operator = ""
let resultShown = false
let lastWasOperator = false


const display = document.querySelector("#display h3")
const numberButtons = document.querySelectorAll(".nummberButton")
const operatorButtons = document.querySelectorAll(".operationButton")
const equalsBtn = document.getElementById("equals")
const clearBtn = document.getElementById("clearButton")
const dotBtn = document.getElementById("dot")


function updateDisplay(value) {
    display.textContent = value
}


numberButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        if (resultShown) {
            firstNumber = ""
            resultShown = false
        }

        lastWasOperator = false

        if (operator === "") {
            firstNumber += btn.textContent
            updateDisplay(firstNumber)
        } else {
            secondNumber += btn.textContent
            updateDisplay(secondNumber)
        }
    })
})


dotBtn.addEventListener("click", () => {
    let target = operator === "" ? firstNumber : secondNumber

    if (target.includes(".")) return

    if (operator === "") {
        firstNumber += firstNumber === "" ? "0." : "."
        updateDisplay(firstNumber)
    } else {
        secondNumber += secondNumber === "" ? "0." : "."
        updateDisplay(secondNumber)
    }
})


operatorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const newOperator = btn.id

        if (firstNumber === "") return

        if (secondNumber !== "") {
            const result = operate(operator, firstNumber, secondNumber)
            const rounded = Math.round(result * 100000) / 100000

            firstNumber = rounded.toString()
            secondNumber = ""
            updateDisplay(firstNumber)
        }

        if (lastWasOperator) {
            operator = newOperator
            return
        }

        operator = newOperator
        lastWasOperator = true
        resultShown = false
    })
})

equalsBtn.addEventListener("click", () => {
    if (firstNumber === "" || secondNumber === "" || operator === "") return

    const result = operate(operator, firstNumber, secondNumber)

    if (typeof result === "string") {
        updateDisplay(result)
        reset()
        return
    }

    const rounded = Math.round(result * 100000) / 100000
    updateDisplay(rounded)

    firstNumber = rounded.toString()
    secondNumber = ""
    operator = ""
    resultShown = true
})

clearBtn.addEventListener("click", reset)

function reset() {
    firstNumber = ""
    secondNumber = ""
    operator = ""
    resultShown = false
    lastWasOperator = false
    updateDisplay("0")
}

updateDisplay("0")