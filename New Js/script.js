
function createCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    }
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3


// Task 2 — Dynamic multiplier

function createMultiplier(multiplier) {
    return function (num) {
        return num * multiplier;
        // aur number * multiplier return kare
    }
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(10)); // 20
console.log(double(5));  // 10
console.log(triple(10)); // 30
console.log(triple(5));  // 15


// bonus

function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            if (!Number.isFinite(amount) || amount <= 0) {
                return "Invalid Amount";
            }
            return balance += amount;
        },

        withdraw(amount) {
            if (!Number.isFinite(amount) || amount <= 0) {
                return "Invalid Amount";
            }
            if (amount > balance) {
                return "Insufficient Balance";
            }

            return balance -= amount
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(1000);

account.deposit(500);
console.log(account.getBalance()); // 1500

account.withdraw(300);
console.log(account.getBalance()); // 1200

account.withdraw(2000); // Insufficient Balance

console.log(account.balance); // undefined
