const nameInput = document.getElementById("nameInput");
const headlineInput = document.getElementById("headlineInput");
const aboutInput = document.getElementById("aboutInput");
const skillsInput = document.getElementById("skillsInput");
const projectsInput = document.getElementById("projectsInput");

nameInput.addEventListener("input", () => {
    document.getElementById("previewName").textContent =
        nameInput.value || "Your Name";
});

headlineInput.addEventListener("input", () => {
    document.getElementById("previewHeadline").textContent =
        headlineInput.value || "Your Headline";
});

aboutInput.addEventListener("input", () => {
    document.getElementById("previewAbout").textContent =
        aboutInput.value || "Your about section will appear here.";
});

skillsInput.addEventListener("input", () => {
    document.getElementById("previewSkills").textContent =
        skillsInput.value || "Your skills will appear here.";
});

projectsInput.addEventListener("input", () => {
    document.getElementById("previewProjects").textContent =
        projectsInput.value || "Your projects will appear here.";
});
function setTheme(theme) {

    const previewSection =
        document.querySelector(".preview");

    previewSection.classList.remove(
        "light-theme",
        "purple-theme"
    );

    if (theme === "light") {
        previewSection.classList.add("light-theme");
    }

    if (theme === "purple") {
        previewSection.classList.add("purple-theme");
    }
}