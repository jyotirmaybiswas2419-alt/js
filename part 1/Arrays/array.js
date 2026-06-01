//Create an array with 3 fruits and print the second fruit to the console:

let fruits = ["apple", "gwava", "banana"]
// console.log(fruits[1]);



//Add "mango" at the end and "pineapple" at the beginning of this array:
fruits.push("mango");
fruits.unshift("pineapple");

//replace "banana" with "kiwi" in the array above

// this is the hard coded methods but if the array changes in the future this will not work

// fruits[3] = "kiwi";

fruits.pop();
fruits.pop();
fruits.push("kiwi");
fruits.push("mango");

// console.log(fruits);

// insert "red" and "blue" at index 1 in this array:

let colors = ["green", "yellow"];
colors.splice(1, -1, "red", "blue");

// console.log(colors);


//extract only the middle 3 elemsts from this array
let items = [1, 2, 3, 4, 5, 6,];
let newitems = items.slice(1, -1);
// console.log(newitems);

//sort this array alphabetically and then reverse it:
let names = ["zara", "arjun", "mira", "bhavya"];
names.sort().reverse();
// console.log(names);

// use .map() to square each number:
let arr = [1, 2, 3, 4];
let newwarr = arr.map(a => a * a);
// console.log(newwarr);

//use .filter to keep number greater then 10;

let arra = [5, 12, 8, 20, 15];
let nrearra = arra.filter((val) => val > 10);
// console.log(nrearra);

// use .reduce to find the sum of all numbers in this array:
let arry = [10, 20, 30, 40, 50];
let total = arry.reduce((acc, val) => acc + val, 0);
console.log(total);