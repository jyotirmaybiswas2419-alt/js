let numbers = [2, 5, 10, 20, 50];

// 1. map() use karke har number ko DOUBLE karo
// Expected:
// [4, 10, 20, 40, 100]

let doubled = numbers.map((double)=> double *2);


// doubled print karo
console.log(doubled);


// 2. Har number ka SQUARE naya array mein banao
// Expected:
// [4, 25, 100, 400, 2500]

let squared = numbers.map((square)=>square*square);

// squared print karo
console.log(squared);


// 3. Har number mein 10 add karo
// Expected:
// [12, 15, 20, 30, 60]

let plusTen = numbers.map((plus)=>plus+10);;


// plusTen print karo
console.log(plusTen);


// 4. Original numbers array print karo
// Check karo map() ne original array change kiya ya nahi
console.log(numbers);


// upperCase karna he 
let names = ["jyotirmay", "aman", "rohit"];

let upperCase = names.map((name)=> name.toUpperCase());
console.log(upperCase);