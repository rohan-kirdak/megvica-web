document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const industryCards = document.querySelectorAll(".industry-card");

    // 1. Existing Filter Logic
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Update active button styling
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            // Get selected category from data-filter
            const selectedFilter = button.getAttribute("data-filter");

            // Show matching cards and hide others
            industryCards.forEach((card) => {
                const cardCategory = card.getAttribute("data-category");

                // Reset flipped state when switching filters
                card.classList.remove("is-flipped");

                if (selectedFilter === "all" || cardCategory === selectedFilter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // 2. Click-to-Flip Logic (NEW)
    industryCards.forEach((card) => {
        card.addEventListener("click", (e) => {
            // Allow the "Explore industry" link to navigate normally without flipping back
            if (e.target.closest(".explore-link")) return;
            card.classList.toggle("is-flipped");
        });
    });
});