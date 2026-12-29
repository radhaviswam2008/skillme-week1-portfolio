const projectContainer =
    document.querySelector("#project-container");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const menuToggle =
    document.querySelector("#menu-toggle");

const navLinks =
    document.querySelector("#primary-navigation");

const projects = [

    {
        title: "StockSaathi AI",

        description:
            "A voice-first AI-powered solution designed to help small shopkeepers manage inventory, track sales, and simplify daily business operations.",

        tags: ["AI", "Full Stack"],

        link: "https://github.com/radhaviswam2008/StockSaathi-AI"
    },

    {
        title: "Agri-Yatra",

        description:
            "An AI-based smart farmer procurement system that streamlines crop procurement through intelligent slot allocation, notifications, queue management, and payment tracking.",

        tags: ["AI", "Web Development"],

        link: "https://github.com/radhaviswam2008/Agri-Yatra--Smart-Farmer-procurement"
    },

    {
        title: "DREAM//OS",

        description:
            "An interactive 3D dream-world experience featuring Pip, a Junior Dream Engineer, combining storytelling with immersive visual interactions.",

        tags: ["Web Development", "3D Experience"],

        link: ""
    }

];


function renderProjects(filter = "all") {

    const filteredProjects = filter === "all"
        ? projects
        : projects.filter(project =>
            project.tags.includes(filter)
        );

    projectContainer.innerHTML = filteredProjects.map(
        (project, index) => {

            return `

                <article class="project-card">

                    <p class="project-number">
                        0${index + 1}
                    </p>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tags">

                        ${project.tags.map(tag =>
                            `<span>${tag}</span>`
                        ).join("")}

                    </div>

                    ${
                        project.link
                        ? `
                            <a
                                href="${project.link}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="project-link"
                            >
                                View Project ↗
                            </a>
                          `
                        : `
                            <span class="project-link project-link-disabled">
                                Details coming soon
                            </span>
                          `
                    }

                </article>

            `;

        }
    ).join("");

}


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        renderProjects(selectedFilter);

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

    });

});

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});

renderProjects();

console.log("Portfolio JavaScript loaded successfully!");



/* =========================================
   WEEK 3 - GITHUB API INTEGRATION
========================================= */

const githubUsername = "radhaviswam2008";

const githubContainer =
    document.querySelector("#github-repos");


async function loadRepos() {

    try {

        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
        );

        // Check HTTP response status

        if (!response.ok) {
            throw new Error(
                `GitHub API Error: ${response.status}`
            );
        }

        // Convert JSON into JavaScript data

        const repos = await response.json();

        // Handle empty repository list

        if (!Array.isArray(repos) || repos.length === 0) {

            githubContainer.innerHTML = `
                <p class="repo-status">
                    No public repositories found.
                </p>
            `;

            return;
        }

        // Sort repositories by star count

        repos.sort((a, b) => {
            return b.stargazers_count - a.stargazers_count;
        });

        // Clear loading message

        githubContainer.innerHTML = "";

        // Create repository cards

        repos.forEach(repo => {

            const card = document.createElement("article");

            card.className = "github-card";

            const title = document.createElement("h3");

            title.textContent = repo.name;


            const description = document.createElement("p");

            description.textContent =
                repo.description || "No description yet";


            const language = document.createElement("span");

            language.className = "repo-language";

            language.textContent =
                `Language: ${repo.language || "Not specified"}`;


            const stars = document.createElement("span");

            stars.className = "repo-stars";

            stars.textContent =
                `⭐ ${repo.stargazers_count} Stars`;


            const link = document.createElement("a");

            link.className = "repo-link";

            link.textContent = "View Repository ↗";

            link.href = repo.html_url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";


            // Add elements to card

            card.append(
                title,
                description,
                language,
                stars,
                link
            );

            // Add card to GitHub section

            githubContainer.appendChild(card);

        });

    }

    catch (error) {

        console.error("GitHub API Error:", error);

        githubContainer.innerHTML = `
            <p class="repo-status">
                Unable to load repositories.
                Please try again later.
            </p>
        `;

    }

}


// Call API when page loads

loadRepos();


/* =========================================
   WEEK 3 - DARK MODE
========================================= */

const themeToggle =
    document.querySelector("#theme-toggle");

const themeIcon =
    document.querySelector("#theme-icon");


// Read previously saved theme

const savedTheme =
    localStorage.getItem("theme") || "light";


// Function to apply theme

function applyTheme(theme) {

    if (theme === "dark") {

        document.body.classList.add("dark");

        themeIcon.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        document.body.classList.remove("dark");

        themeIcon.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Apply saved theme when page loads

applyTheme(savedTheme);


// Toggle theme on button click

themeToggle.addEventListener("click", () => {

    const isDark =
        document.body.classList.contains("dark");

    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);

    // Save visitor preference

    localStorage.setItem("theme", newTheme);

});