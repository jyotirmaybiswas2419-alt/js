let numbers = [12, 7, 25, 8, 30, 11, 4];

// 1. for loop se array ke saare numbers print karo
for( let i = 0 ; i <numbers.length; i++ ){
    console.log(numbers[i] );
};

// 2. Sirf EVEN numbers print karo
for( let i = 0 ; i <numbers.length; i++ ){
    if(numbers[i]%2 === 0){
        console.log(numbers[i]);
    }
};

// 3. Saare numbers ka SUM calculate karo
let sum = 0;
for( let i = 0 ; i <numbers.length; i++ ){
    sum = sum + numbers[i];
};

// Final sum print karo
console.log(sum);

// largest number 
let largest= 0;
for( let i = 0 ; i <numbers.length; i++ ){
    if (numbers[i]>largest){
        largest = numbers[i];
    };
};
console.log(largest);