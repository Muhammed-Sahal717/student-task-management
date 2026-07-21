const students = [];

const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const subject = document.getElementById("subject");
const marks = document.getElementById("marks");

const tableBody = document.getElementById("studentTableBody");

const averageBtn = document.getElementById("averageBtn");
const removeBtn = document.getElementById("removeBtn");
const removeName = document.getElementById("removeName");

const averageResult = document.getElementById("averageResult");
const message = document.getElementById("message");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (
        studentName.value === "" ||
        subject.value === "" ||
        marks.value === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    const student = {
        name: studentName.value.trim(),
        subject: subject.value.trim(),
        marks: Number(marks.value)
    };

    if (student.marks < 0 || student.marks > 100) {
        alert("Marks must be between 0 and 100.");
        return;
    }


    addStudent(student, displayStudents);

    studentForm.reset();

    message.textContent = "Student added successfully!";

    setTimeout(() => {
        message.textContent = "";
    }, 2000);
});

averageBtn.addEventListener("click", calculateAverage);

removeBtn.addEventListener("click", removeStudent);

loadStudents();