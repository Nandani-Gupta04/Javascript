//Task 1: Create an object
const student={
    name:"Asha",
    age:20,
    city:"Vapi",
    isStudent:true,
    skills:["HTML","C","C++"],
    address:{city:"Surat",pincode:123456},
    "favourite color":"black",
};
console.log(student.name);
console.log(student["age"]);
console.log(student.skills[2]);
console.log(student);
console.log(typeof student);

//Task 2: Bracket notation
console.log(student["name"]);
const key="age";
console.log(student[key]);
console.log(student.key);
console.log(student.email);

//Task 3: Add, change and delete


// Add email
student.email = "asha@gmail.com";

// Change age
student.age = 21;
student.age += 1;

// Delete city
delete student["city"];

console.log(student["email"]);
console.log(student.age);
console.log(student.city);

console.log(Object.hasOwn(student, "city"));
//student = {};
//Assignment to constant variable.

//Task 4: Nested data and optional chaining
console.log(student.address.city);
console.log(student.skills[1]);
//console.log(student.job.title);Cannot read properties of undefined (reading 'title')
console.log(student.job?.title);//undefined
console.log(student.job?.title?? "No job");

//Task 5: keys, values and entries

const product={
    name:"Laptop",
    price:55000, stock: 12, category: "Electronics"
}
console.log(Object.keys);
console.log(Object.values);
console.log(Object.entries);

for(const pro in product){
    console.log(product[pro]);
    
}
//Task 6: Array of objects
const students = [
    { name: "Asha", marks: 85 },
    { name: "Rahul", marks: 92 },
    { name: "Priya", marks: 78 },
    { name: "Amit", marks: 95 }
];

for (let student of students) {
    console.log(student.name);
}

let topper = students[0];

for (let student of students) {
    if (student.marks > topper.marks) {
        topper = student;
    }
}

console.log("Topper:", topper);

students.push({ name: "Neha", marks: 88 });

console.log("After adding student:");
console.table(students);

let index = students.findIndex(student => student.name === "Priya");

if (index !== -1) {
    students.splice(index, 1);
}

console.log("After removing student:");
console.table(students);

//Task 7: Sorting objects
const sortedByMarks = [...students];

sortedByMarks.sort((a, b) => b.marks - a.marks);

console.log("Sorted by marks:");
console.table(sortedByMarks);

const sortedByName = [...students];

sortedByName.sort((a, b) => a.name.localeCompare(b.name));

console.log("Sorted by name:");
console.table(sortedByName);

console.log("Original array:");
console.table(students);

//Task 8: Copying and merging
const a = { x: 1 }; const b = a; 
b.x = 2; 
console.log(a.x);
const c={...a};
c.x=99;
console.log(a.x);
const older={...student,age:student.age+1};
console.log({x:1}==={x:1});


//Task 9:  JSON
const text=JSON.stringify(student);
console.log(text);
console.log(JSON.stringify(student,null,2));
const back=JSON.parse(text);
console.log(back.name);

//Task 10: Word counter
const text = "apple banana apple mango banana apple";

const words = text.split(" ");

const counts = {};

for (let word of words) {
    counts[word] = (counts[word] || 0) + 1;
}

console.log("Word counts:", counts);

let maxCount = 0;
let mostFrequent = "";

for (let word in counts) {
    if (counts[word] > maxCount) {
        maxCount = counts[word];
        mostFrequent = word;
    }
}

console.log("Most frequent word:", mostFrequent);
console.log("Count:", maxCount);