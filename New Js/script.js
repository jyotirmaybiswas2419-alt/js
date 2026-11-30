let student = {
    name: "Jyotirmay",
    age: 20,
    marks: 85,
    city: "Delhi"
};

// 1. Student ka name print karo
console.log(student.name)

// 2. Marks print karo
console.log(student.marks)


// 3. Age ko 21 karo
student.age = 21;


// 4. Ek new property add karo:
// isPassed = true
student.isPassed = true;

// 5. City ko "Mumbai" karo
student.city = "Mumbai";

// 6. Complete student object print karo
console.log(student);


// bonus
let calculator = {
    a: 10,
    b: 20,

    add: function () {
        return calculator.a + calculator.b;
    }
};

console.log(calculator.add()); // 30