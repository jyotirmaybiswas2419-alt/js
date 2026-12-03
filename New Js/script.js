
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];

// 1. Spread operator se dono arrays merge karo
// Variable: fullStack
const fullStack = [...frontend, ...backend]
console.log(fullStack);
// 2. fullStack ki copy banao aur usmein "TypeScript" add karo
// Original fullStack change nahi hona chahiye
const copyFullstack = [...frontend,"TypeScript", ...backend]
console.log(copyFullstack);

const player = {
    username: "GandaGhora",
    level: 25,
    health: 100
};

// 3. Spread operator se new player object banao
// level: 30
// coins: 500
// Baaki properties same honi chahiye
const newPlayer = {
    ...player,
    level: 30,
    health: 500
}

// 4. Original aur updated player print karo
console.log(player);
console.log(newPlayer);

// bonus
const user = {
    name: "Jyotirmay",
    age: 20
};

const updatedUser = {
    age: 25,
    ...user
};

console.log(updatedUser.age);