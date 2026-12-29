// Task 1:
// getElementById() se name select aur print karo.
const name = document.getElementById("name");
// Task 2:
// querySelector() se role select aur print karo.
const role = document.querySelector("#role");

// Task 3:
// getElementsByClassName() se saare skills select karo.
const skills = document.getElementsByClassName("skill");

// Task 4:
// Total skills ki length print karo.
console.log(skills.length);

// Task 5:
// Indexing se JavaScript wala paragraph print karo.
console.log(skills[2]);
// Task 6:
// getElementsByTagName() se saare buttons select karo.
const btn =document.getElementsByTagName("button");
// Task 7:
// querySelector() se first skill select aur print karo.
const firstSkill =document.querySelector(".skill");
console.log(firstSkill);
// Task 8:
// querySelectorAll() se saare skills select karo.
const allSkills =document.querySelectorAll(".skill");

// Task 9:
// forEach() se saare skill elements individually print karo.
allSkills.forEach((skill,id)=>{
    console.log(id,skill)
})
// Task 10:
// Ek non-existing ID select karke result print karo.
const nonExisting = document.getElementById("XYZ");
console.log(nonExisting);
// BONUS 1:
// Last skill ko bina hardcoded index ke select karo.
console.log(skills[skills.length-1])
// BONUS 2:
// forEach() se saare buttons index ke saath print karo.
const btns =document.querySelectorAll("button");

btns.forEach((btn,id)=>{
    console.log(id,btn)
})