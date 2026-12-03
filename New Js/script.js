
const inventory = {
    sword: 1500,
    shield: 800,
    potion: 150,
    armor: 2500,
    bow: 1200
};

// 1. Saare item names ka array banao
// Object.keys()
console.log(Object.keys(inventory));

// 2. Saari prices ka array banao
// Object.values()
console.log(Object.values(inventory));


// 3. Inventory ki total value nikalo
// Object.values() + reduce()
let values= Object.values(inventory);
let totalValue = values.reduce((acc,num)=> acc+num);

console.log(totalValue);


// 4. Sirf 1000 se zyada prices ka array banao
// Object.values() + filter()
let greaterThen1000 =  Object.values(inventory).filter(value => value > 1000 );
console.log(greaterThen1000);

// 5. Saare item names uppercase mein convert karo
// Object.keys() + map()

let names = Object.keys(inventory).map((name => name.toUpperCase()));
console.log(names);

// bonus
Object.entries(inventory).forEach((item) => {
    console.log(item);
});