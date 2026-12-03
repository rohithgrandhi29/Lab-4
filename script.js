// Get Theme Button

const themeToggle = document.getElementById("themeToggle");

// Load saved theme

const savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

// Update button text

function updateButton() {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.innerHTML = "☀️ Light Mode";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.innerHTML = "🌙 Dark Mode";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

updateButton();

// Theme Toggle Function

themeToggle.addEventListener("click", function () {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);

    // Save Theme

    localStorage.setItem("theme", newTheme);

    updateButton();

});

// Card Button Functionality

const buttons = document.querySelectorAll(".card-btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const card = button.closest(".card");
        const title = card.querySelector("h2").textContent;

        alert("You selected: " + title);

    });

});