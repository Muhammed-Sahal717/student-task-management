function displayStudents() {
    tableBody.innerHTML = "";

    students.forEach(function (student) {

        const result = student.marks >= 50 ? "Pass" : "Fail";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.subject}</td>
            <td>${student.marks}</td>
            <td>${result}</td>
        `;

        if (student.marks < 50) {
            row.classList.add("fail");
        }

        if (student.marks >= 50) {
            row.classList.add("pass");
        }

        tableBody.appendChild(row);
    });
}

function addStudent(student, callback) {
    students.push(student);
    saveStudents();
    callback();
}

function calculateAverage() {

    if (students.length === 0) {
        averageResult.textContent = "No student records found.";
        return;
    }

    const total = students.reduce(function (sum, student) {
        return sum + student.marks;
    }, 0);

    const average = total / students.length;

    averageResult.textContent = `Average: ${average.toFixed(2)}`;
}

function removeStudent() {

    const name = removeName.value.trim();

    if (name === "") {
        alert("Enter a student name.");
        return;
    }

    const index = students.findIndex(function (student) {
        return student.name.toLowerCase() === name.toLowerCase();
    });

    if (index === -1) {
        alert("Student not found.");
        return;
    }

    students.splice(index, 1);

    saveStudents();

    displayStudents();

    removeName.value = "";
}