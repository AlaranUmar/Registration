// +=
// localStorage.clear()
const Signupform = document.querySelector(".signupform");
const signuplink = document.querySelector("#signuplink");
const signupformcont = document.querySelector(".signupformcont");
const loginformcont = document.querySelector(".loginformcont");
const loginform = document.querySelector(".loginform");
const loginlink = document.querySelector("#loginlink");
const alertsuccess = document.querySelector(".alert-primary");
const alertdanger = document.querySelector(".alert-danger");
let currentindex;
// -=
let firstname = document.getElementById("firstname");
let lastname = document.getElementById("lastname");

let email = document.getElementById("email");
let loginemail = document.getElementById("loginemail");
let loginpassword = document.getElementById("loginpassword");
let password = document.getElementById("password");
let role = document.getElementById("user");

let users = JSON.parse(localStorage.getItem("Users")) || [{ id: "ADM-2025-001", role: "Admin", Firstname: "Umar", Lastname: "Alaran", email: "umar@school.com", password: "123"}];
localStorage.setItem("Users", JSON.stringify(users))
let Students = JSON.parse(localStorage.getItem("Students")) || [];
let Lecturers = JSON.parse(localStorage.getItem("Lecturers")) || [];



Signupform?.addEventListener("submit", function (e) {
    e.preventDefault();

    let Userobject;
    Userobject = {
        id: generateID(role.value.trim()),
        role: role.value.trim(),
        Firstname: firstname.value.trim(),
        Lastname: lastname.value.trim(),
        email: email.value.trim(),
        password: password.value.trim(),
    };

    duplicate = users.find(user => user.email === email.value.trim());
    if (duplicate) {
        alert("This email has been registered by another account");
    } else {
        if (Userobject.role === "student") {
            Students.push(Userobject);
            users.push(Userobject);
            localStorage.setItem("Students", JSON.stringify(Students));
            localStorage.setItem("Users", JSON.stringify(users));

        }
        if (Userobject.role === "lecturer") {
            Lecturers.push(Userobject);
            users.push(Userobject);
            localStorage.setItem("Lecturers", JSON.stringify(Lecturers));
            localStorage.setItem("Users", JSON.stringify(users));
        }
        alert("Account created successfully");
        togglevisibility(loginformcont);
        togglevisibility(signupformcont);
        Signupform.reset();
    }
});
loginlink?.addEventListener("click", function () {
    togglevisibility(loginformcont);
    togglevisibility(signupformcont);
    loginform.reset();

});
signuplink?.addEventListener("click", function () {
    togglevisibility(loginformcont);
    togglevisibility(signupformcont);
    Signupform.reset();

});
loginform?.addEventListener("submit", function (e) {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("Users"))
    let finduser = users.find(user => user.email === loginemail.value.trim());


    if (finduser?.email === loginemail.value.trim()) {
        currentindex = users.findIndex(user => user.email === loginemail.value.trim());
        if (users[currentindex].password === loginpassword.value.trim()) {

            
            loginform.reset()
            let currentUser = {
                id: users[currentindex].id,
                user: users[currentindex].Firstname,
                role: users[currentindex].role
            }
            localStorage.setItem("currentUser",JSON.stringify(currentUser));
            togglevisibility(alertsuccess);
            setTimeout(() => {
                if (users[currentindex].role === "Admin") {
                    window.location.href = "admin.html";
                }
                else if (users[currentindex].role === "lecturer") {
                    window.location.href = "lecturer.html";
                }
                else {
                    window.location.href = "student.html";
                }
            }, 100);
        } else {
            alert("Incorrect password");
        }
    }
    else {
        alert("Email not found, please sign up");
    }
    
});
function togglevisibility(element) {
    if (element.classList.contains("shows")) {
        element.classList.remove("shows");
        element.classList.add("hidden");
    }
    else {
        element.classList.remove("hidden");
        element.classList.add("shows");
    }
}
function generateID(role) {
    if (role === "student") {
        const students = JSON.parse(localStorage.getItem("Students")) || [];
        const nextNumber = (students.length + 1).toString().padStart(3, "0");
        return `STD-${new Date().getFullYear()}-${nextNumber}`;
    } else if (role === "lecturer") {
        const lecturers = JSON.parse(localStorage.getItem("Lecturers")) || [];
        const nextNumber = (lecturers.length + 1).toString().padStart(3, "0");
        return `LECT-${new Date().getFullYear()}-${nextNumber}`
    }
}





