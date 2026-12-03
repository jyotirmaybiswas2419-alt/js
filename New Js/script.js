
const numbers = [10, 20, 30, 40, 50, 60];

// 1. Destructuring + rest use karo
// first = 10
// second = 20
// remaining = [30, 40, 50, 60]

const[first,second,...remaining]=numbers;


const player = {
    username: "GandaGhora",
    level: 30,
    health: 100,
    coins: 500
};

// 2. username alag extract karo
// Baaki properties "stats" object mein collect karo
const{username, ...stats} = player;

// 3. sum() function banao jo kisi bhi number of
// arguments accept kare aur unka total return kare.
// Rest parameter + reduce() use karo.
function sum(...number){
    return number.reduce((acc,num)=>acc+num,0)
};

console.log(sum(10, 20));         // 30
console.log(sum(10, 20, 30, 40)); // 100
console.log(sum(5, 10, 15));      // 30
console.log(sum());               // 0


// bonus
function calculateCart(discount, ...prices) {
    let total = prices.reduce((acc, num) => acc + num, 0);

    return total - (total * discount / 100);
}

console.log(calculateCart(10, 100, 200, 300));