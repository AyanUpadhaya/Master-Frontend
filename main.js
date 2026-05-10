// script.js

// 1. Project Data (Example projects - you'd expand this to 100)
const projectsData = [
  {
    id: 1,
    title: "Password Generator",
    image: "https://i.ibb.co.com/rfRf0scW/Screenshot-1.png",
    description:
      "Generate strong, random passwords based on user-selected criteria (length, character types).",
    demoLink: "/random_password_generator",
    repoLink:
      "https://github.com/AyanUpadhaya/Master-Frontend/tree/main/random_password_generator",
  },
];

// 2. Function to Render Projects
function renderProjects() {
  const projectGrid = document.getElementById("project-grid");
  if (!projectGrid) {
    console.error("Project grid element not found.");
    return;
  }

  // Clear existing content to prevent duplicates if function is called multiple times
  projectGrid.innerHTML = "";

  projectsData.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");

    // Populate card with project data
    projectCard.innerHTML = `
            <div class="project-card-image-container">
                <img src="${project.image}" alt="${project.title} Project Image">
            </div>
            <div class="project-card-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="card-footer">
                  <a href="${project.demoLink}" target="_blank" rel="noopener noreferrer" class="demo-link">Live Demo</a>
                  <a href="${project.repoLink}" target="_blank" rel="noopener noreferrer" class="git-link">Github</a>
                </div>  
            </div>
        `;
    projectGrid.appendChild(projectCard);
  });
}

// 3. Theme Toggling Logic
const themeToggleButton = document.getElementById("theme-toggle");
const body = document.body;

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark-mode");
    themeToggleButton.textContent = "Light Mode";
  } else {
    body.classList.remove("dark-mode");
    themeToggleButton.textContent = "Dark Mode";
  }
}

function toggleTheme() {
  if (body.classList.contains("dark-mode")) {
    applyTheme("light");
    localStorage.setItem("theme", "light");
  } else {
    applyTheme("dark");
    localStorage.setItem("theme", "dark");
  }
}

// 4. Initialize on Page Load
document.addEventListener("DOMContentLoaded", () => {
  renderProjects(); // Render all projects when the DOM is ready

  // Check for saved theme preference in localStorage
  const savedTheme = localStorage.getItem("theme") || "light"; // Default to 'light'
  applyTheme(savedTheme);

  // Add event listener for the theme toggle button
  if (themeToggleButton) {
    themeToggleButton.addEventListener("click", toggleTheme);
  } else {
    console.error("Theme toggle button not found.");
  }
});
