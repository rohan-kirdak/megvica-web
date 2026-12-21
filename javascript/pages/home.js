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