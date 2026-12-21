/* ==========================================================================
   MEGVICA - SELECTED WORK SHOWREEL STRIPS AUTOPLAY
   4s autoplay with progress bar, pauses on hover, focus, and off-screen.
   Disabled when prefers-reduced-motion: reduce is active.
   ========================================================================== */
(function () {
  const section = document.getElementById("selected-work");
  if (!section) return;

  const container = section.querySelector(".showreel-strips");
  const radios = Array.from(section.querySelectorAll(".showreel-radio"));
  if (!container || radios.length < 2) return;

  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) return;

  const DURATION_MS = 4000;
  let timerId = null;
  let isHovered = false;
  let isFocused = false;
  let isInView = false;

  function isPaused() {
    return isHovered || isFocused || !isInView;
  }

  function updatePauseState() {
    container.classList.toggle("is-paused", isPaused());
    if (isPaused()) {
      clearTimeout(timerId);
      timerId = null;
    } else if (!timerId) {
      scheduleNext();
    }
  }

  function restartProgressAnimation() {
    container.classList.remove("is-animating");
    void container.offsetWidth;
    container.classList.add("is-animating");
  }

  function scheduleNext() {
    clearTimeout(timerId);
    if (isPaused()) return;
    restartProgressAnimation();
    timerId = setTimeout(() => {
      const currentIndex = radios.findIndex((r) => r.checked);
      const nextIndex = (currentIndex + 1) % radios.length;
      radios[nextIndex].checked = true;
      scheduleNext();
    }, DURATION_MS);
  }

  radios.forEach((radio) => {
    radio.addEventListener("change", () => {
      clearTimeout(timerId);
      timerId = null;
      if (!isPaused()) {
        scheduleNext();
      } else {
        restartProgressAnimation();
      }
    });
  });

  container.addEventListener("mouseenter", () => {
    isHovered = true;
    updatePauseState();
  });

  container.addEventListener("mouseleave", () => {
    isHovered = false;
    updatePauseState();
  });

  container.addEventListener("focusin", () => {
    isFocused = true;
    updatePauseState();
  });

  container.addEventListener("focusout", (e) => {
    if (!container.contains(e.relatedTarget)) {
      isFocused = false;
      updatePauseState();
    }
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
          updatePauseState();
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(section);
  } else {
    isInView = true;
    updatePauseState();
  }
})();
