/* =========================================
   MEGVICA - SCROLL REVEAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const sections = document.querySelectorAll(
    ".case-overview-section, .visual-gallery-section, .deliverables-section"
  );

  if (!sections.length) return;

  // Reduced motion accessibility
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    sections.forEach(section => {
      section.classList.add("is-visible");
    });
    return;
  }

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  sections.forEach(section => {
    observer.observe(section);
  });

});