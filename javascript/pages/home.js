//Pradnya//
const homeServicesSection = document.querySelector(".home-services-section");

if (homeServicesSection) {
    const homeServicesTabs = homeServicesSection.querySelectorAll(".home-services-tab");
    const homeServicesTrack = homeServicesSection.querySelector(".home-services-track");
    const homeServicesSlider = homeServicesSection.querySelector(".home-services-slider");
    const homeServicesTotalSlides = homeServicesTabs.length;
    let homeServicesCurrentIndex = 0;
    let homeServicesAutoSlide;

    function homeServicesShowSlide(index) {
        homeServicesCurrentIndex = index;
        homeServicesTrack.style.transform = `translateX(-${index * 25}%)`;

        homeServicesTabs.forEach((tab, i) => {
            tab.classList.toggle("is-active", i === index);
        });
    }

    function homeServicesStartAutoSlide() {
        clearInterval(homeServicesAutoSlide);

        homeServicesAutoSlide = setInterval(() => {
            const nextIndex = (homeServicesCurrentIndex + 1) % homeServicesTotalSlides;
            homeServicesShowSlide(nextIndex);
        }, 4500);
    }

    homeServicesTabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {
            homeServicesShowSlide(index);
            homeServicesStartAutoSlide();
        });
    });

    homeServicesSlider.addEventListener("mouseenter", () => {
        clearInterval(homeServicesAutoSlide);
    });

    homeServicesSlider.addEventListener("mouseleave", () => {
        homeServicesStartAutoSlide();
    });

    homeServicesShowSlide(0);
    homeServicesStartAutoSlide();
}

//Sujal//
const items = [
    {
        img: 3183186,
        topic: "Technology",
        author: "Sample Operations Lead",
        quote: "The team made a complex requirement feel structured and manageable."
    },
    {
        img: 7213187,
        topic: "Digital Experience",
        author: "Sample Product Lead",
        quote: "The design approach kept our users at the centre of every decision, creating a clearer direction for our digital product."
    },
    {
        img: 8134161,
        topic: "Business Consulting",
        author: "Sample Business Owner",
        quote: "Clear communication helped us understand the next step throughout the planning and delivery process."
    },
    {
        img: 7652058,
        topic: "Website Development",
        author: "Sample Marketing Lead",
        quote: "The focus on user experience and business objectives gave us a more meaningful direction for our website."
    },
    {
        img: 1181311,
        topic: "Business Automation",
        author: "Sample Business Operations Manager",
        quote: "The proposed workflows helped us identify where manual processes could become more structured."
    },
    {
        img: 5990265,
        topic: "Creative Design",
        author: "Sample Brand Manager",
        quote: "The creative direction brought consistency and purpose to the way our brand could be presented."
    }
];

// Pexels photo ID -> image link
const photoUrl = id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const DURATION = 6000;
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");

let current = 2;
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let elapsed = 0;
let last = null;
let timer;

function render() {
    const item = items[current];

    $("Perspectives-photo").src = photoUrl(item.img);
    $("Perspectives-tag-text").textContent = `FEATURED · SAMPLE TESTIMONIAL · ${item.topic.toUpperCase()}`;
    $("Perspectives-quote").textContent = item.quote;
    $("Perspectives-author").textContent = item.author;

    document.querySelectorAll(".Perspectives-count").forEach(el => {
        el.textContent = `${pad(current + 1)} / ${pad(items.length)}`;
    });

    renderCards();
}

function renderCards() {
    const others = items
        .map((item, i) => ({ ...item, i }))
        .filter(x => x.i !== current);

    $("Perspectives-cards").innerHTML = others.slice(0, 3).map(x => `
        <article class="Perspectives-card">
            <h3>SAMPLE TESTIMONIAL · ${x.topic.toUpperCase()}</h3>
            <p>“${x.quote}”</p>
            <footer>
                <span>— ${x.author}</span>
                <button data-index="${x.i}">Feature ↗</button>
            </footer>
        </article>
    `).join("");
}

function go(index) {
    current = (index + items.length) % items.length;
    elapsed = 0;

    $("Perspectives-feature").classList.add("Perspectives-fade");
    $("Perspectives-cards").classList.add("Perspectives-fade");

    clearTimeout(timer);

    timer = setTimeout(() => {
        render();

        $("Perspectives-feature").classList.remove("Perspectives-fade");
        $("Perspectives-cards").classList.remove("Perspectives-fade");
    }, 350);
}

function tick(now) {
    if (playing && last !== null) {
        elapsed += now - last;
    }

    last = now;

    if (elapsed >= DURATION) {
        go(current + 1);
    }

    $("Perspectives-bar").style.width = `${(elapsed / DURATION) * 100}%`;

    requestAnimationFrame(tick);
}

function setPlaying(value) {
    playing = value;

    $("Perspectives-play").textContent = playing ? "❚❚" : "▶";
    $("Perspectives-play").setAttribute("aria-label", playing ? "Pause" : "Play");
}

document.querySelectorAll(".Perspectives-prev").forEach(b => {
    b.onclick = () => go(current - 1);
});

document.querySelectorAll(".Perspectives-next").forEach(b => {
    b.onclick = () => go(current + 1);
});

$("Perspectives-play").onclick = () => setPlaying(!playing);

$("Perspectives-cards").onclick = e => {
    const button = e.target.closest("[data-index]");

    if (button) {
        go(Number(button.dataset.index));
    }
};

// Preload photos so slides don't flash blank
items.forEach(x => {
    new Image().src = photoUrl(x.img);
});

setPlaying(playing);
render();
requestAnimationFrame(tick);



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
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <g opacity="0.25" stroke="#38bdf8" stroke-width="1">
            <path d="M40 80 H520 M40 160 H520 M40 240 H520"/>
            <path d="M140 30 V285 M280 30 V285 M420 30 V285"/>
          </g>
          <path class="process-flow-line" d="M110 158 C170 95, 220 95, 280 158 C340 220, 390 220, 450 158" stroke="#00b8f0" stroke-width="2.5"/>
          <rect x="64" y="128" width="92" height="60" rx="12" fill="#0d234a" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="110" y="162" text-anchor="middle" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="12" font-weight="600">Stakeholders</text>
          <circle class="process-pulse-ring" cx="280" cy="158" r="46" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="280" cy="158" r="36" fill="#0f2d5e" stroke="#00b8f0" stroke-width="2"/>
          <circle class="process-spin-slow" cx="280" cy="158" r="54" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="5 7"/>
          <text x="280" y="162" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-size="12" font-weight="700">Audit</text>
          <rect x="404" y="128" width="92" height="60" rx="12" fill="#0d234a" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="450" y="162" text-anchor="middle" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="12" font-weight="600">Scope Brief</text>
        </svg>`
    },
    {
      title: "Strategize",
      description:
        "Define the goals, technical architecture, milestones, and risk-mitigated roadmap that guide every engineering decision.",
      output: "Architecture & Delivery Roadmap",
      metric: "<strong>4</strong> Sprint Milestones Mapped",
      badge: "02 / BLUEPRINT",
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <path class="process-flow-line" d="M90 220 L210 155 L340 185 L470 95" stroke="#38bdf8" stroke-width="3"/>
          <circle cx="90" cy="220" r="10" fill="#1d4ed8" stroke="#bae6fd" stroke-width="2"/>
          <circle cx="210" cy="155" r="10" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
          <circle cx="340" cy="185" r="10" fill="#00b8f0" stroke="#ffffff" stroke-width="2"/>
          <circle class="process-pulse-ring" cx="470" cy="95" r="22" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="470" cy="95" r="14" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>
          <rect x="65" y="242" width="54" height="22" rx="6" fill="#0d234a" stroke="#38bdf8" stroke-opacity="0.4"/>
          <text x="92" y="257" text-anchor="middle" fill="#bae6fd" font-family="Inter,sans-serif" font-size="10" font-weight="600">Q1</text>
          <rect x="183" y="114" width="54" height="22" rx="6" fill="#0d234a" stroke="#38bdf8" stroke-opacity="0.4"/>
          <text x="210" y="129" text-anchor="middle" fill="#bae6fd" font-family="Inter,sans-serif" font-size="10" font-weight="600">MVP</text>
          <rect x="313" y="206" width="54" height="22" rx="6" fill="#0d234a" stroke="#38bdf8" stroke-opacity="0.4"/>
          <text x="340" y="221" text-anchor="middle" fill="#bae6fd" font-family="Inter,sans-serif" font-size="10" font-weight="600">Scale</text>
          <rect x="440" y="54" width="60" height="22" rx="6" fill="#0284c7"/>
          <text x="470" y="69" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-size="10" font-weight="700">Launch</text>
        </svg>`
    },
    {
      title: "Design",
      description:
        "Shape the experience, interactive wireframes, and scalable design system before any production build begins.",
      output: "Figma UI Kit & Interactive Prototype",
      metric: "<strong>WCAG AA</strong> Contrast Verified",
      badge: "03 / DESIGN SYSTEM",
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <rect x="92" y="52" width="376" height="212" rx="16" fill="#0a1c3b" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
          <rect x="116" y="76" width="120" height="164" rx="10" fill="#0e2752"/>
          <rect class="process-bar-pulse" x="130" y="94" width="68" height="10" rx="5" fill="#38bdf8"/>
          <rect class="process-bar-pulse" style="animation-delay:0.35s" x="130" y="114" width="90" height="8" rx="4" fill="#1e40af"/>
          <rect class="process-bar-pulse" style="animation-delay:0.7s" x="130" y="132" width="76" height="8" rx="4" fill="#1e40af"/>
          <path class="process-flow-line" d="M236 113 H256 M350 150 V166" stroke="#00b8f0" stroke-width="2.5"/>
          <g class="process-float-soft">
            <rect x="256" y="76" width="188" height="74" rx="10" fill="#0e2752" stroke="#00b8f0" stroke-width="1.5"/>
            <circle class="process-pulse-ring" cx="290" cy="113" r="22" stroke="#38bdf8" stroke-width="1.6"/>
            <circle cx="290" cy="113" r="18" fill="#00b8f0" fill-opacity="0.22" stroke="#38bdf8"/>
            <rect x="322" y="100" width="96" height="10" rx="5" fill="#e0f2fe"/>
            <rect x="322" y="118" width="64" height="8" rx="4" fill="#7dd3fc" fill-opacity="0.5"/>
          </g>
          <rect x="256" y="166" width="88" height="74" rx="10" fill="#0e2752" stroke="#38bdf8" stroke-opacity="0.28"/>
          <rect x="356" y="166" width="88" height="74" rx="10" fill="#0e2752" stroke="#38bdf8" stroke-opacity="0.28"/>
        </svg>`
    },
    {
      title: "Develop",
      description:
        "Build clean, modular, maintainable software around the agreed experience, security rules, and third-party integrations.",
      output: "Versioned Production Codebase",
      metric: "<strong>Zero</strong> Vendor Lock-In",
      badge: "04 / ENGINEERING",
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <rect x="82" y="58" width="396" height="198" rx="14" fill="#050f24" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1.5"/>
          <circle cx="106" cy="78" r="5" fill="#38bdf8" opacity="0.7"/>
          <circle cx="122" cy="78" r="5" fill="#0284c7" opacity="0.7"/>
          <circle cx="138" cy="78" r="5" fill="#1d4ed8" opacity="0.7"/>
          <line x1="82" y1="94" x2="478" y2="94" stroke="#38bdf8" stroke-opacity="0.2"/>
          <rect class="process-bar-pulse" x="108" y="116" width="110" height="10" rx="5" fill="#38bdf8"/>
          <rect class="process-bar-pulse" style="animation-delay:0.25s" x="128" y="138" width="180" height="10" rx="5" fill="#1d4ed8"/>
          <rect class="process-bar-pulse" style="animation-delay:0.5s" x="128" y="160" width="210" height="10" rx="5" fill="#0284c7"/>
          <rect class="process-bar-pulse" style="animation-delay:0.75s" x="128" y="182" width="145" height="10" rx="5" fill="#7dd3fc" opacity="0.85"/>
          <rect class="process-bar-pulse" style="animation-delay:1s" x="108" y="204" width="90" height="10" rx="5" fill="#38bdf8" opacity="0.6"/>
          <path class="process-flow-line" d="M312 165 H376" stroke="#00b8f0" stroke-width="2.5"/>
          <circle class="process-pulse-ring" cx="415" cy="177" r="36" stroke="#38bdf8" stroke-width="1.5"/>
          <rect class="process-float-soft" x="380" y="148" width="70" height="58" rx="10" fill="#0c2650" stroke="#00b8f0" stroke-width="1.8"/>
          <text x="415" y="182" text-anchor="middle" fill="#38bdf8" font-family="Inter,sans-serif" font-size="14" font-weight="700">&lt;/&gt;</text>
        </svg>`
    },
    {
      title: "Validate",
      description:
        "Test performance, accessibility, edge cases, and security directly against your original brief before anything goes live.",
      output: "QA Report & Security Sign-Off",
      metric: "<strong>99.4%</strong> Automated Check Pass",
      badge: "05 / QUALITY",
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <path class="process-flow-line" d="M164 104 L208 134 M352 184 L396 210" stroke="#38bdf8" stroke-width="2"/>
          <circle class="process-spin-slow" cx="280" cy="158" r="106" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 10"/>
          <circle class="process-pulse-ring" cx="280" cy="158" r="88" stroke="#00b8f0" stroke-width="2.5"/>
          <circle cx="280" cy="158" r="88" stroke="#1d4ed8" stroke-width="10" opacity="0.35"/>
          <circle cx="280" cy="158" r="88" stroke="#00b8f0" stroke-width="10" stroke-linecap="round" stroke-dasharray="470 560" transform="rotate(-90 280 158)"/>
          <path class="process-float-soft" d="M248 158 L270 180 L314 134" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <rect class="process-float-soft" x="74" y="88" width="90" height="32" rx="16" fill="#0d234a" stroke="#38bdf8" stroke-opacity="0.5"/>
          <text x="119" y="108" text-anchor="middle" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="11" font-weight="600">Speed ✓</text>
          <rect class="process-float-soft" style="animation-delay:0.8s" x="396" y="196" width="90" height="32" rx="16" fill="#0d234a" stroke="#38bdf8" stroke-opacity="0.5"/>
          <text x="441" y="216" text-anchor="middle" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="11" font-weight="600">Security ✓</text>
        </svg>`
    },
    {
      title: "Deploy",
      description:
        "Release carefully with automated CI/CD pipelines, live telemetry monitoring, and a clear instant rollback path.",
      output: "Zero-Downtime Production Release",
      metric: "<strong>CI/CD</strong> Automated Rollback",
      badge: "06 / PIPELINE",
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <path class="process-flow-line" d="M100 158 H460" stroke="#00b8f0" stroke-width="3"/>
          <rect x="64" y="122" width="110" height="72" rx="12" fill="#0d234a" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="119" y="162" text-anchor="middle" fill="#bae6fd" font-family="Inter,sans-serif" font-size="13" font-weight="600">Build</text>
          <rect x="225" y="122" width="110" height="72" rx="12" fill="#0f2d5e" stroke="#00b8f0" stroke-width="1.5"/>
          <text x="280" y="162" text-anchor="middle" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="13" font-weight="600">Test</text>
          <circle class="process-pulse-ring" cx="441" cy="158" r="52" stroke="#38bdf8" stroke-width="2"/>
          <rect x="386" y="122" width="110" height="72" rx="12" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
          <text x="441" y="162" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-size="13" font-weight="700">Deploy</text>
        </svg>`
    },
    {
      title: "Support",
      description:
        "Maintain uptime, measure real user behavior, patch proactively, and continuously evolve your platform after launch.",
      output: "SLA Monitoring & Growth Roadmap",
      metric: "<strong>24/7</strong> Uptime Telemetry",
      badge: "07 / EVOLVE",
      svg: `
        <svg viewBox="0 0 560 315" fill="none" aria-hidden="true">
          <g opacity="0.2" stroke="#38bdf8" stroke-width="1">
            <path d="M52 120 H508 M52 180 H508 M52 240 H508"/>
          </g>
          <path d="M52 220 C120 218, 145 140, 210 150 C275 160, 295 100, 360 112 C425 124, 445 78, 508 72 L508 265 L52 265 Z" fill="#0284c7" fill-opacity="0.16"/>
          <path d="M52 220 C120 218, 145 140, 210 150 C275 160, 295 100, 360 112 C425 124, 445 78, 508 72" stroke="#00b8f0" stroke-width="3.5" stroke-linecap="round"/>
          <path class="process-flow-line" d="M52 220 C120 218, 145 140, 210 150 C275 160, 295 100, 360 112 C425 124, 445 78, 508 72" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
          <circle class="process-pulse-ring" cx="360" cy="112" r="14" stroke="#38bdf8" stroke-width="1.8"/>
          <circle cx="360" cy="112" r="7" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
          <circle class="process-pulse-ring" cx="508" cy="72" r="18" stroke="#00b8f0" stroke-width="2"/>
          <circle cx="508" cy="72" r="8" fill="#00b8f0" stroke="#fff" stroke-width="2.5"/>
        </svg>`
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
      ${stage.svg}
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