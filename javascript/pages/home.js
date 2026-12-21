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
const processStages = [
    {
        title: "Discover",
        description: "Understand the people, decisions, and constraints behind the brief.",
        image: "/assets/images/home/Discover.jpg"
    },
    {
        title: "Strategize",
        description: "Define the goals, scope, and roadmap that guide every decision.",
        image: "/assets/images/home/Strategize.jpg"
    },
    {
        title: "Design",
        description: "Shape the experience, interface, and structure before any build begins.",
        image: "/assets/images/home/Design.jpg"
    },
    {
        title: "Develop",
        description: "Build around the agreed experience and integrations.",
        image: "/assets/images/home/Develop.jpg"
    },
    {
        title: "Validate",
        description: "Test performance, accessibility, and quality against the brief.",
        image: "/assets/images/home/Validate.jpg"
    },
    {
        title: "Deploy",
        description: "Release carefully with monitoring and a clear rollback path.",
        image: "/assets/images/home/Deploy.jpg"
    },
    {
        title: "Support",
        description: "Maintain, measure, and improve after launch.",
        image: "/assets/images/home/Support.jpg"
    }
];

const processSection = document.querySelector(".process-section");

const stageButtons = processSection.querySelectorAll(
    ".process-stage-button"
);

const stageContent = processSection.querySelector(
    ".process-stage-content"
);

const stageNumber = processSection.querySelector(
    ".process-stage-number"
);

const stageTitle = processSection.querySelector(
    ".process-stage-title"
);

const stageDescription = processSection.querySelector(
    ".process-stage-description"
);

const stageImage = processSection.querySelector(
    ".process-stage-image"
);

const progressFill = processSection.querySelector(
    ".process-progress-fill"
);

// Automatic slideshow settings
const AUTO_SLIDE_DELAY = 4000;

let currentStage = 1;
let autoSlideInterval;

// Show selected stage
function selectStage(stageIndex) {

    const stage = processStages[stageIndex - 1];

    if (!stage) return;

    currentStage = stageIndex;

    // Update active navigation button
    stageButtons.forEach((button) => {

        button.classList.toggle(
            "is-active",
            Number(button.dataset.stage) === stageIndex
        );

    });

    // Keep selected button visible
    

    // Update progress bar
    progressFill.style.width =
        `${(stageIndex / processStages.length) * 100}%`;

    // Start content transition
    stageContent.classList.add("is-changing");

    setTimeout(() => {

        stageNumber.textContent =
            `STAGE ${String(stageIndex).padStart(2, "0")} / 07`;

        stageTitle.textContent = stage.title;

        stageDescription.textContent = stage.description;

        stageImage.src = stage.image;

        stageImage.alt = `${stage.title} stage`;

        // Show updated content
        stageContent.classList.remove("is-changing");

    }, 300);

}

// Move to next stage automatically
function nextStage() {

    const nextIndex =
        currentStage >= processStages.length
            ? 1
            : currentStage + 1;

    selectStage(nextIndex);

}

// Start automatic slideshow
function startAutoSlide() {

    clearInterval(autoSlideInterval);

    autoSlideInterval = setInterval(
        nextStage,
        AUTO_SLIDE_DELAY
    );

}

// Manual stage selection
stageButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedStage = Number(button.dataset.stage);

        // Immediately show clicked stage
        selectStage(selectedStage);

        // Restart automatic slideshow timer
        startAutoSlide();

    });

});

// Initialize slideshow
selectStage(1);

startAutoSlide();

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
