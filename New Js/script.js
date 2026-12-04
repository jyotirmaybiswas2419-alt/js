
const products = [
    { id: 1, name: "Keyboard", price: 2500, inStock: true },
    { id: 2, name: "Mouse", price: 1200, inStock: false },
    { id: 3, name: "Monitor", price: 15000, inStock: true },
    { id: 4, name: "Headphone", price: 3500, inStock: true },
    { id: 5, name: "Webcam", price: 2000, inStock: false }
];

// 1. Sirf product names ka array banao
const names = products.map((product)=> product.name);
console.log(names);
// 2. Sirf inStock products ka array banao
const inStock = products.filter((product)=> product.inStock );
console.log(inStock);
// 3. Sirf 2000 se zyada price wale products select karo
const prices = products.filter((product)=> product.price >2000 );
console.log(prices);
// 4. Saare products ki total price nikalo
const total = products.reduce((acc,product)=> product.price +acc,0 );
console.log(`Total Price : ${total}`);

// 5. Sirf inStock products ki total price nikalo
const inStockTotal = products.filter((product)=>product.inStock)
    .reduce((acc,product)=> product.price +acc,0 );

console.log(`Total Price of instock products : ${inStockTotal}`);
// 6. Har product par 10% discount lagao
// Naya array of objects return hona chahiye
// Baaki properties same rehni chahiye
// Original products array change nahi hona chahiye

const discount = 10;

const newProducts = products.map((product) => ({
    ...product,
    price: product.price - (product.price * discount) / 100
}));

console.log(newProducts);

// bonus
const newDiscount = 20;
const finalTotal = products
    .filter((product)=>product.inStock)
    .map((product)=>product.price - (product.price * newDiscount) / 100)
    .reduce((acc,price)=>acc+price,0);
console.log(finalTotal);

