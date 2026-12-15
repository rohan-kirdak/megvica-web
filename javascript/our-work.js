document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".gallery-filter");
  const galleryCards = document.querySelectorAll(".gallery-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      const selected = button.dataset.filter;
      galleryCards.forEach((card) => {
        const show = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
});
