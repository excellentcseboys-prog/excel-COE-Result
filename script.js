function login() {

    let reg = document.getElementById("regno").value;
    let dob = document.getElementById("dob").value;

    if (reg === "" || dob === "") {
        alert("Please enter Register Number and DOB");
        return;
    }

    // Save Register Number
    localStorage.setItem("regno", reg);

    // Change button text
    let btn = document.querySelector("button");
    btn.innerHTML = "Checking Details...";
    btn.disabled = true;

    // Go to Result Page
    setTimeout(function () {
        window.location.href = "result.html";
    }, 2500);

}
function login() {

    let reg = document.getElementById("regno").value.trim();
    let dob = document.getElementById("dob").value;

    if (reg === "" || dob === "") {
        alert("Please enter Register Number and DOB");
        return;
    }

    // Register number must contain only digits
    if (!/^\d+$/.test(reg)) {
        alert("Register Number must contain only numbers.");
        return;
    }

    let regNo = Number(reg);

    // Allowed range
    if (regNo < 73092510401 || regNo > 7309251041800) {
        alert("Register Number Not Found");
        return;
    }

    localStorage.setItem("regno", reg);

    window.location.href = "result.html";
}
const messages = [
  "📢 Welcome to the Demo Exam Portal",
  "📢 Results shown here are fictional.",
  "📢 This website is for entertainment only.",
  "📢 Thank you for visiting."
];

let i = 0;

function changeNotice() {
    document.getElementById("notice").textContent = messages[i];
    i = (i + 1) % messages.length;
}

changeNotice();
setInterval(changeNotice, 3000);
let views = localStorage.getItem("views") || 0;
views++;
localStorage.setItem("views", views);
document.getElementById("viewCount").textContent = views;