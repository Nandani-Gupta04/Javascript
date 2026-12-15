
/*
 Day 23 - Student Management System
*/

const students = [
    { id: 1, name: "Karan", marks: [35, 35, 35] },
    { id: 2, name: "Rahul", marks: [90, 85, 95] },
    { id: 3, name: "Priya", marks: [80, 82, 85] },
    { id: 4, name: "Amit", marks: [70, 72, 75] },
    { id: 5, name: "Neha", marks: [60, 62, 65] }
];


const calculateTotal = (marks) =>
    marks.reduce((a, b) => a + b, 0);


const calculatePercentage = (marks) =>
    calculateTotal(marks) / marks.length;


const getGrade = (p) => {
    if (p >= 90) return "A+";
    if (p >= 80) return "A";
    if (p >= 70) return "B";
    if (p >= 60) return "C";
    if (p >= 50) return "D";
    if (p >= 40) return "E";
    return "F";
};


const hasPassed = (marks) =>
    marks.every(mark => mark >= 35);


const isValidMark = (mark) =>
    Number.isFinite(mark) && mark >= 0 && mark <= 100;


const runTests = () => {
    console.log("===== TEST RESULTS =====");

    console.log("Total:", calculateTotal([10, 20, 30]) === 60);
    console.log("Total:", calculateTotal([35, 35, 35]) === 105);

    console.log("Percentage:", calculatePercentage([100, 100, 100]) === 100);
    console.log("Percentage:", calculatePercentage([40, 50, 60]) === 50);

    console.log("Grade:", getGrade(100) === "A+");
    console.log("Grade:", getGrade(90) === "A+");
    console.log("Grade:", getGrade(89.99) === "A");
    console.log("Grade:", getGrade(80) === "A");
    console.log("Grade:", getGrade(79.99) === "B");
    console.log("Grade:", getGrade(70) === "B");
    console.log("Grade:", getGrade(60) === "C");
    console.log("Grade:", getGrade(50) === "D");
    console.log("Grade:", getGrade(40) === "E");
    console.log("Grade:", getGrade(39.99) === "F");

    console.log("Pass:", hasPassed([35, 35, 35]) === true);
    console.log("Pass:", hasPassed([40, 40, 40]) === true);
    console.log("Pass:", hasPassed([34, 80, 90]) === false);

    console.log("Valid Mark:", isValidMark(50) === true);
    console.log("Valid Mark:", isValidMark(100) === true);
    console.log("Valid Mark:", isValidMark(-1) === false);
    console.log("Valid Mark:", isValidMark(101) === false);
};


runTests();


const findStudent = (id) =>
    students.find(s => s.id === id);


const addStudent = () => {
    const id = Number(prompt("Enter student ID"));

    if (!Number.isInteger(id) || id <= 0 ||
        students.some(s => s.id === id)) {
        console.log("Invalid or duplicate ID");
        return;
    }

    const name = prompt("Enter student name");

    const marks = [1, 2, 3].map(i =>
        Number(prompt("Enter subject " + i + " marks"))
    );

    if (!name || !name.trim() || !marks.every(isValidMark)) {
        console.log("Invalid details");
        return;
    }

    students.push({ id, name: name.trim(), marks });
    console.log("Student added successfully");
};

// 2. Show All Students

const showAllStudents = () => {
    students.map(s => {
        console.log("ID:", s.id);
        console.log("Name:", s.name);
        console.log("Marks:", s.marks.join(", "));
        console.log("Total:", calculateTotal(s.marks));
        console.log("Percentage:", calculatePercentage(s.marks));
        console.log("Grade:", getGrade(calculatePercentage(s.marks)));
        console.log("Result:", hasPassed(s.marks) ? "Pass" : "Fail");
        console.log("----------------------");
    });
};

// 3. Show Statistics

const showStatistics = () => {
    if (students.length === 0) {
        console.log("No students found");
        return;
    }

    const total = students.reduce(
        (sum, s) => sum + calculateTotal(s.marks), 0
    );

    const passed = students.filter(s => hasPassed(s.marks));
    const failed = students.length - passed.length;

    console.log("Total Students:", students.length);
    console.log("Class Average:", (total / (students.length * 3)).toFixed(2));
    console.log("Passed:", passed.length);
    console.log("Failed:", failed);

    
    const grades = students.reduce((obj, s) => {
        const grade = getGrade(calculatePercentage(s.marks));
        obj[grade] = (obj[grade] || 0) + 1;
        return obj;
    }, {});

    console.log("===== GRADE DISTRIBUTION =====");

    Object.entries(grades).forEach(([grade, count]) => {
        console.log(grade + ":", count);
    });

    
    const help = students
        .filter(s => !hasPassed(s.marks) ||
            calculatePercentage(s.marks) < 50)
        .map(s => s.name);

    console.log("Students Needing Help:", help.join(", ") || "None");
};


const searchStudent = () => {
    const id = Number(prompt("Enter student ID"));
    const s = findStudent(id);

    if (!s) {
        console.log("Student not found");
        return;
    }

    console.log("ID:", s.id);
    console.log("Name:", s.name);
    console.log("Marks:", s.marks.join(", "));
    console.log("Total:", calculateTotal(s.marks));
    console.log("Percentage:", calculatePercentage(s.marks));
    console.log("Grade:", getGrade(calculatePercentage(s.marks)));
};



const updateMarks = () => {
    const id = Number(prompt("Enter student ID"));
    const s = findStudent(id);

    if (!s) {
        console.log("Student not found");
        return;
    }

    const marks = [1, 2, 3].map(i =>
        Number(prompt("Enter new marks " + i))
    );

    if (!marks.every(isValidMark)) {
        console.log("Invalid marks");
        return;
    }

    s.marks = marks;
    console.log("Marks updated successfully");
};


const removeStudent = () => {
    const id = Number(prompt("Enter student ID"));
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        console.log("Student not found");
        return;
    }

    students.splice(index, 1);
    console.log("Student removed successfully");
};


const showRanking = () => {
    const ranking = [...students].sort((a, b) =>
        calculatePercentage(b.marks) -
        calculatePercentage(a.marks)
    );

    ranking.map((s, i) => {
        console.log("Rank:", i + 1);
        console.log("Name:", s.name);
        console.log("Percentage:", calculatePercentage(s.marks));
        console.log("----------------------");
    });
};


const exportJSON = () => {
    console.log(JSON.stringify(students, null, 2));
};


const showMenu = () => {
    let choice;

    do {
        console.log("===== STUDENT MANAGEMENT SYSTEM =====");
        console.log("1. Add Student");
        console.log("2. Show All Students");
        console.log("3. Statistics");
        console.log("4. Search Student");
        console.log("5. Update Marks");
        console.log("6. Remove Student");
        console.log("7. Student Ranking");
        console.log("8. Export JSON");
        console.log("9. Exit");

        choice = Number(prompt("Enter your choice"));

        switch (choice) {
            case 1:
                addStudent();
                break;
            case 2:
                showAllStudents();
                break;
            case 3:
                showStatistics();
                break;
            case 4:
                searchStudent();
                break;
            case 5:
                updateMarks();
                break;
            case 6:
                removeStudent();
                break;
            case 7:
                showRanking();
                break;
            case 8:
                exportJSON();
                break;
            case 9:
                console.log("Thank You!");
                break;
            default:
                console.log("Invalid choice");
        }

    } while (choice !== 9);
};


showMenu();
