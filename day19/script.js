// Task 1 : if and else
    let age=prompt("Enter your age");
const newage=Number(age);
if(newage>=18){
    console.log("Adult");
}
else{
console.log("Minor");
}
//Task 2: else if ladder
let temperature=prompt("Enter temperature");
if(temperature<=0){
        console.log("Freezing");

}
else if(temperature<=15){
     console.log("Cold");
}
else if(temperature>=30){
     console.log("HOT");
}
else{
    console.log("Normal");
}

//Task 3: Logical conditions

let nage = Number(prompt("Enter new your age"));
let hasLicense = true;

if (nage >= 18 && hasLicense === true) {
    console.log("You can drive");
} else {
    console.log("You cannot drive");
}
//b
function ticketPrice(age_1, isStudent) {
    if (age_1 < 5) {
        console.log("Free");
    } else if (isStudent || age_1 >= 60) {
        console.log("Discounted");
    } else {
        console.log("Full price");
    }
}

ticketPrice(3, false);
ticketPrice(20, true);
ticketPrice(65, false);
ticketPrice(25, false);
ticketPrice(4, true);
ticketPrice(60, true);
//Task 4: Ranges and leap year
let numbers = [0, 1, 100, 101];

for (let num of numbers) {
    if (num >= 1 && num <= 100) {
        console.log(num + " is in range");
    } else {
        console.log(num + " is out of range");
    }
}
//b
let years = [1900, 2000, 2024, 2026];

for (let year of years) {
    if ((year % 4 === 0 && year % 100 !== 0) ||
        year % 400 === 0) {
        console.log(year + " is a leap year");
    } else {
        console.log(year + " is not a leap year");
    }
}
//Task 5: FizzBuzz check
let num1 = Number(prompt("Enter a number:"));

if (num1 % 3 === 0 && num1 % 5 === 0) {
    console.log("FizzBuzz");
} else if (num1 % 3 === 0) {
    console.log("Fizz");
} else if (num1 % 5 === 0) {
    console.log("Buzz");
} else {
    console.log(num1);
}

//Task 6: switch
//a
let day=Number(prompt("Enter from 1 to 7"));
switch(day){
    case 1:
        console.log("Monday"); break; 
    case 2:
        console.log("Tuesday"); break; 
    case 3:
        console.log("Wednesday"); break; 
    case 4:
        console.log("Thrusday"); break; 
    case 5:
        console.log("Friday"); break; 
    case 6:
    case 7:
        console.log("Weekend"); break; 
        default: 
        console.log("Invalid input");     
}
//(b) Print number of days in a month
let month = Number(prompt("Enter month number (1-12):"));
switch(month){
case 1:
    case 3:
        case 5:
            case 7:
                case 8:
                    case 10:
                        case 12:
                            console.log("31 days"); break;
                            case 2:
                                console.log("28 days");break;
      case 4:
        case 6:
            case 9:
                console.log("30 days");break;
                    default:console.log("Invalid Month"); break;           
                            }
//Task 7: Ternary
//a. pass or fail
let marks = 65;
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);
// b. even or odd
let n = 7;

let b = n % 2 === 0 ? "Even" : "Odd";

console.log(b);
//c.Delivery charge
let total = 600;

let delivery = total >= 500 ? 0 : 40;

console.log(delivery);
//if else
 //   let marks = 35;

//let result;

//if (marks >= 40) {
 //   result = "Pass";
//} else {
 //   result = "Fail";
//}console.log(result);
let marks1 = 75;

let result2 = marks1 >= 80
    ? "Distinction"
    : marks1 >= 40
        ? "Pass"
        : "Fail";

console.log(result2);

//Task 8: Input validation
let username = prompt("Enter your username");

let errors = "";

if (username === null || username === "") {
    errors += "Username cannot be empty or cancelled.\n";
}

if (username !== null && username.length < 3) {
    errors += "Username must contain at least 3 characters.\n";
}

if (username !== null && username.length > 12) {
    errors += "Username cannot exceed 12 characters.\n";
}

if (username !== null && username.includes(" ")) {
    errors += "Username cannot contain spaces.\n";
}

if (errors === "") {
    console.log(`Welcome, ${username}!`);
} else {
    console.error(errors);
}
//Task 9: Truthy and falsy
if (0) {
    console.log("runs");
}

if ("0") {
    console.log("runs");
}

if ("") {
    console.log("runs");
}

if ([]) {
    console.log("runs");
}

if (null) {
    console.log("runs");
}

if (NaN) {
    console.log("runs");
}

if ("false") {
    console.log("runs");
}

if (" ") {
    console.log("runs");
}
//task 10
//Mistake 1: Use === instead of =
// Mistake 2: age < 20 must be written explicitly.
// Mistake 3: age === 20 must be checked explicitly.
// Mistake 4: Remove the semicolon after if condition.
// Mistake 5: Use number 3 instead of string "3".
// Mistake 6: The ternary operator needs a value after :.
