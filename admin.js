document.querySelector("body").style.display = "none"
document.querySelector("html").style.background = "rgb(182, 203, 246)"



const currentUser = JSON.parse(localStorage.getItem("currentUser"));
console.log(currentUser)
if (!currentUser || currentUser.role !== "Admin") {
    alert("You must be logged in as admin to access this page");
    window.location.href = "index.html";
} else {
document.querySelector("body").style.display = "flex"
    
}