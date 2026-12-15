
console.log("Hello! My portfolio JavaScript is working.");

// Select the hamburger button and navigation links

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

// Open and close the mobile menu

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close the menu when a navigation link is clicked

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
// PROJECT DATA

const projects = [

    {
        title: "HOSTELEASE",
        description: "A smart hostel management system designed to simplify hostel operations for students and administrators.",
        tags: ["JavaScript"],
        link: "#"
    },

    {
        title: "Git Journey",
        description: "A beginner project created while learning Git, GitHub and version control.",
        tags: ["Git/GitHub"],
        link: "https://github.com/namburi-kumari-15/git-journey"
    },

    {
        title: "Personal Portfolio",
        description: "A personal portfolio website created using HTML, CSS and JavaScript.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "https://namburi-kumari-15.github.io/personal-portfolio/"
    }

];

// DISPLAY PROJECTS ON THE WEBSITE

const projectContainer = document.querySelector("#project-container");

function renderProjects(filter = "all") {

    const filteredProjects = filter === "all"
        ? projects
        : projects.filter(project => project.tags.includes(filter));

    projectContainer.innerHTML = filteredProjects.map(project => `

        <article>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-tags">

                ${project.tags.map(tag => `
                    <span class="project-tag">${tag}</span>
                `).join("")}

            </div>

            <a href="${project.link}" target="_blank" rel="noopener noreferrer">
                View Project
            </a>

        </article>

    `).join("");

}

// Display all projects when the page loads

renderProjects();

// PROJECT FILTER BUTTONS

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Display projects based on selected category
        const selectedFilter = button.dataset.filter;

        renderProjects(selectedFilter);

    });

});


// WEEK 3 - FETCH GITHUB REPOSITORIES

const reposContainer = document.querySelector("#repos-container");

const githubUsername = "namburi-kumari-15";

const reposUrl = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`;

// Function to load GitHub repositories

async function loadRepos() {

    // Show loading message
    reposContainer.innerHTML = "<p>Loading...</p>";

    try {

        // Send request to GitHub API
        const response = await fetch(reposUrl);

        // Check whether the request was successful
        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }

        // Convert response into JSON data
        const repos = await response.json();

        // Check whether repositories are available
        if (repos.length === 0) {
            reposContainer.innerHTML = "<p>No public repositories found.</p>";
            return;
        }

        // Sort repositories by most recently updated
        repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

        // Display repository cards
        reposContainer.innerHTML = repos.map(repo => `
            <article class="repo-card">

                <h3>${repo.name}</h3>

                <p>${repo.description || "No description available."}</p>

                <p><strong>Language:</strong> ${repo.language || "Not specified"}</p>

                <p><strong>Stars:</strong> ⭐ ${repo.stargazers_count}</p>

                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                    View Repository
                </a>

            </article>
        `).join("");

    } catch (error) {

        // Display friendly error message
        console.error("Error loading repositories:", error);

        reposContainer.innerHTML = `
            <p class="repo-error">
                Sorry! Unable to load repositories. Please try again later.
            </p>
        `;
    }
}

// Call the function
loadRepos();
// WEEK 3 - DARK MODE

const themeToggle = document.querySelector("#theme-toggle");

// Check the theme saved in the browser
const savedTheme = localStorage.getItem("theme");

// Apply saved dark theme when page loads
if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// Update the button icon and accessibility label
function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    themeToggle.setAttribute("aria-pressed", isDark);
}

// Set correct icon when page opens
updateThemeButton();

// Change theme when button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("theme", currentTheme);

    updateThemeButton();
});