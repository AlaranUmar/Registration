
document.querySelector("body").style.display = "none"
document.querySelector("html").style.background = "rgb(182, 203, 246)"



const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "Admin") {
    alert("You must be logged in as admin to access this page");
    window.location.href = "index.html";
}
    const Users = JSON.parse(localStorage.getItem("Users")) || []
    const Students = JSON.parse(localStorage.getItem("Students")) || []
    const Lecturers = JSON.parse(localStorage.getItem("Lecturers")) || []
    const Courses = JSON.parse(localStorage.getItem("Courses")) || []

    const stubody = document.getElementById("stubody")
    const allbody = document.getElementById("allbody")
    const lectbody = document.getElementById("lectbody")
    const coursebody = document.getElementById("coursebody")
    const DashLink = document.getElementById("dashlink")
    const LectLink = document.getElementById("lectlink")
    const StuLink = document.getElementById("stulink")
    const CourseLink = document.getElementById("courselink")
    const TablinkActive = document.querySelector(".tablinks.active");
    
    const stucont = document.querySelector(".studentscont")
    const lectcont = document.querySelector(".lecturerscont")
    const coursecont = document.querySelector(".coursescont")
    const allcont = document.querySelector(".allcont")
    

    totalstudents = document.getElementById("totalstudents")
    totallecturers = document.getElementById("totallecturers")
    totalcourses = document.getElementById("totalcourses");
    

    totalstudents.textContent = Students.length;
    totallecturers.textContent = Lecturers.length;
    totalcourses.textContent = Courses.length;




    const tablinks = document.querySelectorAll(".tablinks")
    tablinks.forEach(link => {
        link.addEventListener("click", function () {
            const currentActive = document.querySelector(".tablinks.active");
            if (link !== currentActive) {
                currentActive.classList.remove("active")
                link.classList.add("active");
                if (link === DashLink) {
                    togglevisibility(allcont)
                } else if (link === LectLink) {
                    togglevisibility(lectcont)
                }
                else if (link === StuLink) {
                    togglevisibility(stucont)
                }
                else if (link === CourseLink) {
                    togglevisibility(coursecont)
                }
            }
        })
    })

    
    
    document.querySelector("body").style.display = "flex"

    const logoutbtn = document.querySelector(".logout")

    logoutbtn.addEventListener("click", function () {
        logout();
    })
    function logout() {
        localStorage.removeItem("currentUser")
        window.location.href = "index.html";
    }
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

if (Students.length === 0) {
    stubody.innerHTML = 
            `<tr><td colspan="5" class="text-center">No Students Registered</td></tr>`
} else {
    Students.forEach(student => {
        const tr = document.createElement("tr")
    
        const tdmatric = document.createElement("td")
        tdmatric.textContent = student.id
    
        const tdFName = document.createElement("td")
        tdFName.textContent = student.Firstname
    
        const tdLName = document.createElement("td")
        tdLName.textContent = student.Lastname
    
        const tdEmail = document.createElement("td")
        tdEmail.textContent = student.email
    
    
        tr.append(tdmatric, tdFName, tdLName, tdEmail)
        console.log(tdmatric,tdFName, tdLName,tdEmail, "Student")
        stubody?.append(tr)
    })
}
if (Lecturers.length === 0) {
    lectbody.innerHTML = 
            `<tr><td colspan="5" class="text-center">No Lecturers Registered</td></tr>`
} else {
    Lecturers.forEach(lecturer => {
        const tr = document.createElement("tr")
    
        const tdmatric = document.createElement("td")
        tdmatric.textContent = lecturer.id
    
        const tdFName = document.createElement("td")
        tdFName.textContent = lecturer.Firstname
    
        const tdLName = document.createElement("td")
        tdLName.textContent = lecturer.Lastname
    
        const tdEmail = document.createElement("td")
        tdEmail.textContent = lecturer.email
    
    
        tr.append(tdmatric, tdFName, tdLName, tdEmail)
        console.log(tdmatric,tdFName, tdLName,tdEmail)
        lectbody?.append(tr)
    })
}
if (Courses.length === 0) {
    coursebody.innerHTML = 
            `<tr><td colspan="5" class="text-center">No Courses Registered</td></tr>`
} else {
    Lecturers.forEach(lecturer => {
        const tr = document.createElement("tr")
    
        const tdmatric = document.createElement("td")
        tdmatric.textContent = lecturer.id
    
        const tdFName = document.createElement("td")
        tdFName.textContent = lecturer.Firstname
    
        const tdLName = document.createElement("td")
        tdLName.textContent = lecturer.Lastname
    
        const tdEmail = document.createElement("td")
        tdEmail.textContent = lecturer.email
    
    
        tr.append(tdmatric, tdFName, tdLName, tdEmail)
        console.log(tdmatric,tdFName, tdLName,tdEmail)
        lectbody?.append(tr)
    })
}
    
if (Users.length === 1) {
    stubody.innerHTML = 
            `<tr><td colspan="5" class="text-center">No User Registered</td></tr>`
} else {
    Users.forEach(user => {
        const tr = document.createElement("tr")
    
        const tdId = document.createElement("td")
        tdId.textContent = user.id
        
        const tdRole = document.createElement("td")
        tdRole.textContent = user.role
    
        const tdFName = document.createElement("td")
        tdFName.textContent = user.Firstname
    
        const tdLName = document.createElement("td")
        tdLName.textContent = user.Lastname
    
        const tdEmail = document.createElement("td")
        tdEmail.textContent = user.email
    
    
        tr.append(tdId, tdRole, tdFName, tdLName, tdEmail)
        allbody?.append(tr)
        })
}



