//Pradnya//
const homeServicesSection = document.querySelector(".home-services-section");

if (homeServicesSection) {
  const homeServicesSlides = Array.from(homeServicesSection.querySelectorAll(".home-services-slide"));
  const homeServicesTabs = Array.from(homeServicesSection.querySelectorAll(".home-services-tab"));
  const homeServicesSlider = homeServicesSection.querySelector(".home-services-slider");
  const total = homeServicesSlides.length;
  const DURATION = 5000; // 5 seconds per card

  let homeServicesCurrentIndex = 0;
  let elapsed = 0;
  let lastFrame = performance.now();
  let isPaused = false;

  function homeServicesShowSlide(index) {
    homeServicesCurrentIndex = (index + total) % total;
    elapsed = 0;

    const prevIndex = (homeServicesCurrentIndex - 1 + total) % total;
    const nextIndex = (homeServicesCurrentIndex + 1) % total;

    homeServicesSlides.forEach((slide, i) => {
      slide.classList.remove("is-active", "is-prev", "is-next");
      if (i === homeServicesCurrentIndex) slide.classList.add("is-active");
      else if (i === prevIndex) slide.classList.add("is-prev");
      else if (i === nextIndex) slide.classList.add("is-next");
    });

    homeServicesTabs.forEach((tab, i) => {
      const active = i === homeServicesCurrentIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.style.setProperty("--progress", "0%");
    });
  }

  function homeServicesLoop(now) {
    const dt = now - lastFrame;
    lastFrame = now;

    if (!isPaused && !document.hidden) {
      elapsed += dt;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      const activeTab = homeServicesTabs[homeServicesCurrentIndex];
      if (activeTab) {
        activeTab.style.setProperty("--progress", `${pct}%`);
      }

      if (elapsed >= DURATION) {
        homeServicesShowSlide(homeServicesCurrentIndex + 1);
      }
    }

    requestAnimationFrame(homeServicesLoop);
  }

  homeServicesTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => homeServicesShowSlide(i));
    tab.addEventListener("mouseenter", () => { isPaused = true; });
    tab.addEventListener("mouseleave", () => { isPaused = false; });
  });

  homeServicesSlides.forEach((slide, i) => {
    slide.addEventListener("click", () => {
      if (i !== homeServicesCurrentIndex) {
        homeServicesShowSlide(i);
      }
    });
  });

  if (homeServicesSlider) {
    homeServicesSlider.addEventListener("mouseenter", () => { isPaused = true; });
    homeServicesSlider.addEventListener("mouseleave", () => { isPaused = false; });
  }

  const homeServicesPrev = homeServicesSection.querySelector("#homeServicesPrev");
  const homeServicesNext = homeServicesSection.querySelector("#homeServicesNext");

  if (homeServicesPrev) {
    homeServicesPrev.addEventListener("click", () => {
      homeServicesShowSlide(homeServicesCurrentIndex - 1);
    });
  }

  if (homeServicesNext) {
    homeServicesNext.addEventListener("click", () => {
      homeServicesShowSlide(homeServicesCurrentIndex + 1);
    });
  }

  homeServicesShowSlide(0);
  requestAnimationFrame(homeServicesLoop);
}

//Ankita//
/* ============================================================
   SUB-SECTION 1: PROCESS (#process) — AURORA CLIP + ALL-STAGE MOTION
   ============================================================ */
(function initProcessSection() {
  const processStages = [
    {
      title: "Discover",
      description:
        "We map the teams, workflows, compliance rules, and operational bottlenecks behind your brief so we solve the root cause—delivering clarity before code begins.",
      output: "Workflow Audit & Scope Brief",
      metric: "<strong>100%</strong> Requirements Traceability",
      badge: "01 / AUDIT",
      image: "/assets/images/home/Discover.jpg",
      alt: "MEGVICA discovery stage workflow audit and business requirements mapping"
    },
    {
      title: "Strategize",
      description:
        "Define the goals, technical architecture, milestones, and risk-mitigated roadmap that guide every engineering decision.",
      output: "Architecture & Delivery Roadmap",
      metric: "<strong>4</strong> Sprint Milestones Mapped",
      badge: "02 / BLUEPRINT",
      image: "/assets/images/home/Strategize.jpg",
      alt: "MEGVICA strategize stage architecture planning and milestone roadmap"
    },
    {
      title: "Design",
      description:
        "Shape the experience, interactive wireframes, and scalable design system before any production build begins.",
      output: "Figma UI Kit & Interactive Prototype",
      metric: "<strong>WCAG AA</strong> Contrast Verified",
      badge: "03 / DESIGN SYSTEM",
      image: "/assets/images/home/Design.jpg",
      alt: "MEGVICA design stage UI kit, wireframes, and interactive prototype"
    },
    {
      title: "Develop",
      description:
        "Build clean, modular, maintainable software around the agreed experience, security rules, and third-party integrations.",
      output: "Versioned Production Codebase",
      metric: "<strong>Zero</strong> Vendor Lock-In",
      badge: "04 / ENGINEERING",
      image: "/assets/images/home/Develop.jpg",
      alt: "MEGVICA develop stage modular software engineering and integrations"
    },
    {
      title: "Validate",
      description:
        "Test performance, accessibility, edge cases, and security directly against your original brief before anything goes live.",
      output: "QA Report & Security Sign-Off",
      metric: "<strong>99.4%</strong> Automated Check Pass",
      badge: "05 / QUALITY",
      image: "/assets/images/home/Validate.jpg",
      alt: "MEGVICA validate stage quality assurance, accessibility, and security testing"
    },
    {
      title: "Deploy",
      description:
        "Release carefully with automated CI/CD pipelines, live telemetry monitoring, and a clear instant rollback path.",
      output: "Zero-Downtime Production Release",
      metric: "<strong>CI/CD</strong> Automated Rollback",
      badge: "06 / PIPELINE",
      image: "/assets/images/home/Deploy.jpg",
      alt: "MEGVICA deploy stage automated CI/CD release and telemetry"
    },
    {
      title: "Support",
      description:
        "Maintain uptime, measure real user behavior, patch proactively, and continuously evolve your platform after launch.",
      output: "SLA Monitoring & Growth Roadmap",
      metric: "<strong>24/7</strong> Uptime Telemetry",
      badge: "07 / EVOLVE",
      image: "/assets/images/home/Support.jpg",
      alt: "MEGVICA support stage SLA monitoring and continuous platform evolution"
    }
  ];

  const AUTO_SLIDE_DELAY = 4500;
  const processSection = document.getElementById("process");
  if (!processSection) return;

  processSection.style.setProperty("--process-slide-duration", `${AUTO_SLIDE_DELAY}ms`);

  const stageButtons = processSection.querySelectorAll(".process-stage-button");
  const stageContent = document.getElementById("processStagePanel");
  const stageNumber = document.getElementById("processStageNumber");
  const stageTitle = document.getElementById("processStageTitle");
  const stageDescription = document.getElementById("processStageDescription");
  const stageOutput = document.getElementById("processStageOutput");
  const stageVisual = document.getElementById("processStageVisual");
  const stageVisualShell = document.getElementById("processVisualShell");
  const progressFill = document.getElementById("processProgressFill");
  const processAurora = document.getElementById("processAurora");
  const autoplayStatus = document.getElementById("processAutoplayStatus");

  let currentStage = 1;
  let isHoverPaused = false;
  let autoSlideTimer = null;
  let transitionTimer = null;

  function renderVisual(stage) {
    stageVisual.innerHTML = `
      <span class="process-visual-badge">${stage.badge}</span>
      <img
        class="process-stage-image"
        src="${stage.image}"
        alt="${stage.alt}"
        loading="eager"
        decoding="async"
      />
      <div class="process-visual-metric">${stage.metric}</div>
      <div class="process-scanline" aria-hidden="true"></div>
    `;
  }

  function scheduleNext() {
    clearTimeout(autoSlideTimer);
    if (isHoverPaused) return;
    autoSlideTimer = setTimeout(() => {
      const nextIndex = currentStage >= processStages.length ? 1 : currentStage + 1;
      selectStage(nextIndex);
    }, AUTO_SLIDE_DELAY);
  }

  function selectStage(stageIndex, immediate = false) {
    const stage = processStages[stageIndex - 1];
    if (!stage) return;

    currentStage = stageIndex;
    clearTimeout(transitionTimer);

    stageButtons.forEach((btn) => {
      const idx = Number(btn.dataset.stage);
      const active = idx === stageIndex;
      btn.classList.remove("is-active");
      btn.classList.toggle("is-complete", idx < stageIndex);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        void btn.offsetWidth;
        btn.classList.add("is-active");
      }
    });

    const offsetPercent = ((stageIndex - 1) / (processStages.length - 1)) * 46 - 23;
    processAurora.style.transform = `translateX(calc(-50% + ${offsetPercent}%))`;
    progressFill.style.width = `${(stageIndex / processStages.length) * 100}%`;

    if (immediate) {
      stageNumber.textContent = `STAGE ${String(stageIndex).padStart(2, "0")} / 07`;
      stageTitle.textContent = stage.title;
      stageDescription.textContent = stage.description;
      stageOutput.textContent = stage.output;
      renderVisual(stage);
      scheduleNext();
      return;
    }

    stageContent.classList.remove("is-entering");
    stageContent.classList.add("is-changing");

    transitionTimer = setTimeout(() => {
      stageNumber.textContent = `STAGE ${String(stageIndex).padStart(2, "0")} / 07`;
      stageTitle.textContent = stage.title;
      stageDescription.textContent = stage.description;
      stageOutput.textContent = stage.output;
      renderVisual(stage);

      stageContent.classList.remove("is-changing");
      void stageContent.offsetWidth;
      stageContent.classList.add("is-entering");
      scheduleNext();
    }, 280);
  }

  stageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectStage(Number(button.dataset.stage));
    });

    button.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = currentStage >= processStages.length ? 1 : currentStage + 1;
        selectStage(next);
        stageButtons[next - 1].focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = currentStage <= 1 ? processStages.length : currentStage - 1;
        selectStage(prev);
        stageButtons[prev - 1].focus();
      }
    });
  });

  document.getElementById("processPrevStage").addEventListener("click", () => {
    selectStage(currentStage <= 1 ? processStages.length : currentStage - 1);
  });

  document.getElementById("processNextStage").addEventListener("click", () => {
    selectStage(currentStage >= processStages.length ? 1 : currentStage + 1);
  });

  // Pause ONLY when cursor is on the stage visual/image beside the description
  stageVisualShell.addEventListener("mouseenter", () => {
    isHoverPaused = true;
    processSection.classList.add("is-paused");
    autoplayStatus.textContent = "Paused while inspecting image";
    clearTimeout(autoSlideTimer);
  });

  stageVisualShell.addEventListener("mouseleave", () => {
    isHoverPaused = false;
    processSection.classList.remove("is-paused");
    autoplayStatus.textContent = "Auto-advancing · Hover image to pause";
    scheduleNext();
  });

  selectStage(1, true);
})();


/* ============================================================
   SUB-SECTION 2: PARTNERS (#partners) — SPOTLIGHT, TILT & REVEAL
   ============================================================ */
(function initPartnersSection() {
  const cards = document.querySelectorAll(".partners-logo-card");
  const toast = document.getElementById("partnersTechToast");
  if (!cards.length) return;

  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  cards.forEach((card, index) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rotY = (x / rect.width - 0.5) * 10;
      const rotX = -(y / rect.height - 0.5) * 10;
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

    card.addEventListener("click", () => {
      showToast(`${card.dataset.tech} — ${card.dataset.role}`);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showToast(`${card.dataset.tech} — ${card.dataset.role}`);
      }
    });

    if (!("IntersectionObserver" in window)) {
      setTimeout(() => card.classList.add("is-visible"), index * 90);
    }
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target;
            const idx = Array.from(cards).indexOf(card);
            setTimeout(() => card.classList.add("is-visible"), idx * 80);
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((c) => observer.observe(c));
  }
})();


/* ============================================================
   BACKGROUND VIDEO HELPER — Muted autoplay & tab pause
   ============================================================ */
(function initProcessBgVideo() {
  const video = document.getElementById("processBgVideo");
  if (!video) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  video.muted = true;

  if (prefersReduced) {
    video.pause();
    return;
  }

  video.play().catch(() => {});

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  });
})();



//Shravani-Buisness//

const categoryButtons = document.querySelectorAll(".category-item");
const recommendationCards = document.querySelectorAll(".recommendation-card");
let activeCardIndex = 0;
// Show the selected recommendation card
function showRecommendation(index) {
    if (
        index < 0 ||
        index >= recommendationCards.length ||
        index >= categoryButtons.length
    ) {
        return;
    }

    // Remove active state from all buttons
    categoryButtons.forEach((button) => {
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");
    });

    // Activate the selected button
    categoryButtons[index].classList.add("active");
    categoryButtons[index].setAttribute("aria-pressed", "true");

    // Hide all recommendation cards
    recommendationCards.forEach((card) => {
        card.style.display = "none";
    });

    // Show the selected card
    const selectedCard = recommendationCards[index];
    selectedCard.style.display = "block";

    // Smooth entrance animation
    selectedCard.animate(
        [
            {
                opacity: 0,
                transform: "translateY(15px)"
            },
            {
                opacity: 1,
                transform: "translateY(0)"
            }
        ],
        {
            duration: 450,
            easing: "ease-out"
        }
    );

    activeCardIndex = index;
}

// Add events to category buttons
categoryButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        showRecommendation(index);
    });

    button.addEventListener("mouseenter", () => {
        showRecommendation(index);
    });

    button.addEventListener("focus", () => {
        showRecommendation(index);
    });
});

if (categoryButtons.length && recommendationCards.length) {
    showRecommendation(0);
}

// Industry Slider
const industrySlider = document.getElementById("industrySlider");
const industryPrev = document.getElementById("industryPrev");
const industryNext = document.getElementById("industryNext");

if (industrySlider) {
    const originalCards = Array.from(
        industrySlider.querySelectorAll(".industry-card")
    );

    // Duplicate cards to create a continuous loop
    originalCards.forEach(card => {
        const clone = card.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");

        clone.querySelectorAll("a, button, input, select, textarea").forEach(element => {
            element.setAttribute("tabindex", "-1");
        });

        industrySlider.appendChild(clone);
    });

    let position = 0;
    let speed = 65;
    let lastTime = 0;
    let isPaused = false;
    let isAnimating = false;

    function getLoopWidth() {
        return industrySlider.scrollWidth / 2;
    }

    function animateSlider(timestamp) {
        if (!lastTime) {
            lastTime = timestamp;
        }

        const deltaTime = (timestamp - lastTime) / 1000;
        lastTime = timestamp;

        if (!isPaused && !isAnimating) {
            position += speed * deltaTime;

            const loopWidth = getLoopWidth();

            if (position >= loopWidth) {
                position -= loopWidth;
            }

            industrySlider.scrollLeft = position;
        }

        requestAnimationFrame(animateSlider);
    }

    function moveByCard(direction) {
        if (isAnimating) return;

        const card = originalCards[0];

        if (!card) return;

        const styles = getComputedStyle(industrySlider);
        const gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;
        const step = card.getBoundingClientRect().width + gap;

        isAnimating = true;

        const startPosition = position;
        const targetPosition = startPosition + (step * direction);
        const startTime = performance.now();
        const duration = 450;

        function move(timestamp) {
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            position = startPosition +
                (targetPosition - startPosition) * easedProgress;

            const loopWidth = getLoopWidth();

            if (position < 0) {
                position += loopWidth;
            }

            if (position >= loopWidth) {
                position -= loopWidth;
            }

            industrySlider.scrollLeft = position;

            if (progress < 1) {
                requestAnimationFrame(move);
            } else {
                isAnimating = false;
            }
        }

        requestAnimationFrame(move);
    }

    if (industryPrev) {
        industryPrev.addEventListener("click", () => moveByCard(-1));
    }

    if (industryNext) {
        industryNext.addEventListener("click", () => moveByCard(1));
    }

    // Pause when the mouse enters the slider
    industrySlider.addEventListener("mouseenter", () => {
        isPaused = true;
    });

    industrySlider.addEventListener("mouseleave", () => {
        isPaused = false;
    });

    document.addEventListener("visibilitychange", () => {
        isPaused = document.hidden;
        lastTime = 0;
    });

    requestAnimationFrame(animateSlider);
}
document.querySelectorAll(".industry-card").forEach(card => {
    card.addEventListener("click", function (e) {
        const link = this.querySelector(".industry-card-arrow");
        if (link) {
            window.location.href = link.href;
        }
    });
});

//Kartik//
/*let acc = document.getElementsByClassName("accordion");

for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
        this.classList.toggle("is-active");

        const panel = this.nextElementSibling;

        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
}
window.addEventListener("resize", function () {

    for (let i = 0; i < acc.length; i++) {

        const panel = acc[i].nextElementSibling;

        if (acc[i].classList.contains("is-active")) {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }

    }

});*/