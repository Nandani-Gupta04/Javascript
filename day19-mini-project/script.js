
// 1. Ask with prompt
let sname = prompt("Enter your Name");
let math = prompt("Enter marks of Maths(out of 100)");
let science = prompt("Enter marks of Science(out of 100)");
let english = prompt("Enter marks of English(out of 100)");
let attend = prompt("Enter marks of Attendance(%)");

// 2. Validate inputs
let errors = "";

if (sname === null || sname.trim() === "") {
    errors += "Name cannot be empty\n";
}

if (math === null || math.trim() === "") {
    errors += "Maths marks cannot be empty\n";
} else if (isNaN(Number(math)) || Number(math) < 0 || Number(math) > 100) {
    errors += "Invalid Maths marks\n";
}

if (science === null || science.trim() === "") {
    errors += "Science marks cannot be empty\n";
} else if (isNaN(Number(science)) || Number(science) < 0 || Number(science) > 100) {
    errors += "Invalid Science marks\n";
}

if (english === null || english.trim() === "") {
    errors += "English marks cannot be empty\n";
} else if (isNaN(Number(english)) || Number(english) < 0 || Number(english) > 100) {
    errors += "Invalid English marks\n";
}

if (attend === null || attend.trim() === "") {
    errors += "Attendance cannot be empty\n";
} else if (isNaN(Number(attend)) || Number(attend) < 0 || Number(attend) > 100) {
    errors += "Invalid Attendance\n";
}

// 3. Check errors
if (errors !== "") {
    console.error(errors);
} else {

    math = Number(math);
    science = Number(science);
    english = Number(english);
    attend = Number(attend);

    // 4. Calculate total and percentage
    let total = math + science + english;
    let percentage = (total / 300) * 100;

    // 5. Grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else if (percentage >= 40) {
        grade = "E";
    } else {
        grade = "F";
    }

    // 6. Switch Case
    let remark;

    switch (grade) {
        case "A+":
            remark = "Outstanding";
            break;
        case "A":
            remark = "Excellent";
            break;
        case "B":
            remark = "Very good";
            break;
        case "C":
        case "D":
            remark = "Satisfactory";
            break;
        case "E":
            remark = "Just passed. Work harder.";
            break;
        default:
            remark = "Failed. Please retake.";
    }

    // 7. Pass or Fail
    let hasPassed = math >= 35 && science >= 35 &&
                    english >= 35 && percentage >= 40;

    let result = hasPassed ? "Pass" : "Fail";
    let failReason = "";

    if (!hasPassed) {
        if (math < 35) {
            failReason += "Maths marks are below 35\n";
        }
        if (science < 35) {
            failReason += "Science marks are below 35\n";
        }
        if (english < 35) {
            failReason += "English marks are below 35\n";
        }
        if (percentage < 40) {
            failReason += "Percentage is below 40\n";
        }
    }

    // 8. Scholarship
    let scholarship = percentage >= 85 ? "Eligible" : "Not eligible";

    // 9. Certificate
    let certificate = hasPassed && attend >= 75;
    let certificateReason = "";

    if (!certificate) {
        if (!hasPassed) {
            certificateReason += "Student has not passed\n";
        }
        if (attend < 75) {
            certificateReason += "Attendance is below 75%\n";
        }
    }

    // 10. Student Result Report
console.log("================================");
console.log("       STUDENT RESULT REPORT");
console.log("================================");

console.log("Student Name:", sname);
console.log("Maths:", math);
console.log("Science:", science);
console.log("English:", english);

console.log("Total:", total, "/300");
console.log("Percentage:", percentage.toFixed(2), "%");

console.log("Grade:", grade);
console.log("Remark:", remark);
console.log("Result:", result);

if (!hasPassed) {
    console.log("Fail Reason:", failReason);
}

console.log("Scholarship:", scholarship);

console.log("Certificate:", certificate ? "Yes" : "No");

if (!certificate) {
    console.log("Certificate Reason:", certificateReason);
}

console.log("================================");
}