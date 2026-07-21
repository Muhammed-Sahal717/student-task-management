function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function loadStudents() {
    const storedStudents = localStorage.getItem("students");

    if (storedStudents) {
        students.push(...JSON.parse(storedStudents));
        displayStudents();
    }
}