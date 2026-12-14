
function calculate(a, b, operation) {
    return operation(a, b);
}

// 1. add function banao
function add(a, b) {
    return a + b;
};
// 2. subtract function banao
function subtract(a, b) {
    return a - b;
};
// 3. multiply function banao
function multiply(a, b) {
    return a * b;
};
// 4. divide function banao
// Division by zero handle karo
function divide(a, b) {
    if(b===0){
        return"Not divisible"
    }
    return a / b;
};

console.log(calculate(20, 10, add));      // 30
console.log(calculate(20, 10, subtract)); // 10
console.log(calculate(20, 10, multiply)); // 200
console.log(calculate(20, 10, divide));   // 2

// 5. Separate function banaye bina arrow callback
// use karke remainder nikalo
function remainder(a, b) {
    if(b===0){
        return"Not divisible"
    }
    return a % b;
};
// Expected: 2
// 20 % 3

console.log(calculate(20, 3, remainder));   // 2




function customMap(array, callback) {
    // 1. Empty result array banao
    const result = [];
    // 2. for...of loop se array traverse karo
    for (const number of array) {
        const newValue = callback(number);
        result.push(newValue);
    }
    return result;
    
}

const numbers = [1, 2, 3, 4, 5];

console.log(customMap(numbers, num => num * 2));
// [2, 4, 6, 8, 10]

console.log(customMap(numbers, num => num * num));
// [1, 4, 9, 16, 25]

console.log(customMap(numbers, num => num + 10));
// [11, 12, 13, 14, 15]
