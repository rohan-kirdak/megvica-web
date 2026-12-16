document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const industryCards = document.querySelectorAll(".industry-card");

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

                if (selectedFilter === "all" || cardCategory === selectedFilter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
});