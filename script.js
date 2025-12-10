function addition (firstTerm, secondTerm) {
    return firstTerm+secondTerm
}

function subtraction (firstTerm, secondTerm) {
    return firstTerm-secondTerm
}

function multiplication (multiplier,multiplicand) {
    return multiplier*multiplicand
}

function division (numerator,denominator) {
    return numerator/denominator
}

console.log(addition(1,1))
console.log(multiplication(2,2))
console.log(subtraction(1,1))
console.log(division(2,4))

let firstNumber = ''
let secondNumber = ''
let operator = ''

function operation(firstNumber,secondNumber,operator) {
    switch (operator) {
        case "add":
            return addition(firstNumber,secondNumber)
            
        case "subtract":
            return subtraction(firstNumber,secondNumber)
            
        case "multiply":
            return multiplication(firstNumber,secondNumber)
            
        case "divide":
            return division(firstNumber,secondNumber)
            
    }
}

console.log(operation(2,2,"add"))
console.log(operation(2,2,"subtract"))
console.log(operation(2,2,"multiply"))
console.log(operation(2,2,"divide"))