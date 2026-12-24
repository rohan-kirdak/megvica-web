document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("directors") || document;
  const profiles = section.querySelectorAll(".director-profile");
  if (!profiles.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    profiles.forEach((profile) => {
      profile.classList.add("is-revealed", "is-visible");
    });
    return;
  }

  document.body.classList.add("leader-motion-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed", "is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  profiles.forEach((profile, index) => {
    profile.style.transitionDelay = `${index * 90}ms`;
    observer.observe(profile);
  });
});
