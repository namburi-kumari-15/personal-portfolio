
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
