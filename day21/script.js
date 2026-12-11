
const fruits = ["apple", "banana", "mango", "orange", "grape"];

console.log("First item:", fruits[0]);

console.log("Last item:", fruits[fruits.length - 1]);

console.log("Last using at:", fruits.at(-1));

console.log("Index 10:", fruits[10]);

console.log("Length:", fruits.length);

console.log("Is Array:", Array.isArray(fruits));

console.log("Type:", typeof fruits);

//Task 2: Add and remove

let fruits1 = ["apple", "banana", "mango"];

fruits1[1] = "orange";
console.log("Change:", fruits);

let p = fruits1.push("grape");
console.log("Push:", fruits1);
console.log("Push return:", p);

let po = fruits1.pop();
console.log("Pop:", fruits1);
console.log("Pop return:", po);

let u = fruits1.unshift("kiwi");
console.log("Unshift:", fruits1);
console.log("Unshift return:", u);

let s = fruits1.shift();
console.log("Shift:", fruits1);
console.log("Shift return:", s);
//Task 3

let numbers = [10, 20, 30, 40, 50];


console.log("Slice:", numbers.slice(1, 4));

console.log("Slice -2:", numbers.slice(-2));

console.log("Slice copy:", numbers.slice());

console.log("Removed:", numbers.splice(2, 1));
console.log("After splice 1:", numbers);

numbers.splice(1, 0, 99);
console.log("After splice 2:", numbers);

numbers.splice(0, 2, "a", "b");
console.log("After splice 3:", numbers);
//Task 4

let names = ["Rahul", "Amit", "Priya", "Neha"];

console.log(names.indexOf("Priya"));
console.log(names.indexOf("Rohan"));

console.log(names.includes("Amit"));
console.log(names.includes("Rohan"));


let newName = "Rohan";

if (!names.includes(newName)) {
    names.push(newName);
}

console.log(names);


if (!names.includes(newName)) {
    names.push(newName);
}

console.log(names);
// Task 5

const a = [1, 2, 3];

const b = a;

b.push(4);

console.log("Original a:", a);
console.log("b:", b);


const copy1 = [...a];

copy1.push(5);

console.log("Copy 1:", copy1);
console.log("Original a:", a);


const copy2 = a.slice();

copy2.push(6);

console.log("Copy 2:", copy2);
console.log("Original a:", a);


console.log([1, 2] === [1, 2]);

console.log(a === b);

//Task 6


let colors = "red,green,blue";

let arr = colors.split(",");

console.log("Split:", arr);


let result = arr.join(" - ");

console.log("Join:", result);


let a1 = [1, 2, 3];
let b2 = [4, 5, 6];

let c = a1.concat(b2);

console.log("Concat:", c);


let d = [...a1, ...b2];

console.log("Spread:", d);


let sentence = "I love JavaScript";

let words = sentence.split(" ");

let reverse = words.reverse();

console.log(reverse.join(" "));

// Task 7


let num = [10, 9, 1, 100];

numbers.sort();

console.log("Normal sort:", num);


let arr1 = [10, 9, 1, 100];

arr1.sort((a, b) => a - b);

console.log("Ascending:", arr1);


let arr2 = [10, 9, 1, 100];

arr2.sort((a, b) => b - a);

console.log("Descending:", arr2);


let fruits2 = ["banana", "apple", "Cherry"];

fruits2.sort();

console.log("String sort:", fruits2);

//Task 8

const marks = [72, 45, 88, 91, 33, 67];

let sum = 0;
let highest = marks[0];
let lowest = marks[0];
let passed = [];

for (let i = 0; i < marks.length; i++) {

    sum += marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }

    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    if (marks[i] >= 40) {
        passed.push(marks[i]);
    }
}

let average = sum / marks.length;

console.log("Sum:", sum);
console.log("Average:", average);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Passed:", passed);


for (let i = 0; i < marks.length; i++) {
    console.log("Index:", i, "Mark:", marks[i]);
}


for (let mark of marks) {
    console.log(mark);
}
// Task 9

const scores = [
    [80, 90, 70],
    [60, 75, 85],
    [95, 88, 92]
];


for (let i = 0; i < scores.length; i++) {
    console.log("Student:", i + 1, scores[i]);
}


for (let i = 0; i < scores.length; i++) {

    let total = 0;

    for (let j = 0; j < scores[i].length; j++) {
        total += scores[i][j];
    }

    console.log("Student", i + 1, "Total:", total);
}


for (let j = 0; j < 3; j++) {

    let total1 = 0;

    for (let i = 0; i < scores.length; i++) {
        total1 += scores[i][j];
    }

    console.log("Subject", j + 1, "Average:", total1 / 3);
}

// Highest mark with row and column

let highest1 = scores[0][0];
let row = 0;
let col = 0;

for (let i = 0; i < scores.length; i++) {

    for (let j = 0; j < scores[i].length; j++) {

        if (scores[i][j] > highest1) {
            highest = scores[i][j];
            row = i;
            col = j;
        }
    }
}

console.log("Highest:", highest1);
console.log("Row:", row + 1);
console.log("Column:", col + 1);
// Task 10


const [first, second, ...rest] = [1, 2, 3, 4, 5];

console.log("First:", first);
console.log("Second:", second);
console.log("Rest:", rest);


let a2 = 10;
let b1 = 20;

console.log("Before swap:", a2, b2);

[a2, b1] = [b1, a2];

console.log("After swap:", a, b);
 //Task 10
 // Mistake 1: length is a property, not a method
 // Mistake 2: Index 4 does not exist
 // Mistake 3: sort() sorts as strings by default
