let scores = [45, 82, 67, 91, 38, 76, 55];

// for...of use karke:
// 1. Saare scores ka sum calculate karo
let total = 0;
for(let score of scores){
    total+= score;
}


// 2. Average calculate karo
let average = total/scores.length;


// 3. Largest score find karo
// Math.max() allowed nahi hai
let largest=scores[0];
for(let score of scores){
    if(score>largest){
        largest = score;
    }
}

// 4. Smallest score find karo
// Math.min() allowed nahi hai
let Smallest=scores[0];
for(let score of scores){
    if(score<Smallest){
        Smallest = score;
    }
}

// 5. Count karo kitne students PASS hain
// Score >= 40 = Pass
let passCount = 0;
for(let score of scores){
    if(score>=40){
        passCount++;
    }
}

// Print:
// Total: ...
console.log(total);
// Average: ...
console.log(average);
// Highest: ...
console.log(largest);
// Lowest: ...
console.log(Smallest);
// Passed Students: ...
console.log(passCount);