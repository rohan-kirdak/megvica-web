
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. GALLERY FILTER
    ========================================= */

    const filterButtons = document.querySelectorAll(".gallery-filter");
    const galleryCards = document.querySelectorAll(".gallery-card");

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            filterButtons.forEach((item) => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const selected = button.dataset.filter;

            galleryCards.forEach((card) => {

                const show =
                    selected === "all" ||
                    card.dataset.category === selected;

                card.classList.toggle("is-hidden", !show);

            });

        });

    });


    /* =========================================
       2. SCROLL ANIMATIONS
    ========================================= */

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const animationGroups = [
        { selector: ".our-work-featured__image", animation: "left" },
        { selector: ".our-work-featured__content", animation: "right" },
        { selector: ".concept-gallery__header", animation: "up" },
        { selector: ".concept-gallery__filters", animation: "up" },
        { selector: ".gallery-card", animation: "up", stagger: true },
        { selector: ".faq-section-left-container", animation: "faq-left" },
        { selector: ".faq-section-right-container", animation: "faq-right" },
        { selector: ".connect-with-us-content", animation: "cta" }
    ];

    const elements = [];

    animationGroups.forEach((group) => {

        const items = document.querySelectorAll(group.selector);

        items.forEach((element, index) => {

            element.dataset.reveal = group.animation;

            if (group.stagger) {
                element.style.setProperty(
                    "--reveal-delay",
                    `${index * 120}ms`
                );
            }

            elements.push(element);

        });

    });

    document.body.classList.add("reveal-ready");

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });

    elements.forEach((element) => {
        observer.observe(element);
    });

});
