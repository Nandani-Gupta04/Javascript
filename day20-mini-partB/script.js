//1. Table
let a=Number(prompt("Enter a number: "));
for(let i=1;i<=10;i++){
    let b=a*i;
    console.log(`${a} x ${i} = ${b}`);
}
//Tables grid (nested loops):
//for(let n=1;n<=5;n++){
  //      let row = "";

    //for(let i=1;i<=10;i++){
      //  let j=n*i;
        //    console.log(`${n} x ${i} = ${j}`);

    //}

//}
for(let i = 1; i <= 10; i++) {
    let row = "";

    for(let n = 1; n <= 5; n++) {
        let j = n * i;
        row += String(j).padStart(4, " ");
    }

    console.log(row);
}
//task 3

let height;

while (true) {
    height = Number(prompt("Enter height (1-20):"));

    if (Number.isInteger(height) && height >= 1 && height <= 20) {
        break;
    } else {
        alert("Invalid input! Enter a number between 1 and 20.");
    }
}

// 1. Right Triangle
console.log("Right Triangle:");

for (let i = 1; i <= height; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}

// 2. Inverted Triangle
console.log("Inverted Triangle:");

for (let i = height; i >= 1; i--) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}

// 3. Centered Pyramid
console.log("Centered Pyramid:");

for (let i = 1; i <= height; i++) {
    let pattern = "";

    for (let j = 1; j <= height - i; j++) {
        pattern += " ";
    }

    for (let k = 1; k <= (2 * i - 1); k++) {
        pattern += "*";
    }

    console.log(pattern);
}

//4.Digits

let n = Number(prompt("Enter a positive number:"));
let sum = 0, rev = 0;

while (n > 0) {
    let digit = n % 10;
    sum += digit;
    rev = rev * 10 + digit;
    n = Math.floor(n / 10);
}

console.log("Sum =", sum);
console.log("Reverse =", rev);


//5.Factorial
let fact = 1;

for (let i = 0; i <= 15; i++) {
    if (i > 0) {
        fact *= i;
    }

    console.log(i + "! = " + fact);
}
//6

for (let i = 2; i <= 50; i++) {
    let prime = true;

    for (let j = 2; j < i; j++) {
        if (i % j == 0) {
            prime = false;
            break;
        }
    }

    if (prime) {
        console.log(i);
    }
}

//7 
let result = [];

for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        result.push("FizzBuzz");
    }
    else if (i % 3 === 0) {
        result.push("Fizz");
    }
    else if (i % 5 === 0) {
        result.push("Buzz");
    }
    else {
        result.push(i);
    }
}

console.log(result.join(", "));
//8. Vowels: 

let s = prompt("Enter sentence:");
s = s.trim();

let v = 0, w = 1;

for (let i = 0; i < s.length; i++) {
    if ("aeiouAEIOU".includes(s[i]))
        v++;

    if (s[i] == " ")
        w++;
}

console.log("Vowels =", v);
console.log("Words =", s == "" ? 0 : w);
