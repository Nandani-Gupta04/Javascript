//Task 1
function square(n){
	return n*n;
}
function isEven(n){
	return n%2===0;
}
function greet(name){
	return "Hello, " + name + "!";
}
console.log(square(8));
console.log(square(2));
console.log(square(5));
console.log(square(7));

console.log(isEven(2));
console.log(isEven(5));
console.log(isEven(10));

console.log(greet("Asha"));
console.log(greet("Rahul"));
console.log(greet("John"));

//Task 2 return vs console.log
function addPrint(a,b){
    console.log(a+b);
}
function addReturn(a,b){
    return a + b;
}
const x = addPrint(2, 3);
console.log("Value of x:", x);

console.log(addReturn(2, 3) * 10);
//Task 3

function greet1(name = "Neha") {
    return "Hello " + name;
}
console.log(greet1());
console.log(greet1("Asha"));
console.log(greet1("Rahul", "Sharma"));

function sum(...numbers) {
    let total = 0;

    for (let i of numbers) {
        total = total + i;
    }

    return total;
}

function average(...numbers) {
    if (numbers.length === 0) {
        return 0;
    }

    return sum(...numbers) / numbers.length;
}

console.log(sum(1, 2, 3, 4));
console.log(average(1, 2, 3, 4));
console.log(average());

// Task 4:Function expressions and arrow functions
const square1=function(n){
    return n * n;
}
console.log(square1(3));
const square2=(n1)=>n1*n1;
console.log(square2(8));
const double = n => n * 2;

const isAdult = age => age >= 18;

const fullName = (first, last) => first + " " + last;

const makeUser = (name, age) => ({ name: name, age: age });

console.log(double(5));
console.log(isAdult(20));
console.log(isAdult(15));
console.log(fullName("Asha", "Patel"));
console.log(makeUser("Rahul", 22));

//Task 5: Scope
let globalvar="I am global";
function test(){
    let localvar="I am local";
    console.log(globalvar);
    console.log(localvar);
}
test();
if (true) {
    let secret = 42;//not print
}
if (true) {
    var number = 100;
}

console.log(number);
let name = "Global Name";

function showName() {
    let name = "Local Name";

    console.log(name);
}

showName();
console.log(name);
//Task 6: Hoisting
sayHello();

function sayHello() {
    console.log("Hello!");
}
const double1 = (n) => n * 2;

console.log(double1(5));
var f = function() {
    return "Function expression";
};

console.log(f());

//Task 7: Small utility functions

// 1. getGrade()

function getGrade(percentage) {
    if (percentage >= 90) return "A";
    if (percentage >= 75) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 40) return "D";
    return "F";
}

console.log(getGrade(95));
console.log(getGrade(89.99));
console.log(getGrade(30));

console.assert(getGrade(95) === "A");
console.assert(getGrade(89.99) === "B");


// 2. calculateTotal()

function calculateTotal(marksArray) {
    let total = 0;

    for (let mark of marksArray) {
        total += mark;
    }

    return total;
}

console.log(calculateTotal([10, 20, 30]));
console.log(calculateTotal([50, 60, 70]));
console.log(calculateTotal([]));

console.assert(calculateTotal([10, 20]) === 30);
console.assert(calculateTotal([]) === 0);


// 3. isPalindrome()

function isPalindrome(text) {
    let cleaned = text.toLowerCase();

    return cleaned === cleaned.split("").reverse().join("");
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("Level"));
console.log(isPalindrome("hello"));

console.assert(isPalindrome("madam") === true);
console.assert(isPalindrome("Level") === true);


// 4. isPrime()

function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(1));

console.assert(isPrime(7) === true);
console.assert(isPrime(1) === false);


// 5. factorial()

function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        return null;
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5));
console.log(factorial(0));
console.log(factorial(3));

console.assert(factorial(5) === 120);
console.assert(factorial(0) === 1);


// 6. capitalize()

function capitalize(text) {
    if (text.length === 0) return "";

    return text[0].toUpperCase() + text.slice(1);
}

console.log(capitalize("hello"));
console.log(capitalize("javascript"));
console.log(capitalize(""));

console.assert(capitalize("hello") === "Hello");
console.assert(capitalize("") === "");


// 7. fizzBuzz()

function fizzBuzz(n) {
    if (n % 15 === 0) return "FizzBuzz";
    if (n % 3 === 0) return "Fizz";
    if (n % 5 === 0) return "Buzz";

    return String(n);
}

console.log(fizzBuzz(3));
console.log(fizzBuzz(5));
console.log(fizzBuzz(15));

console.assert(fizzBuzz(3) === "Fizz");
console.assert(fizzBuzz(15) === "FizzBuzz");

//Task 8: Callbacks and array methods
const marks1 = [72, 45, 88, 91, 33, 67];
marks1.forEach((mark, index) => {
    console.log("Index:", index, "Mark:", mark);
});
const updatedMarks = marks1.map(mark => {
    return Math.min(mark + 5, 100);
});
console.log("Updated Marks:", updatedMarks);
const filteredMarks = marks1.filter(mark => mark >= 40);
console.log("Filtered Marks:", filteredMarks);

const firstMark = marks1.find(mark => mark > 80);
console.log("First Mark:", firstMark);

const firstIndex = marks1.findIndex(mark => mark > 80);
console.log("First Index:", firstIndex);

const below35 = marks1.some(mark => mark < 35);
console.log("Below 35:", below35);

const allAbove35 = marks1.every(mark => mark >= 35);
console.log("All Above 35:", allAbove35);

//Task 9: Array methods with objects

const students = [
    { name: "Asha", marks: 85 },
    { name: "Rahul", marks: 45 },
    { name: "Priya", marks: 92 },
    { name: "Amit", marks: 60 },
    { name: "Neha", marks: 35 }
];

// 1. Get all student names
const names = students.map(student => student.name);
console.log("Names:", names);

// 2. Get names of students with 50 or more marks
const passed = students
    .filter(student => student.marks >= 50)
    .map(student => student.name)
    .join(", ");

console.log("Passed Students:", passed);

// 3. Find student by name
const found = students.find(student => student.name === "Priya");
console.log("Found Student:", found);

// 4. Calculate average marks
const total = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

const avg = total / students.length;
console.log("Average Marks:", avg);

// 5. Sort from highest to lowest
const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

console.log("Sorted Students:", sortedStudents);

// 6. Print original array
console.log("Original Students:", students);

//Task 10: Functions as values
function double2(n) {
    return n * 2;
}

function square3(n) {
    return n * n;
}

function applyTwice(fn, value) {
    return fn(fn(value));
}

console.log(applyTwice(double2, 5));
console.log(applyTwice(square3, 3));

function repeat(times, action) {
    for (let i = 1; i <= times; i++) {
        action(i);
    }
}

repeat(3, function(i) {
    console.log("Round " + i);
});