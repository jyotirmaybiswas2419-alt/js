// Write a discount calculator (HOF style)
function discountCalculator(discount) {
    return function (price) {
        return price - (price * discount) / 100;
    }
}

let applyDiscount = discountCalculator(20); // 20% discount

console.log(applyDiscount(100)); // 80