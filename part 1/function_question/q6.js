// Create a pure function to add tax
function addTax(price, taxRate) {
  return price + (price * taxRate) / 100;
}

console.log(addTax(100, 10)); // 110
console.log(addTax(250, 8));  // 270