let numbers = [5, 12, 8, 20, 3, 17, 30, 6];

// 1. Sirf EVEN numbers ka new array banao
let evenNumbers =numbers.filter((number)=> number % 2 === 0);

// print evenNumbers

console.log(evenNumbers);
// 2. Sirf 10 se ZYADA numbers ka new array banao
let greaterThanTen =numbers.filter((number)=> number > 10);

// print greaterThanTen
console.log(greaterThanTen);


// 3. Sirf 10 se KAM numbers ka new array banao
let lessThanTen =numbers.filter((number)=> number < 10);

// print lessThanTen
console.log(lessThanTen);


// 4. Original numbers print karo
// Verify karo filter() original array change karta hai ya nahi

console.log(numbers);




// length 4 se jada ho
let names = ["Jyotirmay", "Aman", "Rohit", "Raj", "Alexander"];

let longerThanFour = names.filter((alphabet)=> alphabet.length > 4);

console.log(longerThanFour);
