let count = 0;

// 1. Heading aur teeno buttons select karo.
const Decrease = document.querySelector("#decrease");
const Reset = document.querySelector("#reset");
const Increase = document.querySelector("#increase");
// 2. Increase click par count 1 badhao.
Increase.addEventListener("click",()=>{count++})
// 3. Decrease click par count 1 ghatao.
Decrease.addEventListener("click",()=>{count--})

// 4. Reset click par count 0 karo.
Reset.addEventListener("click",()=>{count=0})

// 5. Reusable updateUI() banao jo heading mein current count dikhaye.
// Har action ke baad updateUI() call karo.

// Bonus: positive = green, negative = red, zero = black.
