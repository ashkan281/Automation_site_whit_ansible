// Load saved theme on every page
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
} else {
    document.body.classList.remove("dark");
}

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        const currentTheme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("theme", currentTheme);
    });
}