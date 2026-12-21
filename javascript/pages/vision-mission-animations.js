document.addEventListener("DOMContentLoaded", () => {
  // 0. Per-section Background Video Injection (skips .site-header so mega-menus aren't clipped)
  document.querySelectorAll("[data-bg-video]").forEach((section) => {
    if (section.classList.contains("site-header")) return;

    const src = section.getAttribute("data-bg-video");
    if (!src || section.querySelector(".section-bg-video")) return;

    const video = document.createElement("video");
    video.className = "section-bg-video";
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("aria-hidden", "true");

    const source = document.createElement("source");
    source.src = src;
    source.type = "video/mp4";
    video.appendChild(source);

    const overlay = document.createElement("div");
    overlay.className = "section-bg-overlay";
    overlay.setAttribute("aria-hidden", "true");

    section.prepend(overlay);
    section.prepend(video);
  });

  // 1. Staggered Scroll Reveals
  const revealTargets = document.querySelectorAll(
    ".vision-text-content, .vision-image-wrapper, .mission-heading, .mission-heading-hr-consulting, .mission-description, .mission-description-hr-consulting, .mission-card, .mission-card-hr-consulting, .connect-with-us-content"
  );

  revealTargets.forEach((el, index) => {
    el.classList.add("vm-reveal");
    if (
      el.classList.contains("mission-card") ||
      el.classList.contains("mission-card-hr-consulting")
    ) {
      el.style.transitionDelay = `${(index % 3) * 110}ms`;
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealTargets.forEach((el) => observer.observe(el));

  // 2. Interactive 3D Mouse Tilt on Cards (Desktop)
  const cards = document.querySelectorAll(
    ".mission-card, .mission-card-hr-consulting"
  );

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  });
});
