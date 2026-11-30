let numbers = [5, 12, 8, 20, 3, 17, 30, 6];

// Step 1:
// Sirf EVEN numbers filter karo

let evenNumbers =numbers.filter((number)=> number % 2 === 0);


// Step 2:
// evenNumbers ke har number ko DOUBLE karo

let doubledEvenNumbers = evenNumbers.map((number)=> number*2 )


// Print result
// Expected:
// [24, 16, 40, 60, 12]
console.log(doubledEvenNumbers);


// method chaing 
let result = numbers
    .filter((number)=> number % 2 === 0)
    .map((number)=> number*2);

console.log(result);


// Bonus

let prices = [100, 250, 80, 500, 120, 50];

let discounted = prices
    .filter((price)=> price > 100)
    .map((price)=> price - (price * 10 / 100));
console.log(discounted);