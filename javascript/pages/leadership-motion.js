document.addEventListener("DOMContentLoaded", () => {
  const profiles = document.querySelectorAll(".director-profile");
  if (!profiles.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    profiles.forEach((profile) => profile.classList.add("is-revealed"));
    return;
  }

  document.body.classList.add("leader-motion-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  profiles.forEach((profile) => observer.observe(profile));
});
