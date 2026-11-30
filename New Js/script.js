let prices = [100, 250, 80, 500, 120, 50, 300];


let total=prices
// Step 1:
// Sirf prices >= 100 select karo
// filter()
    .filter((number)=> number>=100)
    // Step 2:
    // Har selected price par 20% discount lagao
    // map()
    .map((number)=>number - (number*20 /100) )
    // Step 3:
    // Discount ke baad sabka TOTAL nikalo
    // reduce()
    .reduce((acc, num)=> acc + num,0)
;

// Final total print karo
console.log(total);