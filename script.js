const projects = {
    clientsync: {
        title: "ClientSync Pro - Client Project Monitoring & Compliance CRM",
        description: `
            <h3>Overview</h3>
            <p>
            Developed frontend screens for a client and project management application,
            with a focus on organized workflows and responsive user interfaces.
            </p>
            <h3>Key Work</h3>
            <ul>
                <li>Built the Document Repository interface.</li>
                <li>Created Ticket Management screens and workflows.</li>
                <li>Designed Reports and Analytics dashboard views.</li>
                <li>Developed responsive components for project monitoring.</li>
            </ul>
            <h3>Technology Exposure</h3>
            <p>React.js, Next.js, Tailwind CSS and Material UI</p>
        `
    },

    onboarding: {
        title: "Employee Onboarding Management System",
        description: `
            <h3>Overview</h3>
            <p>
            Built a web-based interface for managing employee onboarding
            information and workflow stages.
            </p>
            <h3>Key Work</h3>
            <ul>
                <li>Created screens for candidate and employee details.</li>
                <li>Built views for reviewing onboarding records.</li>
                <li>Organized forms and information for a clear workflow.</li>
                <li>Focused on responsive layout and a smooth user experience.</li>
            </ul>
        `
    },

    wedding: {
        title: "Wedding Card Website Design",
        description: `
            <h3>Overview</h3>
            <p>
            Designed a personal wedding invitation website with an attractive,
            easy-to-navigate layout.
            </p>
            <h3>Key Work</h3>
            <ul>
                <li>Organized event information and invitation content.</li>
                <li>Created a clean, visually focused website experience.</li>
                <li>Implemented responsive layouts and simple navigation.</li>
            </ul>
        `
    },

    ecommerce: {
        title: "E-commerce Data Management",
        description: `
            <h3>Overview</h3>
            <p>
            Worked on organizing and managing e-commerce product and
            business data using structured data-handling practices.
            </p>
            <h3>Key Work</h3>
            <ul>
                <li>Managed structured product and business data entry.</li>
                <li>Performed record updates and maintained accurate information.</li>
                <li>Applied database-oriented thinking and basic SQL concepts.</li>
            </ul>
        `
    },

    vending: {
        title: "Reverse Vending Machine for Waste Segregation",
        description: `
            <h3>Overview</h3>
            <p>
            Designed an automated system for collecting and segregating
            plastic, cans and paper to improve waste-management efficiency.
            </p>
            <h3>Key Features</h3>
            <ul>
                <li>Structured collection and waste segregation process.</li>
                <li>Automated handling of recyclable materials.</li>
                <li>Support for environmental sustainability and recycling awareness.</li>
            </ul>
        `
    }
};

function openProject(project) {
    document.getElementById("projectTitle").innerHTML = projects[project].title;
    document.getElementById("projectDescription").innerHTML = projects[project].description;
    document.getElementById("projectModal").style.display = "block";
}

function closeProject() {
    document.getElementById("projectModal").style.display = "none";
}

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => openProject(card.dataset.project));
});

window.onclick = function(event) {
    const modal = document.getElementById("projectModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeProject();
    }
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const isExpanded = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isExpanded);
    menuToggle.innerHTML = isExpanded
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
});

document.getElementById("current-year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(
    ".section-heading, .section > .card, .skill, .project-card"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => element.classList.add("is-visible"));
}
