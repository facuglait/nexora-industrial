// Shared by every page: mobile menu, scroll animations and "back to top" button.
// If JavaScript is disabled, the pages still show all their content.

// ----- Mobile menu -----
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

if (navbar && navLinks) {
    navLinks.id = "nav-links";

    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.className = "menu-button";
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-controls", "nav-links");

    const setMenu = (open) => {
        navbar.classList.toggle("menu-open", open);
        menuButton.setAttribute("aria-expanded", open);
        menuButton.textContent = open ? "Close" : "Menu";
    };

    setMenu(false);
    navbar.insertBefore(menuButton, navLinks);
    navbar.classList.add("has-menu");

    menuButton.addEventListener("click", () => {
        setMenu(!navbar.classList.contains("menu-open"));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navbar.classList.contains("menu-open")) {
            setMenu(false);
            menuButton.focus();
        }
    });
}

// ----- Scroll animations -----
// Only for blocks below the first screen, and only if the user allows motion.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && "IntersectionObserver" in window) {
    const blocks = document.querySelectorAll(
        ".section-heading, .about-image, .about-content, .solution-card, " +
        ".why-content, .why-item, .partner-card, .cta-section h2"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.replace("reveal", "revealed");
                observer.unobserve(entry.target); // Animate only once.
            }
        });
    });

    blocks.forEach((block) => {
        if (block.getBoundingClientRect().top > window.innerHeight) {
            block.classList.add("reveal");
            observer.observe(block);
        }
    });
}

// ----- Back to top button -----
const topButton = document.createElement("button");
topButton.type = "button";
topButton.className = "top-button";
topButton.textContent = "↑";
topButton.setAttribute("aria-label", "Back to top");
topButton.hidden = true;
document.body.append(topButton);

window.addEventListener("scroll", () => {
    topButton.hidden = window.scrollY < 500;
}, { passive: true });

topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});
