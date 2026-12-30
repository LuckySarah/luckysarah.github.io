/* =========================================
   SARAH LUCKY PORTFOLIO
   PROJECTS SECTION
========================================= */


/* =========================================
   CONTACT CONFIGURATION
========================================= */

const projectContact = {
    email: "luckynimoh@gmail.com",
    whatsapp: "254112423179"
};


/* =========================================
   PROJECT INFORMATION
========================================= */

const projects = [

    {
        id: 1,
        title: "Hotel Budget Management System",
        category: "Web Development",

        description:
            "A web-based budget management system designed to help users record daily hotel income and expenditure, monitor financial performance, and generate useful financial reports.",

        image: "images/hotel-budget.jpg",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Chart.js"
        ],

        status: "Completed",

        accessMessage:
            "Hello Sarah, I am interested in accessing your Hotel Budget Management System. Kindly share more information about the project."
    },

    {
        id: 2,
        title: "Student Performance Dashboard",
        category: "Data Analytics",

        description:
            "An interactive student performance dashboard designed to organize academic data, monitor subject performance, and make it easier to identify academic trends through data visualization and filtering.",

        image: "images/student-performance.jpg",

        technologies: [
            "Excel",
            "Data Analysis",
            "Data Visualization"
        ],

        status: "Completed",

        accessMessage:
            "Hello Sarah, I am interested in accessing your Student Performance Dashboard. Kindly share more information about the project."
    },

    {
        id: 3,
        title: "Supermarket Sales Data Analysis",
        category: "Data Analytics",

        description:
            "Analysed supermarket sales data using Python in Google Colab to identify sales trends, understand customer purchasing behaviour, and generate meaningful business insights to support informed decision-making.",

        image: "images/supermarket-sales.jpg",

        technologies: [
            "Python",
            "Google Colab",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn"
        ],

        status: "Completed",

        accessMessage:
            "Hello Sarah, I am interested in accessing your Supermarket Sales Data Analysis project. Kindly share more information about the project."
    },

    {
        id: 4,
        title: "Personal Portfolio Website",
        category: "Web Development",

        description:
            "A responsive professional portfolio website developed to showcase my technical skills, academic background, achievements, projects, and professional development journey.",

        image: "images/portfolio-website.jpg",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Bootstrap"
        ],

        status: "In Progress",

        accessMessage:
            "Hello Sarah, I am interested in learning more about your Personal Portfolio Website. Kindly share more information about its development."
    }

];


/* =========================================
   GENERATE PROJECT CARDS
========================================= */

function displayProjects() {

    const projectsContainer = document.getElementById("projectsContainer");

    if (!projectsContainer) {
        console.warn("Projects container was not found.");
        return;
    }

    projectsContainer.innerHTML = "";

    projects.forEach(function (project) {

        const projectCard = document.createElement("article");

        projectCard.classList.add("project-card");

        const technologyTags = project.technologies
            .map(function (technology) {
                return `<span class="project-tag">${technology}</span>`;
            })
            .join("");

        projectCard.innerHTML = `

            <div class="project-image">

                <img
                    src="${project.image}"
                    alt="${project.title} screenshot"
                    loading="lazy"
                    onerror="this.style.display='none'; this.parentElement.classList.add('image-placeholder');"
                >

                <span class="project-status">
                    ${project.status}
                </span>

            </div>

            <div class="project-content">

                <span class="project-category">
                    ${project.category}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-technologies">
                    ${technologyTags}
                </div>

                <div class="project-actions">

                    <a
                        href="#"
                        class="project-access-btn"
                        data-request-type="project"
                        data-project-id="${project.id}"
                    >
                        <i class="bi bi-envelope"></i>
                        Request Access
                    </a>

                </div>

            </div>

        `;

        projectsContainer.appendChild(projectCard);

    });

}


/* =========================================
   INITIALIZE PROJECTS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    displayProjects();

});