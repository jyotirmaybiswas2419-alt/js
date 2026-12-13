
const products = [
    { id: 1, name: "Keyboard", price: 2500, rating: 4.2, inStock: true },
    { id: 2, name: "Mouse", price: 1200, rating: 4.8, inStock: false },
    { id: 3, name: "Monitor", price: 15000, rating: 4.5, inStock: true },
    { id: 4, name: "Headphone", price: 3500, rating: 4.1, inStock: true },
    { id: 5, name: "Webcam", price: 2000, rating: 3.8, inStock: false }
];

// 1. Products ko price Low to High sort karo
const lowToHigh = products.toSorted((a,b)=> a.price - b.price);
console.log(lowToHigh);

// 2. Products ko price High to Low sort karo
const highToLow = products.toSorted((a,b)=> b.price - a.price);
console.log(highToLow);

// 3. Highest rating se lowest rating sort karo
const highestRating = products.toSorted((a,b)=> b.rating - a.rating);
console.log(highestRating);

// 4. Name ke according alphabetical order (A-Z)
// mein sort karo
const alphabetical = products.toSorted((a,b)=> a.name.localeCompare(b.name));
console.log(alphabetical);

// 5. Sirf in-stock products select karo
// Aur unko price Low to High sort karo
const inStock = products
    .filter(product => product.inStock)
    .sort((a, b) => a.name.localeCompare(b.name));

console.log(inStock);

// 6. Sabse expensive product ka complete object nikalo
const expensive = products.reduce((acc, product) => 
    product.price > acc.price ? product : acc
);

console.log(expensive);
// 7. Sabse cheap product ka complete object nikalo
const cheap = products.reduce((acc, product) => 
    product.price < acc.price ? product : acc
);

console.log(cheap);

// 8. Original products array print karke verify karo
// ki original array change nahi hua hai
console.log(products);

