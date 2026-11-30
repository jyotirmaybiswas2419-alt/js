let prices = [100, 250, 80, 500, 120];

// 1. forEach() se saari prices print karo

prices.forEach((price) => { console.log(`${price}`) });
// 2. Har price ke saath index print karo
// Expected format:
// 0: ₹100
// 1: ₹250
// ...
prices.forEach((price, index) => { console.log(`${index}: ${price}`) });


// 3. forEach() use karke saari prices ka total nikalo
let total = 0;
prices.forEach((price) => { 
    total= total + price 
});


// Total print karo
console.log(total);

// 4. Count karo kitni prices 100 se zyada hain
let expensiveCount = 0;
prices.forEach((price) => { if (price > 100) expensiveCount++; });

// Expensive count print 
console.log(expensiveCount);