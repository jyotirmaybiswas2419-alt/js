let games = ["GTA V", "Minecraft", "Forza"];

// 1. Array ke END mein "Cyberpunk" add karo
games.push("Cyberpunk");

// 2. Array ke START mein "RoadCraft" add karo
games.unshift("RoadCraft");


// 3. Last game remove karo aur removed game
//    `removedLast` variable mein store karo
let removedLast = games.pop();
// 4. First game remove karo aur removed game
//    `removedFirst` variable mein store karo
let removedFirst = games.shift();

// 5. Ye teen cheezein print karo:

// Final games array
console.log(games);

// Removed first game
console.log(removedFirst);

// Removed last game
console.log(removedLast);