
// ==============================
// YURI PORTFOLIO — SETTINGS
// ==============================

const settings = {
    name: "Yuri",

    // Add approved public profile links here.
    github: "",
    youtube: "",
    telegram: "",

    // Add a project contact email approved by a parent.
    email: ""
};

// ==============================
// GAME DATABASE
// ==============================

const games = [
    {
        title: "Zombie Outbreak",
        category: "Zombie Game",
        icon: "fa-solid fa-skull",
        color: "#4ade80",

        description:
            "Zombie Outbreak is my first zombie-themed game. " +
            "This project combines my interest in video games, " +
            "creative development and AI-assisted coding.",

        technologies: [
            "Game Development",
            "Zombie Game",
            "Vibe Coding"
        ],

        url: ""
    },

    {
        title: "Zombie Apocalypse",
        category: "Zombie Game",
        icon: "fa-solid fa-biohazard",
        color: "#fb923c",

        description:
            "Zombie Apocalypse is my second zombie-themed game. " +
            "It is another creative project inspired by " +
            "zombie worlds and video game development.",

        technologies: [
            "Game Development",
            "Zombie Game",
            "Vibe Coding"
        ],

        url: ""
    },

    {
        title: "Robot Revolution",
        category: "Robot Game",
        icon: "fa-solid fa-robot",
        color: "#22d3ee",

        description:
            "Robot Revolution is my robot-themed game. " +
            "It explores my interest in robots, technology " +
            "and futuristic video game worlds.",

        technologies: [
            "Game Development",
            "Robots",
            "Science Fiction",
            "Vibe Coding"
        ],

        url: ""
    },

    {
        title: "Elemental RPG",
        category: "Role-Playing Game",
        icon: "fa-solid fa-wand-sparkles",
        color: "#c084fc",

        description:
            "Elemental RPG is my fantasy role-playing game " +
            "inspired by elemental powers and magical worlds. " +
            "This project lets me explore the RPG genre " +
            "and develop new creative game ideas.",

        technologies: [
            "RPG",
            "Fantasy",
            "Elemental Powers",
            "Vibe Coding"
        ],

        url: ""
    }
];

// ==============================
// ACCESSIBILITY
// ==============================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

document.addEventListener("click", event => {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});

// ==============================
// DARK / LIGHT THEME
// ==============================

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light", isLight);

    themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

try {

    const savedTheme =
        localStorage.getItem("yuri-portfolio-theme");

    applyTheme(savedTheme || "dark");

} catch {

    applyTheme("dark");

}

themeToggle.addEventListener("click", () => {

    const nextTheme =
        document.body.classList.contains("light")
            ? "dark"
            : "light";

    applyTheme(nextTheme);

    try {

        localStorage.setItem(
            "yuri-portfolio-theme",
            nextTheme
        );

    } catch {
        // Theme still works if storage is unavailable.
    }

});

// ==============================
// TYPING ANIMATION
// ==============================

const typingElement = document.getElementById("typing");

const roles = [
    "Game Developer",
    "Vibe Coder",
    "Esports Player",
    "AI Enthusiast",
    "Creative Gamer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.slice(0, characterIndex);

    let delay = deleting ? 45 : 95;

    if (
        !deleting &&
        characterIndex === currentRole.length
    ) {
        deleting = true;
        delay = 1700;
    }

    if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        delay = 350;
    }

    setTimeout(typeRole, delay);
}

if (!reducedMotion) {

    typingElement.textContent = "";

    typeRole();

}

// ==============================
// SCROLL PROGRESS
// ==============================

const progress = document.getElementById("progress");

const backToTop = document.getElementById("back-to-top");

const sections = document.querySelectorAll("main section[id]");

const navigationItems =
    document.querySelectorAll(".nav-links a");

function handleScroll() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const scrollPercentage = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progress.style.width =
        Math.min(100, Math.max(0, scrollPercentage)) + "%";

    backToTop.classList.toggle(
        "visible",
        scrollTop > 500
    );

    let currentSection = "home";

    sections.forEach(section => {

        if (
            section.getBoundingClientRect().top <= 180
        ) {
            currentSection = section.id;
        }

    });

    if (
        scrollHeight > 0 &&
        scrollTop >= scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    navigationItems.forEach(link => {

        const isActive =
            link.getAttribute("href") ===
            "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);

window.addEventListener("resize", handleScroll);

handleScroll();

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });

});

// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================

if (
    "IntersectionObserver" in window &&
    !reducedMotion
) {

    const revealElements =
        document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("pending");

                    observer.unobserve(entry.target);

                }

            });

        },

        { threshold: 0.05 }

    );

    revealElements.forEach(element => {

        element.classList.add("pending");

        observer.observe(element);

    });

}

// ==============================
// GAME CATEGORY FILTERS
// ==============================

const filterButtons =
    document.querySelectorAll(".filter");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        const selectedCategory =
            button.dataset.filter;

        projectCards.forEach(card => {

            const cardCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            card.classList.toggle(
                "hidden",
                !shouldShow
            );

            if (
                shouldShow &&
                !reducedMotion &&
                typeof card.animate === "function"
            ) {

                card.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(15px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 350,
                        easing: "ease-out"
                    }
                );

            }

        });

        handleScroll();

    });

});

// ==============================
// PROJECT DETAILS MODAL
// ==============================

const modal = document.getElementById("game-modal");

const modalTitle =
    document.getElementById("modal-title");

const modalDescription =
    document.getElementById("modal-description");

const modalCategory =
    document.getElementById("modal-category");

const modalIcon =
    document.getElementById("modal-icon");

const modalTech =
    document.getElementById("modal-tech");

const playGame =
    document.getElementById("play-game");

const gameStatus =
    document.getElementById("game-status");

function openGame(index) {

    const game = games[index];

    if (!game) return;

    modalTitle.textContent = game.title;

    modalDescription.textContent = game.description;

    modalCategory.textContent = game.category;

    modalIcon.replaceChildren();

    const icon = document.createElement("i");

    icon.className = game.icon;

    modalIcon.appendChild(icon);

    modalIcon.style.color = game.color;

    modalTech.replaceChildren();

    game.technologies.forEach(technology => {

        const item = document.createElement("span");

        item.textContent = technology;

        modalTech.appendChild(item);

    });

    if (game.url) {

        playGame.href = game.url;

        playGame.setAttribute("aria-disabled", "false");

        playGame.removeAttribute("tabindex");

        gameStatus.textContent = "Ready to play!";

    } else {

        playGame.removeAttribute("href");

        playGame.setAttribute("aria-disabled", "true");

        playGame.setAttribute("tabindex", "-1");

        gameStatus.textContent =
            "The game link has not been added yet.";

    }

    modal.showModal();

}

document.querySelectorAll(".project-button").forEach(button => {

    button.addEventListener("click", () => {

        const gameIndex =
            Number(button.dataset.game);

        openGame(gameIndex);

    });

});

document.getElementById("close-modal")
    .addEventListener("click", () => {

        modal.close();

    });

modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.close();

    }

});

playGame.addEventListener("click", event => {

    if (
        playGame.getAttribute("aria-disabled") === "true"
    ) {
        event.preventDefault();
    }

});

// ==============================
// TOAST NOTIFICATIONS
// ==============================

const toast = document.getElementById("toast");

let toastTimeout;

function showToast(message) {

    clearTimeout(toastTimeout);

    toast.textContent = message;

    toast.classList.add("show");

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

// ==============================
// SOCIAL MEDIA LINKS
// ==============================

document.querySelectorAll("[data-social]").forEach(link => {

    const platform = link.dataset.social;

    const url = settings[platform];

    if (url) {

        link.href = platform === "email"
            ? "mailto:" + url
            : url;

        if (platform !== "email") {

            link.target = "_blank";

            link.rel = "noopener noreferrer";

        }

    } else {

        link.addEventListener("click", event => {

            event.preventDefault();

            showToast(
                "This profile link has not been added yet."
            );

        });

    }

});

// ==============================
// CONTACT FORM
// ==============================

const contactForm =
    document.getElementById("contact-form");

const formStatus =
    document.getElementById("form-status");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    if (!name || !email || !message) {

        formStatus.textContent =
            "Please complete all fields.";

        return;

    }

    if (!settings.email) {

        formStatus.textContent =
            "The contact email has not been configured yet.";

        showToast("Contact form is not configured.");

        return;

    }

    const subject = encodeURIComponent(
        "Portfolio message from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    formStatus.textContent =
        "Opening your email application...";

    window.location.href =
        `mailto:${settings.email}?subject=${subject}&body=${body}`;

});

// ==============================
// PARTICLE BACKGROUND
// ==============================

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

if (ctx) {

    let width = 0;
    let height = 0;
    let particles = [];

    const mouse = {
        x: -1000,
        y: -1000
    };

    // Track the mouse.

    window.addEventListener("pointermove", event => {

        mouse.x = event.clientX;

        mouse.y = event.clientY;

    });

    document.documentElement.addEventListener(
        "pointerleave",
        () => {

            mouse.x = -1000;

            mouse.y = -1000;

        }
    );

    // Individual particle.

    class Particle {

        constructor() {

            this.x = Math.random() * width;

            this.y = Math.random() * height;

            this.vx = (Math.random() - 0.5) * 0.45;

            this.vy = (Math.random() - 0.5) * 0.45;

            this.size = Math.random() * 1.6 + 0.5;

        }

        update() {

            this.x += this.vx;

            this.y += this.vy;

            if (this.x < 0 || this.x > width) {

                this.vx *= -1;

                this.x = Math.max(
                    0,
                    Math.min(width, this.x)
                );

            }

            if (this.y < 0 || this.y > height) {

                this.vy *= -1;

                this.y = Math.max(
                    0,
                    Math.min(height, this.y)
                );

            }

        }

        draw(color) {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(${color}, 0.55)`;

            ctx.fill();

        }

    }

    function resizeCanvas() {

        width = window.innerWidth;

        height = window.innerHeight;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = width * dpr;

        canvas.height = height * dpr;

        ctx.setTransform(
            dpr, 0, 0, dpr, 0, 0
        );

        const particleCount = Math.min(
            85,
            Math.max(
                15,
                Math.floor(width * height / 15000)
            )
        );

        particles = Array.from(
            { length: particleCount },
            () => new Particle()
        );

    }

    function drawGrid(color) {

        const gridSize = 55;

        ctx.beginPath();

        ctx.strokeStyle = `rgba(${color}, 0.035)`;

        ctx.lineWidth = 1;

        for (let x = 0; x < width; x += gridSize) {

            ctx.moveTo(x, 0);

            ctx.lineTo(x, height);

        }

        for (let y = 0; y < height; y += gridSize) {

            ctx.moveTo(0, y);

            ctx.lineTo(width, y);

        }

        ctx.stroke();

    }

    function drawParticles() {

        ctx.clearRect(0, 0, width, height);

        const isLight =
            document.body.classList.contains("light");

        const color = isLight
            ? "117, 69, 213"
            : "167, 139, 250";

        drawGrid(color);

        particles.forEach((particle, index) => {

            if (!reducedMotion) {

                particle.update();

            }

            particle.draw(color);

            // Connections between particles.

            for (
                let j = index + 1;
                j < particles.length;
                j++
            ) {

                const other = particles[j];

                const distance = Math.hypot(
                    particle.x - other.x,
                    particle.y - other.y
                );

                if (distance < 130) {

                    const opacity =
                        0.15 * (1 - distance / 130);

                    ctx.strokeStyle =
                        `rgba(${color}, ${opacity})`;

                    ctx.beginPath();

                    ctx.moveTo(
                        particle.x,
                        particle.y
                    );

                    ctx.lineTo(other.x, other.y);

                    ctx.stroke();

                }

            }

            // Mouse connection effect.

            const mouseDistance = Math.hypot(
                particle.x - mouse.x,
                particle.y - mouse.y
            );

            if (
                mouseDistance < 170 &&
                !reducedMotion
            ) {

                const opacity =
                    0.3 * (1 - mouseDistance / 170);

                ctx.strokeStyle =
                    `rgba(${color}, ${opacity})`;

                ctx.beginPath();

                ctx.moveTo(
                    particle.x,
                    particle.y
                );

                ctx.lineTo(mouse.x, mouse.y);

                ctx.stroke();

            }

        });

    }

    function animateParticles() {

        drawParticles();

        requestAnimationFrame(animateParticles);

    }

    resizeCanvas();

    if (reducedMotion) {

        drawParticles();

    } else {

        animateParticles();

    }

    window.addEventListener("resize", () => {

        resizeCanvas();

        if (reducedMotion) {

            drawParticles();

        }

    });

    themeToggle.addEventListener("click", () => {

        if (reducedMotion) {

            drawParticles();

        }

    });

}

// ==============================
// INTERACTIVE CARD EFFECT
// ==============================

if (
    !reducedMotion &&
    window.matchMedia("(hover: hover)").matches
) {

    document.querySelectorAll(".skill-card, .ai-card")
        .forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const centerX = rect.width / 2;

                const centerY = rect.height / 2;

                const rotateX =
                    (centerY - y) / 22;

                const rotateY =
                    (x - centerX) / 22;

                card.style.transform =
                    `perspective(700px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-4px)`;

            });

            card.addEventListener("pointerleave", () => {

                card.style.transform = "";

            });

        });

}

// ==============================
// COPYRIGHT YEAR
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log(
    "%c YURI.DEV — Welcome to my portfolio!",
    "color: #a78bfa; font-size: 22px; font-weight: bold;"
);
