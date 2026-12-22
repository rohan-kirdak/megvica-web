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
 
$('#testimonialTrack').innerHTML = ROW1.map(s => `
  <article class="testimonial-card ${s.img ? '' : 'is-placeholder'}" style="${st(s)}" aria-roledescription="slide"><div class="testimonial-card-inner">
    <div class="testimonial-media"><div class="testimonial-image"></div></div>
    <div class="testimonial-content"><div class="testimonial-tag">${s.tag}</div><p class="testimonial-quote">“${s.quote}”</p><div class="testimonial-author"><b>${s.name}</b><span>${s.role}</span></div></div>
  </div></article>`).join('');
 
const stage = $('#testimonialStage');
const cards = [...document.querySelectorAll('.testimonial-card')];
const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;   // visitors who prefer no motion: arrows only
let pos = 0, vel = reduceMotion ? 0 : SPEED, nudge = 0, hovering = false;
let last = performance.now(), offs = [];
 
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  vel += ((hovering || reduceMotion ? 0 : SPEED) - vel) * (1 - Math.exp(-dt * 4));   // eases to a stop / back to speed
  const take = nudge * (1 - Math.exp(-dt * 5)); nudge -= take;
  pos += vel * dt + take;
  cards.forEach((el, i) => {
    let o = i - pos; o -= n * Math.round(o / n);
    const a = Math.abs(o); offs[i] = o;
    el.style.setProperty('--o', o.toFixed(3)); el.style.setProperty('--a', a.toFixed(3));
    el.style.setProperty('--op', (a <= 2 ? 1 - a * .22 : Math.max(0, (3 - a) * .56)).toFixed(3));
    el.style.zIndex = Math.round(100 - a * 10);
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(t => { last = t; frame(t); });
 
/* pointer anywhere on the slider -> it stays still; pointer leaves -> it moves again */
stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hovering = false; });
 
$('#prevBtn').onclick = () => nudge += Math.round(pos) - pos - 1;
$('#nextBtn').onclick = () => nudge += Math.round(pos) - pos + 1;
addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#nextBtn').click(); if (e.key === 'ArrowLeft') $('#prevBtn').click(); });
let sx = null;
stage.addEventListener('pointerdown', e => sx = e.clientX);
stage.addEventListener('pointerup', e => {
  if (sx === null) return;
  const d = e.clientX - sx; sx = null;
  if (Math.abs(d) > 50) nudge += d < 0 ? 1 : -1;                 // swipe
  else if (Math.abs(d) < 8) {                                    // click a side card -> bring to centre
    const i = cards.indexOf(e.target.closest('.testimonial-card'));
    if (i > -1 && Math.abs(offs[i]) > 0.5) nudge += offs[i];
  }
}); 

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
          <defs>
            <clipPath id="stage1Lens">
              <circle cx="280" cy="158" r="96"/>
            </clipPath>
          </defs>
          <!-- Topographic audit contours (drift slowly horizontally) -->
          <g class="stg-drift-x">
            <path d="M-40 120 C80 70, 180 185, 300 115 C420 45, 520 155, 620 105" stroke="#38bdf8" stroke-opacity="0.22" stroke-width="1.5"/>
            <path d="M-40 175 C90 135, 190 230, 310 170 C430 110, 520 210, 620 165" stroke="#00b8f0" stroke-opacity="0.32" stroke-width="1.8"/>
            <path d="M-40 230 C85 200, 175 270, 305 220 C425 175, 520 250, 620 215" stroke="#7dd3fc" stroke-opacity="0.18" stroke-width="1.2"/>
          </g>
          <!-- Magnified insight lens with sweeping radar/aperture reticle -->
          <g clip-path="url(#stage1Lens)">
            <circle cx="280" cy="158" r="96" fill="#071936" fill-opacity="0.72"/>
            <g class="stg-sweep" style="transform-origin:280px 158px">
              <path d="M280 158 L280 62 A96 96 0 0 1 363 110 Z" fill="#38bdf8" fill-opacity="0.18"/>
            </g>
            <circle cx="238" cy="136" r="5" fill="#7dd3fc" class="stg-ping"/>
            <circle cx="322" cy="182" r="6" fill="#00b8f0" class="stg-ping" style="animation-delay:0.9s"/>
            <circle cx="294" cy="126" r="4" fill="#e0f2fe" class="stg-ping" style="animation-delay:1.7s"/>
          </g>
          <circle cx="280" cy="158" r="96" stroke="#38bdf8" stroke-width="1.8"/>
          <path d="M280 46 V72 M280 244 V270 M168 158 H194 M366 158 H392" stroke="#7dd3fc" stroke-opacity="0.6" stroke-width="1.5"/>
          <text x="58" y="64" fill="#7dd3fc" font-family="Inter,sans-serif" font-size="10" letter-spacing="0.18em">AUDIT LENS · 01</text>
          <text x="404" y="268" fill="#bae6fd" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11">ROOT CAUSE LOCKED</text>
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
          <!-- Drafting baseline & sliding caliper bar -->
          <line x1="64" y1="238" x2="496" y2="238" stroke="#38bdf8" stroke-opacity="0.28"/>
          <g class="stg-caliper">
            <line x1="190" y1="48" x2="190" y2="254" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="4 4"/>
            <polygon points="190,42 184,54 196,54" fill="#38bdf8"/>
          </g>
          <!-- Stepped architectural strata (reveal upward like blueprints stacking) -->
          <rect x="84" y="186" width="144" height="44" rx="6" fill="#091f42" stroke="#38bdf8" stroke-opacity="0.45" class="stg-rise"/>
          <text x="102" y="213" fill="#bae6fd" font-family="Inter,sans-serif" font-size="12" font-weight="600">01 · Foundation</text>

          <rect x="176" y="138" width="172" height="44" rx="6" fill="#0c2a59" stroke="#00b8f0" stroke-opacity="0.65" class="stg-rise" style="animation-delay:0.25s"/>
          <text x="194" y="165" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="12" font-weight="600">02 · Core Modules</text>

          <rect x="274" y="90" width="196" height="44" rx="6" fill="#0f3670" stroke="#38bdf8" class="stg-rise" style="animation-delay:0.5s"/>
          <text x="292" y="117" fill="#ffffff" font-family="Inter,sans-serif" font-size="12" font-weight="700">03 · Scale &amp; Launch</text>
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
          <!-- Fanning design tokens / swatches (springy pendulum settle) -->
          <g class="stg-fan-left" style="transform-origin:165px 235px">
            <rect x="95" y="76" width="140" height="168" rx="14" fill="#071936" stroke="#38bdf8" stroke-opacity="0.4"/>
            <text x="115" y="128" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="42" font-weight="700">Aa</text>
            <rect x="115" y="156" width="96" height="8" rx="4" fill="#38bdf8" fill-opacity="0.5"/>
            <rect x="115" y="176" width="64" height="8" rx="4" fill="#7dd3fc" fill-opacity="0.35"/>
          </g>
          <g class="stg-fan-right" style="transform-origin:395px 235px">
            <rect x="315" y="88" width="156" height="156" rx="14" fill="#0b2652" stroke="#00b8f0"/>
            <circle cx="356" cy="134" r="16" fill="#0284c7"/>
            <circle cx="398" cy="134" r="16" fill="#00b8f0"/>
            <circle cx="440" cy="134" r="16" fill="#bae6fd"/>
            <rect x="340" y="178" width="106" height="34" rx="17" fill="#06142b" stroke="#38bdf8" stroke-opacity="0.6"/>
            <circle cx="428" cy="195" r="10" fill="#38bdf8" class="stg-toggle-thumb"/>
          </g>
          <!-- Bezier handle curve connecting the two token cards -->
          <path d="M235 160 C268 110, 282 210, 315 160" stroke="#7dd3fc" stroke-width="1.8" stroke-dasharray="4 4" class="stg-dash-march"/>
          <circle cx="235" cy="160" r="4" fill="#38bdf8"/>
          <circle cx="315" cy="160" r="4" fill="#38bdf8"/>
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
          <!-- Interlocking precision gears / code blocks (counter-rotating, NOT generic pulse rings) -->
          <g class="stg-gear-cw" style="transform-origin:195px 162px">
            <circle cx="195" cy="162" r="54" stroke="#38bdf8" stroke-width="12" stroke-dasharray="14 10"/>
            <circle cx="195" cy="162" r="26" fill="#081a38" stroke="#7dd3fc" stroke-width="2"/>
          </g>
          <g class="stg-gear-ccw" style="transform-origin:326px 128px">
            <circle cx="326" cy="128" r="38" stroke="#00b8f0" stroke-width="10" stroke-dasharray="11 8"/>
            <circle cx="326" cy="128" r="16" fill="#0a234a" stroke="#e0f2fe" stroke-width="2"/>
          </g>
          <!-- Live streaming code lines beside the assembly -->
          <g class="stg-code-stream">
            <rect x="382" y="176" width="116" height="7" rx="3.5" fill="#38bdf8"/>
            <rect x="398" y="194" width="84" height="7" rx="3.5" fill="#7dd3fc" opacity="0.75"/>
            <rect x="398" y="212" width="102" height="7" rx="3.5" fill="#0284c7"/>
            <rect x="382" y="230" width="64" height="7" rx="3.5" fill="#bae6fd" opacity="0.5"/>
          </g>
          <text x="64" y="64" fill="#7dd3fc" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11">MODULAR BUILD · v2.4</text>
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
          <!-- Unique: Dual-axis oscilloscope / telemetry waveform + precision reticle sweep -->
          <rect x="52" y="48" width="456" height="218" rx="16" fill="#06142b" stroke="#38bdf8" stroke-opacity="0.28"/>
          <!-- Horizontal verification lanes -->
          <line x1="76" y1="104" x2="484" y2="104" stroke="#38bdf8" stroke-opacity="0.14"/>
          <line x1="76" y1="158" x2="484" y2="158" stroke="#38bdf8" stroke-opacity="0.14"/>
          <line x1="76" y1="212" x2="484" y2="212" stroke="#38bdf8" stroke-opacity="0.14"/>
          <!-- Animated waveform draw-in -->
          <path
            d="M76 158 L148 158 L174 96 L204 214 L234 128 L258 164 L348 164 L372 116 L396 164 L484 164"
            stroke="#00b8f0"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="stg-ecg-draw"
          />
          <!-- Vertical laser probe sliding across checks -->
          <g class="stg-probe">
            <line x1="0" y1="62" x2="0" y2="252" stroke="#7dd3fc" stroke-width="1.5" stroke-dasharray="3 3"/>
            <circle cx="0" cy="158" r="5" fill="#ffffff"/>
          </g>
          <!-- Corner status readouts (clean, no floating pill badges) -->
          <text x="76" y="82" fill="#7dd3fc" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11">LATENCY 18ms</text>
          <text x="232" y="82" fill="#bae6fd" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11">A11Y AA+</text>
          <text x="366" y="82" fill="#38bdf8" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11">CVE 0</text>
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
          <!-- Release packets launching along an arc into production -->
          <path d="M72 238 C185 238, 255 96, 488 86" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 6"/>
          <g class="stg-packet" style="offset-path: path('M72 238 C185 238, 255 96, 488 86');">
            <rect x="-18" y="-10" width="36" height="20" rx="6" fill="#00b8f0"/>
            <text x="0" y="4" text-anchor="middle" fill="#041024" font-family="ui-monospace,SFMono-Regular,monospace" font-size="9" font-weight="700">v2.4</text>
          </g>
          <!-- Production horizon bar -->
          <rect x="360" y="198" width="144" height="58" rx="10" fill="#0b2854" stroke="#38bdf8"/>
          <circle cx="386" cy="227" r="6" fill="#38bdf8" class="stg-ping"/>
          <text x="404" y="223" fill="#ffffff" font-family="Inter,sans-serif" font-size="12" font-weight="700">PROD ACTIVE</text>
          <text x="404" y="241" fill="#7dd3fc" font-family="ui-monospace,SFMono-Regular,monospace" font-size="10">0ms DROP</text>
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
          <!-- Rising equalizer / telemetry bars with organic phase stagger -->
          <g class="stg-bars" fill="#38bdf8">
            <rect x="92" y="150" width="24" height="106" rx="6" fill-opacity="0.35" class="stg-bar" style="--h:0.65; animation-delay:0s"/>
            <rect x="144" y="120" width="24" height="136" rx="6" fill-opacity="0.5" class="stg-bar" style="--h:0.85; animation-delay:0.15s"/>
            <rect x="196" y="140" width="24" height="116" rx="6" fill-opacity="0.65" class="stg-bar" style="--h:0.72; animation-delay:0.3s"/>
            <rect x="248" y="96" width="24" height="160" rx="6" fill-opacity="0.8" class="stg-bar" style="--h:0.95; animation-delay:0.45s"/>
            <rect x="300" y="112" width="24" height="144" rx="6" fill="#00b8f0" class="stg-bar" style="--h:0.88; animation-delay:0.6s"/>
            <rect x="352" y="84" width="24" height="172" rx="6" fill="#38bdf8" class="stg-bar" style="--h:1; animation-delay:0.75s"/>
          </g>
          <line x1="68" y1="256" x2="492" y2="256" stroke="#7dd3fc" stroke-opacity="0.4"/>
          <text x="404" y="122" fill="#e0f2fe" font-family="Inter,sans-serif" font-size="24" font-weight="700">99.99%</text>
          <text x="404" y="144" fill="#7dd3fc" font-family="Inter,sans-serif" font-size="11" letter-spacing="0.12em">SLA CONTINUITY</text>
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