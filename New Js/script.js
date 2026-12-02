let game = {
    name: "Minecraft",
    price: 2000,
    rating: 9,
    installed: true
};

// 1. for...in use karke sirf KEYS print karo
// Expected:
// name
// price
// rating
// installed

for(let key in game){
    console.log(key);
};


// 2. for...in use karke sirf VALUES print karo
// Expected:
// Minecraft
// 2000
// 9
// true
for(let key in game){
    console.log(game[key]);
};

// 3. Key + value ek saath print karo
// Expected:
// name: Minecraft
// price: 2000
// rating: 9
// installed: true

for(let key in game){
    console.log(`${key}: ${game[key]} `);
};


// Isi object mein sirf number-type values ka total nikalo.
let total= 0;
for(let key in game){
    if(typeof game[key] === "number"){
        total+=game[key];
    }
};
console.log(total);
