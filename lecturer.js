
document.querySelector("body").style.display = "none"
document.querySelector("html").style.background = "rgb(182, 203, 246)"



const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "lecturer") {
    alert("You must be logged in to access this page");
    window.location.href = "index.html";
}

    document.querySelector("body").style.display = "flex"

    const alertlogin = document.querySelector(".alert-login");
    const alertcourse = document.querySelector(".alert-course");
    // const alertdanger = document.querySelector(".alert-danger");
    
    const overlay = document.querySelector(".overlay")
    const lectoverlay = document.querySelector(".lectoverlay");
    const closeoverlay = document.getElementById("closeoverlay")
    const openoverlay = document.getElementById("openoverlay")
    const logoutbtn = document.querySelector(".logoutbtn")
    const main = document.querySelector("main")
    

    const courseCode = document.getElementById("courseCode");
    const courseName = document.getElementById("courseName");
    const department = document.getElementById("department");
    const courseUnit = document.getElementById("courseUnit");
    const semester = document.getElementById("semester");
    const lecturerName = document.getElementById("lecturerName");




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
    closeoverlay.addEventListener("click", function () {
        togglevisibility(overlay);
    });
    openoverlay.addEventListener("click", function () {
        togglevisibility(overlay);
    });
    logoutbtn.addEventListener("click", function () {
        logout();
    })
    function logout() {
        localStorage.removeItem("currentUser")
        window.location.href = "index.html";
    }






    const username = currentUser.user;
    const role = currentUser.role;
    lecturerName.innerText = `Welcome ${username}, you are logged in as ${role}`;

    let users = JSON.parse(localStorage.getItem("Users"));




    let Lecturers = JSON.parse(localStorage.getItem("Lecturers")) || [];
    let Courses = JSON.parse(localStorage.getItem("Courses")) || [];
    lectoverlay.addEventListener("submit", function (e) {
        e.preventDefault();
        Courses.push({
            courseCode: courseCode.value.trim(),
            courseName: courseName.value.trim(),
            department: department.value.trim(),
            courseUnit: courseUnit.value.trim(),
            semester: semester.value.trim(),
        });
        localStorage.setItem("Courses", JSON.stringify(Courses));
        togglevisibility(alertcourse);
        setTimeout(() => {
            togglevisibility(alertcourse);
        }, 3000);
        lectoverlay.reset();
    });

