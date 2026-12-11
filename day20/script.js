// 1. Print numbers 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2. Print numbers 10 down to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// 3. Print even numbers from 2 to 20
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

// 4. Multiples of 5 up to 50
for (let i = 5; i <= 50; i += 5) {
    console.log(i);
}
//Sum, average and factorial
//1.sum
let sum=0;
for(let i=1;i<=100;i++){
    sum=sum+i;
}
    console.log("Sum is ",sum);

//2.Average
let total=0;
for(let i=2;i<=100;i=i+2){
    total=total+i;
}
let avg=total/100;
console.log("Average: ",avg);
//3. Factorial
let fact=1;
for(let i=1;i<=10;i++){
    fact=fact*i;
}
console.log(fact);
//Task 3
// 1. Double n until it exceeds 1000
let n = 1;
let count = 0;

while (n <= 1000) {
    console.log(n);
    count++;
    n *= 2;
}

console.log("Values printed:", count);

// 2. Count digits of 98765
let num = 98765;
let digits = 0;

while (num > 0) {
    num = Math.floor(num / 10);
    digits++;
}

console.log("Number of digits:", digits);
//Task 4: do...while menu
let choice;

do {
    choice = prompt(
        "1 = Say Hello\n" +
        "2 = Random Number\n" +
        "3 = Exit"
    );

    if (choice === null) {
        console.log("Menu cancelled.");
        break;
    }

    switch (Number(choice)) {
        case 1:
            alert("Hello!");
            break;

        case 2:
            let random = Math.floor(Math.random() * 100) + 1;
            alert("Random number: " + random);
            break;

        case 3:
            alert("Goodbye!");
            break;

        default:
            alert("Invalid option! Please choose 1, 2 or 3.");
    }

} while (Number(choice) !== 3);
//Task 5: break and continue
//(a) Skip multiples of 3
for (let i = 1; i <= 20; i++) {

    if (i % 3 === 0) {
        continue;
    }

    console.log(i);
}
//(b) First number divisible by both 7 and 9
for (let i = 1; i <= 100; i++) {

    if (i % 7 === 0 && i % 9 === 0) {
        console.log("Found:", i);
        break;
    }
}
//Task 6: Nested loops
// (a) 5x5 Multiplication Grid

for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= 5; j++) {
        row += (i * j) + "\t";
    }

    console.log(row);
}


// (b) Right Triangle

for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}


// (c) Inverted Triangle

for (let i = 5; i >= 1; i--) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}
//Task 7
// (a) Reverse a string using a loop

let str = "Hello";
let reverse = "";

for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
}

console.log("Reverse:", reverse);


// (b) Count vowels in "Hello World"

let text = "Hello World";
let count1 = 0;

for (let i = 0; i < text.length; i++) {

    let ch = text[i].toLowerCase();

    if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
        count++;
    }
}

console.log("Total vowels:", count1);


// (c) Check palindrome

let words = ["madam", "level", "hello", "Madam"];

for (let word of words) {

    let lower = word.toLowerCase();
    let rev = "";

    for (let i = lower.length - 1; i >= 0; i--) {
        rev += lower[i];
    }

    if (lower == rev) {
        console.log(word, "is Palindrome");
    } else {
        console.log(word, "is Not Palindrome");
    }
}
//Task 8
let invalidCount = 0;

while (true) {

    let input = prompt("Enter a number between 1 and 10:");

    if (input === null) {
        console.log("User cancelled.");
        break;
    }

    if (input.trim() === "") {
        console.log("Error: Input is empty.");
        invalidCount++;
        continue;
    }

    let num = Number(input);

    if (isNaN(num)) {
        console.log("Error: Please enter a valid number.");
        invalidCount++;
        continue;
    }

    if (num < 1 || num > 10) {
        console.log("Error: Number must be between 1 and 10.");
        invalidCount++;
        continue;
    }

    console.log("Valid number:", num);
    break;
}

console.log("Total invalid attempts:", invalidCount);
//Task 9
// (a) Sum of digits of 4823

let num1 = 4823;
let sum1 = 0;

while (num1 > 0) {

    let digit = num1 % 10;
    sum1 += digit;

    num1 = Math.floor(num1 / 10);
}

console.log("Sum of digits:", sum1);


// (b) Reverse number 12345

let number = 12345;
let rev = 0;

while (number > 0) {

    let digit = number % 10;

    rev = rev * 10 + digit;

    number = Math.floor(number / 10);
}

console.log("Reversed number:", rev);


// (c) Check prime numbers

let numbers = [17, 18, 29, 1];

for (let n of numbers) {

    let isPrime = true;

    if (n <= 1) {
        isPrime = false;
    } else {

        for (let i = 2; i <= Math.sqrt(n); i++) {

            if (n % i == 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        console.log(n, "is Prime");
    } else {
        console.log(n, "is Not Prime");
    }
}
