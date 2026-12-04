
const products = [
    { id: 1, name: "Keyboard", price: 2500, inStock: true },
    { id: 2, name: "Mouse", price: 1200, inStock: false },
    { id: 3, name: "Monitor", price: 15000, inStock: true },
    { id: 4, name: "Headphone", price: 3500, inStock: true },
    { id: 5, name: "Webcam", price: 2000, inStock: false }
];

// 1. find() use karke id 3 wala product nikalo
const thirdId = products.find((product)=> product.id == 3);
console.log(thirdId);
// 2. Pehla out-of-stock product find karo
const outOfStock = products.find((product)=>product.inStock === false);
console.log(outOfStock);

// 3. Webcam ka index nikalo
// findIndex()
const Webcam = products.findIndex((product)=>product.name === "Webcam");
console.log(Webcam);


// 4. Check karo kya koi product ₹10000 se expensive hai
// some()
const expensive = products.some((product)=>product.price > 10000);
console.log(expensive);


// 5. Check karo kya saare products in stock hain
// every()
const everyItemInStock = products.every((product)=>product.inStock );
console.log(everyItemInStock);


// 6. Check karo kya saare products ki price 0 se zyada hai
// every()
const greaterThanZero = products.every((product)=>product.price > 0 );
console.log(greaterThanZero);

// 7. Check karo kya koi product out of stock hai
// some()

const outOfStockProduct = products.some((product)=>product.inStock !== "false");
console.log(outOfStockProduct);




function searchProduct(id) {
    return products.find((search) => search.id === id) 
        ?? "Product Not Found";
}

console.log(searchProduct(3));
console.log(searchProduct(99));
