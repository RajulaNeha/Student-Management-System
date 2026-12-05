
let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const editIndex = document.getElementById("editIndex");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submitBtn");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(list = students) {
    studentList.innerHTML = "";

    list.forEach((student) => {
        const index = students.indexOf(student);

        const row = document.createElement("tr");

        [index + 1, student.name, student.email, student.course]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actions = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        row.appendChild(actions);

        studentList.appendChild(row);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };

    if (!student.name || !student.email || !student.course) {
        alert("Please fill in all fields.");
        return;
    }

    if (editIndex.value !== "") {
        students[Number(editIndex.value)] = student;
        alert("Student updated successfully!");
    } else {
        students.push(student);
        alert("Student added successfully!");
    }

    saveStudents();
    displayStudents();
    form.reset();
    editIndex.value = "";
    submitBtn.textContent = "Add Student";
});

function editStudent(index) {
    const student = students[index];

    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    editIndex.value = index;

    submitBtn.textContent = "Update Student";
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        saveStudents();
        displayStudents();
    }
}

searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue) ||
        student.course.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});

displayStudents();

