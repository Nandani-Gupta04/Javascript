console.log("======= Student Profile ==============")

let studentName=prompt("Enter your Name");
let ageText=prompt("Enter your  age");
let age=Number(ageText);
console.log("Name : ", studentName);
console.log("age : ",age);
console.log("Typeof : ",typeof ageText);
let birthYear = 2026 - age;
console.log("Birth year : ",birthYear );
const city="Vapi";
const course="Full Stack Development";
const currentYear=2026;
let level="Intermediate";
let isStudent=true;
let mentor=null;
let nickname=undefined;
console.log("City :",city);
console.log("Course :",course);
console.log("Current Year :",currentYear);
console.log("level :",level);
console.log("IsStudent :",isStudent);
console.log("Mentor :",mentor);
console.log("Nickname : ",nickname)
console.log("====================================");

console.log("========= Type Report ===========");
console.log(typeof currentYear);
console.log(typeof city);
console.log(typeof mentor);
console.log(typeof studentName);
console.log(typeof isStudent);

console.log(0.1 +0.2);
console.log(10/0);
console.log("abc"*2);
console.log(Number("hello"));

let num=prompt("Enter a out of 100 ");
const total=100;
console.log("Number :",num);
let perent=(num/total)*100;
console.log("Your percentage is:",perent);



