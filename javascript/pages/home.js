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
const ROW1 = [
  { hue: 214, img: 'images/client-says.svg', tag: 'FEATURED · SAMPLE TESTIMONIAL · SOFTWARE DEVELOPMENT', quote: 'Their software development team turned a complex requirement into a clear, manageable plan and delivered it with confidence.', name: 'Sample Operations Lead', role: 'Illustrative feedback · client attribution added on approval', rel: 0 },
  { hue: 224, img: 'images/product-design.svg', tag: 'FEATURED · SAMPLE TESTIMONIAL · UI/UX DESIGN', quote: 'Their UI/UX design process put our users first, giving our digital product a clearer direction and an easier experience.', name: 'Sample Product Lead', role: 'Illustrative feedback · client attribution added on approval', rel: 1 },
  { hue: 206, img: 'images/handshake.svg', tag: 'FEATURED · SAMPLE TESTIMONIAL · BUSINESS & IT CONSULTING', quote: 'Clear communication and practical business consulting made every step of planning and delivery easy to understand.', name: 'Sample Business Owner', role: 'Illustrative feedback · client attribution added on approval', rel: 2 },
  { hue: 230, img: 'images/laptop.svg', tag: 'FEATURED · SAMPLE TESTIMONIAL · CUSTOM WEB DEVELOPMENT', quote: 'Their web development team balanced user experience with business goals, giving our website a clearer purpose.', name: 'Sample Marketing Lead', role: 'Illustrative feedback · client attribution added on approval', rel: 3 },
  { hue: 218, img: 'images/workflow.svg', tag: 'FEATURED · SAMPLE TESTIMONIAL · WORKFLOW AUTOMATION', quote: 'The workflow automation plan showed us which manual processes to streamline and how to make them more structured.', name: 'Sample Business Operations Manager', role: 'Illustrative feedback · client attribution added on approval', rel: 4 },
  { hue: 210, img: 'images/brand-manager.svg', tag: 'FEATURED · SAMPLE TESTIMONIAL · BRAND IDENTITY DESIGN', quote: 'Their brand identity design brought consistency and purpose to how our company presents itself across every channel.', name: 'Sample Brand Manager', role: 'Illustrative feedback · client attribution added on approval', rel: 2 }
];
const ROW2 = [
  { hue: 214, tag: 'Web development', title: 'How a clear project brief leads to a better business website', link: '#' },
  { hue: 224, tag: 'Business automation', title: 'How to find the manual tasks worth automating first', link: '#' },
  { hue: 206, tag: 'Creative & UI/UX design', title: 'Why designing around users beats adding more features', link: '#' },
  { hue: 230, tag: 'Business consulting', title: 'How strategic planning keeps projects on track from start to delivery', link: '#' },
  { hue: 218, tag: 'Software development', title: 'How to turn complex software requirements into a clear plan', link: '#' }
];
const SPEED = 0.2;   // cards per second (0.15 slower, 0.3 faster)
 
/* ================== LOGIC (no need to edit) ================== */
const $ = s => document.querySelector(s);
const n = ROW1.length, m = ROW2.length;
const st = s => `--hue:${s.hue};${s.img ? `--img:url('${s.img}')` : ''}`;
 
$('#testimonialTrack').innerHTML = ROW1.map(s => `
  <article class="testimonial-card ${s.img ? '' : 'is-placeholder'}" style="${st(s)}" aria-roledescription="slide"><div class="testimonial-card-inner">
    <div class="testimonial-media"><div class="testimonial-image"></div></div>
    <div class="testimonial-content"><div class="testimonial-tag">${s.tag}</div><p class="testimonial-quote">“${s.quote}”</p><div class="testimonial-author"><b>${s.name}</b><span>${s.role}</span></div></div>
  </div></article>`).join('');
$('#articleTrack').innerHTML = ROW2.map(s => `
  <article class="article-card" style="--hue:${s.hue}"><div class="article-card-inner">
    <div class="article-tag">${s.tag}</div><p class="article-title">${s.title}</p><a class="article-link" href="${s.link}">Read full perspective &rarr;</a>
  </div></article>`).join('');
 
const cards = [...document.querySelectorAll('.testimonial-card')], cards2 = [...document.querySelectorAll('.article-card')];
let pos = 0, vel = SPEED, nudge = 0, hovering = false, paused = matchMedia('(prefers-reduced-motion:reduce)').matches;
let act = -1, last = performance.now(), offs = [], prev2 = [];
 
function renderRow2(idx) {
  cards2.forEach((el, j) => {
    let o = j - idx; if (o > m / 2) o -= m; if (o < -m / 2) o += m;
    if (prev2[j] !== undefined && Math.abs(o - prev2[j]) > m / 2) {
      el.classList.add('no-transition'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('no-transition')));
    }
    prev2[j] = o;
    el.style.setProperty('--o', o); el.style.setProperty('--a', Math.abs(o));
    el.style.zIndex = 10 - Math.abs(o);
    el.classList.toggle('is-active', o === 0);
  });
}
 
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  vel += ((hovering || paused ? 0 : SPEED) - vel) * (1 - Math.exp(-dt * 4));
  const take = nudge * (1 - Math.exp(-dt * 5)); nudge -= take;
  pos += vel * dt + take;
  cards.forEach((el, i) => {
    let o = i - pos; o -= n * Math.round(o / n);
    const a = Math.abs(o); offs[i] = o;
    el.style.setProperty('--o', o.toFixed(3)); el.style.setProperty('--a', a.toFixed(3));
    el.style.setProperty('--op', (a <= 2 ? 1 - a * .22 : Math.max(0, (3 - a) * .56)).toFixed(3));
    el.style.zIndex = Math.round(100 - a * 10);
  });
  const idx = ((Math.round(pos) % n) + n) % n;
  if (idx !== act) {
    act = idx;
    $('#slideCounter').textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    renderRow2(ROW1[idx].rel);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(t => { last = t; frame(t); });
 
cards.forEach(c => {
  c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
  c.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hovering = false; });
});
const PAUSE = '<path d="M9 5v14M15 5v14" stroke-width="3.4"/>', PLAY = '<path d="M8 5l11 7-11 7z" fill="currentColor"/>';
const setPause = p => { paused = p; $('#pauseBtn svg').innerHTML = p ? PLAY : PAUSE; $('#pauseBtn').setAttribute('aria-label', p ? 'Play' : 'Pause'); };
setPause(paused);
$('#pauseBtn').onclick = () => setPause(!paused);
$('#prevBtn').onclick = () => nudge += Math.round(pos) - pos - 1;
$('#nextBtn').onclick = () => nudge += Math.round(pos) - pos + 1;
addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#nextBtn').click(); if (e.key === 'ArrowLeft') $('#prevBtn').click(); });
let sx = null;
$('#testimonialStage').addEventListener('pointerdown', e => sx = e.clientX);
$('#testimonialStage').addEventListener('pointerup', e => {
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