(function () {
  const timeline = document.getElementById('whyPartnerTimeline');
  if (!timeline) return;

  const items = timeline.querySelectorAll('.wp-item');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal each point as it enters the viewport
  if (reduceMotion) {
    items.forEach(item => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });

    items.forEach(item => observer.observe(item));
  }

  // Fill the timeline track as the user scrolls through it
  let ticking = false;

  function updateProgress() {
    const rect = timeline.getBoundingClientRect();
    const start = window.innerHeight * 0.7;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / rect.height));
    timeline.style.setProperty('--progress', progress.toFixed(3));
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', updateProgress);
  updateProgress();
})();