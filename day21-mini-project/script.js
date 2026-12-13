
const PASS_MARK = 35;
const MIN_PERCENTAGE = 40;
const SUBJECTS = ["Maths", "Science", "English"];

let names = [];
let marks = [];
let choice;

do {
    choice = prompt(
        "1 Add Student\n2 Show All\n3 Class Statistics\n4 Search\n5 Remove Student\n6 Exit"
    );

    if (choice === null) break;

    switch (choice) {

        // 1. Add Student
        case "1": {
            let name = prompt("Enter student name:");

            if (name === null || name.trim() === "") {
                alert("Invalid name");
                break;
            }

            name = name.trim();
            name = name[0].toUpperCase() + name.slice(1);

            let found = false;

            for (let i = 0; i < names.length; i++) {
                if (names[i].toLowerCase() === name.toLowerCase()) {
                    found = true;
                }
            }

            if (found) {
                alert("Student already exists");
                break;
            }

            let m = [];
            let cancel = false;

            for (let i = 0; i < 3; i++) {
                let num;

                while (true) {
                    let input = prompt("Enter " + SUBJECTS[i] + " marks:");

                    if (input === null) {
                        cancel = true;
                        break;
                    }

                    num = Number(input);

                    if (input.trim() !== "" && num >= 0 && num <= 100) {
                        break;
                    }

                    alert("Enter marks between 0 and 100");
                }

                if (cancel) break;

                m.push(num);
            }

            if (cancel) break;

            names.push(name);
            marks.push(m);

            alert("Student added successfully!");
            break;
        }

        // 2. Show All
        case "2": {
            if (names.length === 0) {
                console.log("No students yet");
                break;
            }

            console.log("Name | Marks | Total | Percentage | Grade | Result");

            for (let i = 0; i < names.length; i++) {
                let total = 0;

                for (let j = 0; j < 3; j++) {
                    total += marks[i][j];
                }

                let p = total / 3;
                let grade;

                if (p >= 90) grade = "A+";
                else if (p >= 80) grade = "A";
                else if (p >= 70) grade = "B";
                else if (p >= 60) grade = "C";
                else if (p >= 50) grade = "D";
                else if (p >= 40) grade = "E";
                else grade = "F";

                let result = "Pass";

                for (let j = 0; j < 3; j++) {
                    if (marks[i][j] < PASS_MARK) {
                        result = "Fail";
                    }
                }

                if (p < MIN_PERCENTAGE) {
                    result = "Fail";
                }

                console.log(
                    names[i],
                    marks[i],
                    total,
                    p.toFixed(2),
                    grade,
                    result
                );
            }

            break;
        }

        // 3. Class Statistics
        case "3": {
            if (names.length === 0) {
                console.log("No students yet");
                break;
            }

            let sum = 0;
            let high = -1;
            let low = 101;
            let topper = "";
            let lowest = "";
            let passed = 0;
            let above = 0;

            let subjectSum = [0, 0, 0];
            let subjectHigh = [-1, -1, -1];
            let subjectTopper = ["", "", ""];
            let percentages = [];

            for (let i = 0; i < names.length; i++) {
                let total = 0;
                let pass = true;

                for (let j = 0; j < 3; j++) {
                    total += marks[i][j];
                    subjectSum[j] += marks[i][j];

                    if (marks[i][j] < PASS_MARK) {
                        pass = false;
                    }

                    if (marks[i][j] > subjectHigh[j]) {
                        subjectHigh[j] = marks[i][j];
                        subjectTopper[j] = names[i];
                    }
                }

                let p = total / 3;
                percentages.push(p);
                sum += p;

                if (p > high) {
                    high = p;
                    topper = names[i];
                }

                if (p < low) {
                    low = p;
                    lowest = names[i];
                }

                if (p < MIN_PERCENTAGE) {
                    pass = false;
                }

                if (pass) {
                    passed++;
                }
            }

            let avg = sum / names.length;

            for (let i = 0; i < names.length; i++) {
                if (percentages[i] > avg) {
                    above++;
                }
            }

            console.log("Class Average:", avg.toFixed(2));
            console.log("Highest Scorer:", topper, high.toFixed(2));
            console.log("Lowest Scorer:", lowest, low.toFixed(2));
            console.log("Above Average:", above);
            console.log("Passed Students:", passed);

            for (let j = 0; j < 3; j++) {
                console.log(
                    SUBJECTS[j],
                    "Average:", (subjectSum[j] / names.length).toFixed(2),
                    "Topper:", subjectTopper[j],
                    "Marks:", subjectHigh[j]
                );
            }

            break;
        }

        // 4. Search Student
        case "4": {
            let search = prompt("Enter student name:");

            if (search === null) break;

            let index = -1;

            for (let i = 0; i < names.length; i++) {
                if (names[i].toLowerCase() === search.trim().toLowerCase()) {
                    index = i;
                    break;
                }
            }

            if (index === -1) {
                console.log("Student not found");
            } else {
                let total = 0;

                for (let j = 0; j < 3; j++) {
                    total += marks[index][j];
                }

                let p = total / 3;
                let grade;

                if (p >= 90) grade = "A+";
                else if (p >= 80) grade = "A";
                else if (p >= 70) grade = "B";
                else if (p >= 60) grade = "C";
                else if (p >= 50) grade = "D";
                else if (p >= 40) grade = "E";
                else grade = "F";

                console.log("Name:", names[index]);
                console.log("Marks:", marks[index]);
                console.log("Total:", total);
                console.log("Percentage:", p.toFixed(2));
                console.log("Grade:", grade);
            }

            break;
        }

        // 5. Remove Student
        case "5": {
            let remove = prompt("Enter name to remove:");

            if (remove === null) break;

            let index = -1;

            for (let i = 0; i < names.length; i++) {
                if (names[i].toLowerCase() === remove.trim().toLowerCase()) {
                    index = i;
                    break;
                }
            }

            if (index === -1) {
                console.log("Student not found");
            } else {
                if (confirm("Are you sure?")) {
                    names.splice(index, 1);
                    marks.splice(index, 1);

                    console.log("Student removed successfully");
                }
            }

            break;
        }

        // 6. Exit
        case "6":
            alert("Thank you!");
            break;

        default:
            alert("Invalid choice! Enter 1 to 6");
    }

} while (choice !== "6" && choice !== null);
