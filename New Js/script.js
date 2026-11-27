let games = [
    "Minecraft",
    "GTA V",
    "Forza",
    "RoadCraft",
    "Cyberpunk"
];

// 1. Check karo "Forza" array mein hai ya nahi
// includes() use karo
console.log(games.includes("Forza"));

// 2. "RoadCraft" ka index find karo
// indexOf() use karo
console.log(games.indexOf("RoadCraft"));


// 3. "Valorant" ka index find karo
// Observe karo kya result aata hai
console.log(games.indexOf("Valorant"));


// 4. slice() use karke:
// ["GTA V", "Forza", "RoadCraft"]
// naya array banao
let newArray = games.slice(1,4)
console.log(newArray);


// 5. Original games array print karo
// Check karo slice() ne original array change kiya ya nahi
console.log(games);



const findGame = (games, gameName) => {
    if(games.includes(gameName)){
        return "Game Found"
    }

     return "Game Not Found"
};


console.log(findGame(games, "Forza"));
// Game Found

console.log(findGame(games, "Valorant"));
// Game Not Found