// Write a function that returns another function
function bharar() {
  let a = 10;

  return function () {
    console.log("Hello World");
    console.log("Value of a is:", a);
  };
}

// Step 1: store the returned function
let newFunction = bharar();

// Step 2: call the returned function
newFunction();
