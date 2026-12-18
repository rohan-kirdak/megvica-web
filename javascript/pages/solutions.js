document.addEventListener("DOMContentLoaded", () => {
    const businessSection = document.querySelector(".business-section");
    if (!businessSection) return;

    const categoryButtons = businessSection.querySelectorAll(".category-item");
    const recommendationCards = businessSection.querySelectorAll(".recommendation-card");

    if (!categoryButtons.length || categoryButtons.length !== recommendationCards.length) {
        console.error("Category buttons and recommendation cards do not match.");
        return;
    }

    function showRecommendation(index) {
        categoryButtons.forEach((button, i) => {
            button.classList.toggle("active", i === index);
            button.setAttribute("aria-pressed", String(i === index));
        });

        recommendationCards.forEach((card, i) => {
            card.style.display = i === index ? "block" : "none";

            if (i === index) {
                card.animate(
                    [
                        { opacity: 0, transform: "translateY(15px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    {
                        duration: 450,
                        easing: "ease-out"
                    }
                );
            }
        });
    }

    categoryButtons.forEach((button, index) => {
        button.addEventListener("mouseenter", () => showRecommendation(index));
        button.addEventListener("click", () => showRecommendation(index));
        button.addEventListener("focus", () => showRecommendation(index));
    });

    showRecommendation(0);
});