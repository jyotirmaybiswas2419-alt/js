
// Task 1 — Countdown

function countdown(n) {
    if (n === 0) return 0;
    console.log(n)
    return countdown(n - 1);
}

countdown(5);
// 5 4 3 2 1


// Task 2 — Sum of natural numbers

function sum(n) {
    if (n === 0) return 0;
    return n + sum(n - 1);
}

console.log(sum(5));  // 15
console.log(sum(10)); // 55
console.log(sum(0));  // 0


// Task 3 — Power calculator

function power(base, exponent) {
    // Recursion se power calculate karo
    if (exponent === 0) return 1;
    return base * power(base,exponent - 1);
}

console.log(power(2, 3));  // 8
console.log(power(5, 2));  // 25
console.log(power(10, 0)); // 1

// bonus
function test(n) {
    if (n === 0) return;

    console.log("Before:", n);

    test(n - 1);

    console.log("After:", n);
}

test(3);