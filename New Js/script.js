let player = {
    username: "GandaGhora",
    level: 25,
    health: 100,
    weapon: "Sword"
};

// 1. Dot notation se username print karo
console.log(player.username);

// 2. Bracket notation se weapon print karo
let Sword = "weapon";
console.log(player[Sword]);


// 3. Is variable ko use karke health print karo
let key = "health";
console.log(player[key]);


// IMPORTANT:
// player.health directly use nahi karna.
// `key` variable use karna hai.


// 4. Is variable ke through level ko 30 karo
let property = "level";
player[property]=30;

// Complete player print karo

// bonus
let propertyName = "coins";
let value = 500;

player[propertyName] = value;


console.log(player);