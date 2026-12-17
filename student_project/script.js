
const form = document.getElementById("studentForm");

const studentList = document.getElementById("studentList");

let students = [];

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const course = document.getElementById("course").value;

    // Create student object

    const student = {
        name: name,
        email: email,
        phone: phone,
        course: course
    };

    // Add student to array

    students.push(student);

    // Display students

    displayStudents();

    // Clear form

    form.reset();

});

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student) {

        const div = document.createElement("div");

        div.className = "student";

        const details = document.createElement("p");
        details.textContent =
            "Name: " + student.name +
            " | Email: " + student.email +
            " | Phone: " + student.phone +
            " | Course: " + student.course;

        div.appendChild(details);
        studentList.appendChild(div);

    });

}
