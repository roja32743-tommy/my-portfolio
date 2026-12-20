document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio loaded successfully!");

    const themeButton = document.getElementById("theme-toggle");

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    if (themeButton) {
        updateButton();

        themeButton.addEventListener("click", () => {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme = currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("portfolio-theme", newTheme);

            updateButton();
        });

        function updateButton() {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            themeButton.textContent =
                currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

            themeButton.setAttribute(
                "aria-pressed",
                currentTheme === "dark"
            );
        }
    }
});