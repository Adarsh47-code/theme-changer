const toggle = document.getElementById("theme-toggle");
const body = document.body;

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        body.classList.add("dark-theme");
        localStorage.setItem("theme", "dark");

    } else {

        body.classList.remove("dark-theme");
        localStorage.setItem("theme", "light");
    }
});

