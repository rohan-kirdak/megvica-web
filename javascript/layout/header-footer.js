// MEGVICA RESPONSIVE NAVIGATION
function initializeNavigation() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const menuToggle = header.querySelector(".menu-toggle");
    const primaryNavigation = header.querySelector(".primary-navigation");
    const dropdownItems = header.querySelectorAll(".has-mega-menu");
    const MOBILE_BREAKPOINT = 900;
    if (!menuToggle || !primaryNavigation) return;
    function closeDropdowns(exceptItem = null) {
        dropdownItems.forEach((item) => {
            if (item !== exceptItem) {
                item.classList.remove("is-open");
                const trigger = item.querySelector(".nav-trigger");
                if (trigger) trigger.setAttribute("aria-expanded", "false");
            }
        });
    }
    function setMobileMenuState(isOpen) {
        primaryNavigation.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("nav-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        if (!isOpen) closeDropdowns();
    }
    menuToggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const isOpen = !primaryNavigation.classList.contains("is-open");
        setMobileMenuState(isOpen);
    });
    dropdownItems.forEach((item) => {
        const trigger = item.querySelector(".nav-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            const willOpen = !item.classList.contains("is-open");
            closeDropdowns(item);
            item.classList.toggle("is-open", willOpen);
            trigger.setAttribute("aria-expanded", String(willOpen));
        });
    });
    document.addEventListener("click", (event) => {
        if (!header.contains(event.target)) {
            closeDropdowns();
            if (primaryNavigation.classList.contains("is-open")) {
                setMobileMenuState(false);
            }
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMobileMenuState(false);
        }
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > MOBILE_BREAKPOINT) {
            setMobileMenuState(false);
        }
    });
    primaryNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= MOBILE_BREAKPOINT) {
                setMobileMenuState(false);
            }
        });
    });
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeNavigation);
} else {
    initializeNavigation();
}

(function () {
    if (window.__megvicaAnimationsLoaded) return;
    window.__megvicaAnimationsLoaded = true;
    const animScript = document.createElement("script");
    animScript.src = "/javascript/components/animations.js";
    animScript.defer = true;
    document.head.appendChild(animScript);
})();