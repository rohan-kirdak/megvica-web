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
  let isInView = true;
  let servicesRafId = null;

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
    servicesRafId = null;
    if (isPaused || !isInView || document.hidden) return;

    const dt = now - lastFrame;
    lastFrame = now;
    elapsed += dt;
    const pct = Math.min((elapsed / DURATION) * 100, 100);
    const activeTab = homeServicesTabs[homeServicesCurrentIndex];
    if (activeTab) {
      activeTab.style.setProperty("--progress", `${pct}%`);
    }

    if (elapsed >= DURATION) {
      homeServicesShowSlide(homeServicesCurrentIndex + 1);
    }

    servicesRafId = requestAnimationFrame(homeServicesLoop);
  }

  function updateServicesLoop() {
    if (!isPaused && isInView && !document.hidden) {
      if (servicesRafId === null) {
        lastFrame = performance.now();
        servicesRafId = requestAnimationFrame(homeServicesLoop);
      }
    } else if (servicesRafId !== null) {
      cancelAnimationFrame(servicesRafId);
      servicesRafId = null;
    }
  }

  homeServicesTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => homeServicesShowSlide(i));
    tab.addEventListener("mouseenter", () => { isPaused = true; updateServicesLoop(); });
    tab.addEventListener("mouseleave", () => { isPaused = false; updateServicesLoop(); });
  });

  homeServicesSlides.forEach((slide, i) => {
    slide.addEventListener("click", () => {
      if (i !== homeServicesCurrentIndex) {
        homeServicesShowSlide(i);
      }
    });
  });

  if (homeServicesSlider) {
    homeServicesSlider.addEventListener("mouseenter", () => { isPaused = true; updateServicesLoop(); });
    homeServicesSlider.addEventListener("mouseleave", () => { isPaused = false; updateServicesLoop(); });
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
  if ("IntersectionObserver" in window) {
    const servicesObserver = new IntersectionObserver(entries => {
      isInView = entries[0].isIntersecting;
      updateServicesLoop();
    }, { threshold: 0.05 });
    servicesObserver.observe(homeServicesSection);
  } else {
    updateServicesLoop();
  }
  document.addEventListener("visibilitychange", updateServicesLoop);
}

//Sujal//
const ROW1 = [
  { hue: 214, img: 'https://media.istockphoto.com/id/1758823939/photo/african-american-customer-providing-five-satisfaction-ratings-customer-service-evaluation.jpg?s=612x612&w=0&k=20&c=t3ALREwkwN40ZAFRPbtWAZe_63wq0kh73Bfixq6_2V4=', tag: 'FEATURED · SAMPLE TESTIMONIAL · SOFTWARE DEVELOPMENT', quote: 'Their software development team turned a complex requirement into a clear, manageable plan and delivered it with confidence.', name: 'Sample Operations Lead', role: 'Illustrative feedback · client attribution added on approval' },
  { hue: 224, img: 'https://images.pexels.com/photos/34140/pexels-photo.jpg', tag: 'FEATURED · SAMPLE TESTIMONIAL · UI/UX DESIGN', quote: 'Their UI/UX design process put our users first, giving our digital product a clearer direction and an easier experience.', name: 'Sample Product Lead', role: 'Illustrative feedback · client attribution added on approval' },
  { hue: 206, img: 'https://images.pexels.com/photos/36765999/pexels-photo-36765999.jpeg', tag: 'FEATURED · SAMPLE TESTIMONIAL · BUSINESS & IT CONSULTING', quote: 'Clear communication and practical business consulting made every step of planning and delivery easy to understand.', name: 'Sample Business Owner', role: 'Illustrative feedback · client attribution added on approval' },
  { hue: 230, img: 'https://images.pexels.com/photos/8524940/pexels-photo-8524940.jpeg', tag: 'FEATURED · SAMPLE TESTIMONIAL · CUSTOM WEB DEVELOPMENT', quote: 'Their web development team balanced user experience with business goals, giving our website a clearer purpose.', name: 'Sample Marketing Lead', role: 'Illustrative feedback · client attribution added on approval' },
  { hue: 218, img: 'https://images.pexels.com/photos/936137/pexels-photo-936137.jpeg', tag: 'FEATURED · SAMPLE TESTIMONIAL · WORKFLOW AUTOMATION', quote: 'The workflow automation plan showed us which manual processes to streamline and how to make them more structured.', name: 'Sample Business Operations Manager', role: 'Illustrative feedback · client attribution added on approval' },
  { hue: 210, img: 'https://images.pexels.com/photos/4348394/pexels-photo-4348394.jpeg', tag: 'FEATURED · SAMPLE TESTIMONIAL · BRAND IDENTITY DESIGN', quote: 'Their brand identity design brought consistency and purpose to how our company presents itself across every channel.', name: 'Sample Brand Manager', role: 'Illustrative feedback · client attribution added on approval' }
];
const SPEED = 0.12;   // cards per second (lower = slower; 0.12 = one card every ~8 seconds)

/* ================== LOGIC (no need to edit) ================== */
const $ = s => document.querySelector(s);
const n = ROW1.length;
const st = s => `--hue:${s.hue};${s.img ? `--img:url('${s.img}')` : ''}`;

const track = $('#testimonialTrack');
const stage = $('#testimonialStage');
const prevBtn = $('#prevBtn');
const nextBtn = $('#nextBtn');

if (track && stage && prevBtn && nextBtn) {
  track.innerHTML = ROW1.map(s => `
  <article class="testimonial-card ${s.img ? '' : 'is-placeholder'}" style="${st(s)}" aria-roledescription="slide"><div class="testimonial-card-inner">
    <div class="testimonial-media"><div class="testimonial-image"></div></div>
    <div class="testimonial-content"><div class="testimonial-tag">${s.tag}</div><p class="testimonial-quote">“${s.quote}”</p><div class="testimonial-author"><b>${s.name}</b><span>${s.role}</span></div></div>
  </div></article>`).join('');

  const cards = [...document.querySelectorAll('.testimonial-card')];
  const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;   // visitors who prefer no motion: arrows only
  let pos = 0, vel = reduceMotion ? 0 : SPEED, nudge = 0, hovering = false, isInView = true, testimonialRafId = null;
  let last = performance.now(), offs = [];

  function drawCards() {
    cards.forEach((el, i) => {
      let o = i - pos; o -= n * Math.round(o / n);
      const a = Math.abs(o); offs[i] = o;
      el.style.setProperty('--o', o.toFixed(3)); el.style.setProperty('--a', a.toFixed(3));
      el.style.setProperty('--op', (a <= 2 ? 1 - a * .22 : Math.max(0, (3 - a) * .56)).toFixed(3));
      el.style.zIndex = Math.round(100 - a * 10);
    });
  }

  function frame(now) {
    testimonialRafId = null;
    if (!isInView || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    vel += ((hovering || reduceMotion ? 0 : SPEED) - vel) * (1 - Math.exp(-dt * 4));   // eases to a stop / back to speed
    const take = nudge * (1 - Math.exp(-dt * 5)); nudge -= take;
    pos += vel * dt + take;
    drawCards();
    const settled = (hovering || reduceMotion) && Math.abs(vel) < 0.001 && Math.abs(nudge) < 0.001;
    if (!settled) testimonialRafId = requestAnimationFrame(frame);
  }

  function updateTestimonialLoop() {
    if (isInView && !document.hidden) {
      if (testimonialRafId === null) {
        last = performance.now();
        testimonialRafId = requestAnimationFrame(frame);
      }
    } else if (testimonialRafId !== null) {
      cancelAnimationFrame(testimonialRafId);
      testimonialRafId = null;
    }
  }

  drawCards();
  const testimonialSection = stage.closest('section') || stage;
  if ('IntersectionObserver' in window) {
    const testimonialObserver = new IntersectionObserver(entries => {
      isInView = entries[0].isIntersecting;
      updateTestimonialLoop();
    }, { threshold: 0.05 });
    testimonialObserver.observe(testimonialSection);
  } else {
    updateTestimonialLoop();
  }
  document.addEventListener('visibilitychange', updateTestimonialLoop);

  /* pointer anywhere on the slider -> it stays still; pointer leaves -> it moves again */
  stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
  stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hovering = false; updateTestimonialLoop(); } });

  prevBtn.addEventListener('click', () => { nudge += Math.round(pos) - pos - 1; updateTestimonialLoop(); });
  nextBtn.addEventListener('click', () => { nudge += Math.round(pos) - pos + 1; updateTestimonialLoop(); });
  testimonialSection.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
  });
  let sx = null;
  stage.addEventListener('pointerdown', e => sx = e.clientX);
  stage.addEventListener('pointerup', e => {
    if (sx === null) return;
    const d = e.clientX - sx; sx = null;
    if (Math.abs(d) > 50) { nudge += d < 0 ? 1 : -1; updateTestimonialLoop(); }               // swipe
    else if (Math.abs(d) < 8 && e.target instanceof Element) {                                 // click a side card -> bring to centre
      const i = cards.indexOf(e.target.closest('.testimonial-card'));
      if (i > -1 && Math.abs(offs[i]) > 0.5) { nudge += offs[i]; updateTestimonialLoop(); }
    }
  });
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
  const prevStageBtn = document.getElementById("processPrevStage");
  const nextStageBtn = document.getElementById("processNextStage");

  if (
    !stageButtons.length ||
    !stageContent ||
    !stageNumber ||
    !stageTitle ||
    !stageDescription ||
    !stageOutput ||
    !stageVisual ||
    !stageVisualShell ||
    !progressFill ||
    !processAurora ||
    !autoplayStatus ||
    !prevStageBtn ||
    !nextStageBtn
  ) {
    return;
  }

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

  prevStageBtn.addEventListener("click", () => {
    selectStage(currentStage <= 1 ? processStages.length : currentStage - 1);
  });

  nextStageBtn.addEventListener("click", () => {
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

  video.play().catch(() => { });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      video.pause();
    } else {
      video.play().catch(() => { });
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
  let isHovered = false;
  let isInView = true;
  let isAnimating = false;
  let sliderRafId = null;

  function getLoopWidth() {
    return industrySlider.scrollWidth / 2;
  }

  function animateSlider(timestamp) {
    sliderRafId = null;
    if (isHovered || isAnimating || !isInView || document.hidden) return;

    if (!lastTime) {
      lastTime = timestamp;
    }

    const deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    position += speed * deltaTime;

    const loopWidth = getLoopWidth();

    if (position >= loopWidth) {
      position -= loopWidth;
    }

    industrySlider.scrollLeft = position;

    sliderRafId = requestAnimationFrame(animateSlider);
  }

  function updateSliderLoop() {
    if (!isHovered && !isAnimating && isInView && !document.hidden) {
      if (sliderRafId === null) {
        lastTime = 0;
        sliderRafId = requestAnimationFrame(animateSlider);
      }
    } else if (sliderRafId !== null) {
      cancelAnimationFrame(sliderRafId);
      sliderRafId = null;
    }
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
        updateSliderLoop();
      }
    }

    updateSliderLoop();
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
    isHovered = true;
    updateSliderLoop();
  });

  industrySlider.addEventListener("mouseleave", () => {
    isHovered = false;
    updateSliderLoop();
  });

  document.addEventListener("visibilitychange", updateSliderLoop);

  industrySlider.querySelectorAll(".industry-card").forEach(card => {
    card.addEventListener("click", function () {
      const link = this.querySelector(".industry-card-arrow");
      if (link) {
        window.location.href = link.href;
      }
    });
  });

  if ("IntersectionObserver" in window) {
    const sliderObserver = new IntersectionObserver(entries => {
      isInView = entries[0].isIntersecting;
      updateSliderLoop();
    }, { threshold: 0.05 });
    sliderObserver.observe(industrySlider);
  } else {
    updateSliderLoop();
  }
}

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