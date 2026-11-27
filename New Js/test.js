let numbers = [-12, -7, -25, -8, -30, -11, -4];

// largest number 
let largest= numbers[0];
for( let i = 0 ; i <numbers.length; i++ ){
    if (numbers[i]>largest){
        largest = numbers[i];
    };
};
console.log(largest);