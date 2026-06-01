function getGrade(score) {
    if (score <= 32) return 'FAil';
    else if (score <= 59) return 'D';
    else if (score <= 69) return 'c';
    else if (score <= 79) return 'b';
    else if (score <= 89) return 'A';
    else if (score <= 100) return 'A+';
    else return 'Invalid Score';
}



// console.log(getGrade(333));

function whileLoop() {
    let i = 0;
    while (i < 20) {
        output(i);
        i++;
    }
    return 'GG';
}
// console.log(whileLoop());

function for2() {
    for (i = 2; i < 22; i += 2) {
        output(i);
    }
}
// for2();

function while2() {
    let i = 1;
    while (i < 16) {
        if (i % 2 == 1) {
            output(i);
        }
        i++;
    }

}
// while2();

function odd3() {
    for (let i = 1; i < 51; i++) {
        if (i % 3 === 0) output(i);
    }
}
// odd3();

function oddeven() {
    let val = prompt("give a number");
    for (let i = 1; i <= val; i++) {
        if (i % 2 === 0) {
            output(`${i} is even`);
        }
        else {
            output(`${i} is odd`);
        }
    }
}
// oddeven();

function counter(){
    let count = 0;

    for(let i = 1; i < 101; i++){
        if(i % 3 === 0 && i % 5 === 0){
            count++;
        }
    }

    return count;
}

// output(counter());
// console.log(counter());



// Helper: prints to a page element when running in a browser, otherwise falls back to console.
function output(msg) {
    if (typeof document !== 'undefined') {
        const outEl = document.getElementById('output');
        if (outEl) {
            outEl.innerHTML += msg + '<br>';
            return;
        }
        document.body.innerHTML += msg + '<br>';
    } else {
        console.log(msg);
    }
}

// pure vs impure functions

// pure function
let yaeh = 0;
function add(num) {
    let yeah = 0;
    console.log(yaeh);
    yaeh += num;
    console.log(yaeh);
}
add(1);
console.log(yaeh);