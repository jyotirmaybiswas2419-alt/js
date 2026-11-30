let user = {
    firstName: "Jyotirmay",
    lastName: "Biswas",
    age: 20,
    
    // 1. Method banao getFullName()
    // return: "Jyotirmay Biswas"
    getFullName:function(){
        return this.firstName + " "+ this.lastName;
    },

    // 2. Method banao isAdult()
    // age >= 18 ho to true
    // warna false
    isAdult() {
        return this.age >= 18;
    },

    introduce(){
        return `Hi, my name is ${this.firstName} ${this.lastName} and I am ${this.age} years old.`;

    }
    
};


// Expected:
console.log(user.getFullName());
// "Jyotirmay Biswas"

console.log(user.isAdult());
// true
console.log(user.introduce());