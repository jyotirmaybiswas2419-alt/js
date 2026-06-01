// Sum all numbers using rest parameter (beginner version)
function sum(...nums) {
  let total = 0; // start from 0

  // go through each number one by one
  for (let i = 0; i < nums.length; i++) {
    total = total + nums[i];
  }

  return total;
}

console.log(sum(5, 4, 3)); // 12
console.log(sum(10, 20));  // 30
