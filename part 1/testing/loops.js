// for loop
for (let i = 1; i < 32; i++) {
    // console.log(i);
}

// while loop
// let i = 1;
// while (i < 32) {
//     console.log(i);
//     i++;
// }


// let val = prompt("give a number");
// for (let i = 1; i <= val; i++) {
//     if (i % 2 === 0) {
//         console.log(`${i} is even`);
//     }
//     else {
//         console.log(`${i} is odd`);
//     }
// }


let val = prompt("give a number");
let i = 1;
while (i <= val) {
    if (i % 2 === 0) {
        console.log(`${i} is even`);
    }
    else {
        console.log(`${i} is odd`);
    }
    i++;
}