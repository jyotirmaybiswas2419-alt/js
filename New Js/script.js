let numbers = [10, 20, 30, 40, 50];

// 1. reduce() se saare numbers ka SUM nikalo

let total = numbers.reduce((acc ,num)=> acc+num,0);


// print total
console.log(total);

// 2. reduce() se saare numbers ka PRODUCT nikalo
// Expected:
// 10 * 20 * 30 * 40 * 50

let product =numbers.reduce((acc ,num)=> acc * num  ,1);


// print product
console.log(product);

// bonus
let cart = [250, 100, 500, 150];


let cartTotal = cart.reduce((acc, num)=> acc+=num,0);

console.log(cartTotal);
