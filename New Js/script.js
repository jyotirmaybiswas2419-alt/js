
const player = {
    username: "GandaGhora",
    level: 25,
    stats: {
        health: 100,
        damage: 50
    },
    weapons: ["Sword", "Bow"]
};

// 1. Reference copy banao
// Variable: referencePlayer
const referencePlayer = player;
// 2. Spread operator se shallow copy banao
// Variable: shallowPlayer
const shallowPlayer = { ...player };


// 3. structuredClone() se deep copy banao
// Variable: deepPlayer
const deepPlayer = structuredClone(player);


// 4. shallowPlayer ka level 30 karo
// Original level change nahi hona chahiye
shallowPlayer.level = 30;

// 5. shallowPlayer.stats.health ko 80 karo
// Original player ki health check karo
shallowPlayer.stats.health = 80;

// 6. deepPlayer.stats.damage ko 200 karo
// Original player ka damage check karo
deepPlayer.stats.damage = 200;

// 7. deepPlayer.weapons mein "Axe" add karo
// Original weapons array unchanged hona chahiye

deepPlayer.weapons = [...deepPlayer.weapons, "Axe"]
// 8. Saare objects print karo
console.log(player);
console.log(referencePlayer);
console.log(shallowPlayer);
console.log(deepPlayer);


const a = { score: 100 };
const b = { score: 100 };
const c = a;

console.log(a === b);//false kuki ye do alag alag variable me object store he to score comapre nahi ho rha ahe
console.log(a === c);//