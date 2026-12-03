
const colors = ["Red", "Green", "Blue"];

// 1. Array destructuring se teen variables banao:
// firstColor, secondColor, thirdColor
const [firstColor, secondColor, thirdColor] = colors;
// 2. Teeno variables print karo
console.log(firstColor, secondColor, thirdColor);

const player = {
    username: "GandaGhora",
    level: 25,
    health: 100,
    coins: 500
};

// 3. Object destructuring se username aur level extract karo
const{username,level}=player;
// 4. Username aur level print karo
console.log(username,level);

const games = {
    Minecraft: 2000,
    GTA: 1500,
    Forza: 3500
};

// 5. Object.entries() + forEach() + destructuring
// Expected:
// Minecraft: ₹2000
// GTA: ₹1500
// Forza: ₹3500

let something = Object.entries(games).forEach(([gameName, gamePrice]) => {
    console.log(`${gameName}: ₹${gamePrice}`);
});
//bonus  
const numbers = [10, 20, 30, 40];
const [first,second,third,fourth] = numbers;
console.log(second,third);