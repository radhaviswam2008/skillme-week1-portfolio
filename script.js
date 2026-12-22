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