// Create a closure counter function
function createCounter() {
  let count = 0; // private variable

  return function counter() {
    count++;
    return count;
  }

   
}

let myCounter = createCounter();
console.log(myCounter()); // 1
console.log(myCounter()); // 2
