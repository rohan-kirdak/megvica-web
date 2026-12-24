document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* =========================================
       1. HERO BLUEPRINT SPLIT REVEAL & SCALING
    ========================================= */
    const heroStage = document.querySelector(".our-work-hero__stage");
    const heroRange = document.querySelector(".our-work-hero__range");
    if (heroStage) {
        function updateHeroScale() {
            const w = heroStage.clientWidth;
            if (w > 0) {
                heroStage.style.setProperty("--erp-scale", String(w / 1000));
            }
        }

        function setSplit(percent) {
            const clamped = Math.max(0, Math.min(100, percent));
            heroStage.style.setProperty("--split", `${clamped.toFixed(2)}%`);
            if (heroRange) {
                heroRange.value = String(Math.round(clamped));
            }
        }

        function updateFromClientX(clientX) {
            const rect = heroStage.getBoundingClientRect();
            if (!rect.width) return;
            const pct = ((clientX - rect.left) / rect.width) * 100;
            setSplit(pct);
        }

        heroStage.addEventListener("pointermove", (e) => {
            if (e.pointerType === "mouse" || e.buttons > 0) {
                updateFromClientX(e.clientX);
            }
        });

        heroStage.addEventListener("pointerdown", (e) => {
            updateFromClientX(e.clientX);
        });

        if (heroRange) {
            heroRange.addEventListener("input", () => {
                setSplit(Number(heroRange.value));
            });
        }

        updateHeroScale();
        setSplit(50);

        if ("ResizeObserver" in window) {
            const heroResizeObs = new ResizeObserver(updateHeroScale);
            heroResizeObs.observe(heroStage);
        } else {
            window.addEventListener("resize", updateHeroScale);
        }
    }

    /* =========================================
       2. FEATURED ERP — CHAOS TO CONTROL
    ========================================= */
    const featuredSection = document.querySelector(".our-work-featured");
    const erpStage = document.querySelector(".erp-stage");
    const erpCanvas = document.querySelector(".erp-stage__canvas");
    const erpItems = Array.from(document.querySelectorAll(".erp-item"));
    const erpStateLabel = document.querySelector(".erp-stage__state-label");
    const erpButtons = document.querySelectorAll(".erp-stage__btn");

    if (featuredSection && erpStage && erpCanvas && erpItems.length === 6) {
        const beforeConfigs = [
            // 0: Email preview
            { ax: 0.02, ay: 0.02, wFrac: 0.34, minW: 150, maxW: 215, h: 76, angle: -4 },
            // 1: Chat bubble
            { ax: 0.48, ay: 0.02, wFrac: 0.32, minW: 145, maxW: 210, h: 72, angle: 5 },
            // 2: Spreadsheet cells
            { ax: 0.96, ay: 0.28, wFrac: 0.30, minW: 140, maxW: 195, h: 74, angle: -3 },
            // 3: Paper invoice
            { ax: 0.03, ay: 0.48, wFrac: 0.29, minW: 135, maxW: 190, h: 80, angle: 4 },
            // 4: Yellow sticky note
            { ax: 0.46, ay: 0.56, wFrac: 0.25, minW: 125, maxW: 165, h: 88, angle: -6 },
            // 5: Missed-call notification
            { ax: 0.95, ay: 0.88, wFrac: 0.34, minW: 150, maxW: 220, h: 58, angle: 3 }
        ];

        let beforeRects = [];
        let afterRects = [];
        let currentState = prefersReducedMotion ? "after" : "before";
        let hasPlayedOnce = false;

        function computeLayout() {
            const w = erpCanvas.clientWidth;
            const h = erpCanvas.clientHeight;
            if (!w || !h) return;

            const isNarrow = w < 440;
            const pad = isNarrow ? 6 : 12;

            beforeRects = beforeConfigs.map((cfg, idx) => {
                if (isNarrow) {
                    const col = idx % 2;
                    const row = Math.floor(idx / 2);
                    const itemW = Math.floor((w - pad * 3) / 2);
                    const itemH = Math.min(cfg.h, 88);
                    const x = pad + col * (itemW + pad);
                    const y = pad + row * 112 + (col === 1 ? 10 : 0);
                    return { x, y, w: itemW, h: itemH, angle: cfg.angle };
                }
                const itemW = Math.max(cfg.minW, Math.min(cfg.maxW, Math.round(w * cfg.wFrac)));
                const itemH = cfg.h;
                const maxX = Math.max(pad, w - itemW - pad);
                const maxY = Math.max(pad, h - itemH - pad);
                const x = Math.max(pad, Math.min(maxX, cfg.ax * (w - itemW)));
                const y = Math.max(pad, Math.min(maxY, cfg.ay * (h - itemH)));
                return { x, y, w: itemW, h: itemH, angle: cfg.angle };
            });

            // After state: 6 rows inside .erp-stage__window (inset: 10px 6px 8px; bar: 38px; head: 34px)
            const winX = 6;
            const winW = w - 12;
            const rowsTop = 10 + 38 + 34;
            const rowsAvailH = Math.max(240, h - rowsTop - 10);
            const rowH = Math.floor(rowsAvailH / 6);

            afterRects = [];
            for (let i = 0; i < 6; i++) {
                afterRects.push({
                    x: winX,
                    y: rowsTop + i * rowH,
                    w: winW,
                    h: rowH,
                    angle: 0
                });
            }

            applyState(currentState, true);
        }

        function applyState(state, instant = false) {
            currentState = state;
            erpStage.dataset.state = state;

            if (erpStateLabel) {
                erpStateLabel.textContent =
                    state === "after" ? "After: one view" : "Before: scattered";
            }

            erpButtons.forEach((btn) => {
                const active = btn.dataset.erpState === state;
                btn.classList.toggle("is-active", active);
                btn.setAttribute("aria-pressed", String(active));
            });

            const rects = state === "after" ? afterRects : beforeRects;
            if (!rects.length) return;

            erpItems.forEach((item, index) => {
                const r = rects[index];
                if (instant || prefersReducedMotion) {
                    item.style.transitionDuration = "0ms";
                    item.style.transitionDelay = "0ms";
                } else {
                    item.style.transitionDuration = "2.2s";
                    item.style.transitionDelay = state === "after" ? `${index * 160}ms` : "0ms";
                }
                item.style.width = `${r.w}px`;
                item.style.height = `${r.h}px`;
                item.style.transform = `translate3d(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px, 0) rotate(${r.angle}deg)`;
            });
        }

        erpButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                hasPlayedOnce = true;
                applyState(btn.dataset.erpState, prefersReducedMotion);
            });
        });

        computeLayout();

        if ("ResizeObserver" in window) {
            const resizeObs = new ResizeObserver(() => computeLayout());
            resizeObs.observe(erpCanvas);
        } else {
            window.addEventListener("resize", computeLayout);
        }

        if (!prefersReducedMotion) {
            const erpObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting && !hasPlayedOnce) {
                            hasPlayedOnce = true;
                            setTimeout(() => {
                                applyState("after", false);
                            }, 1200);
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.3 }
            );
            erpObserver.observe(featuredSection);
        }
    }

    /* =========================================
       3. GALLERY FILTER
    ========================================= */
    const filterButtons = document.querySelectorAll(".gallery-filter");
    const galleryCards = document.querySelectorAll(".gallery-card");
    const galleryGrid = document.querySelector(".concept-gallery__grid");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((item) => item.classList.remove("active"));
            button.classList.add("active");

            const selected = button.dataset.filter;
            if (galleryGrid) {
                galleryGrid.classList.toggle("is-filtered", selected !== "all");
            }

            galleryCards.forEach((card) => {
                const show =
                    selected === "all" ||
                    card.dataset.category === selected;
                card.classList.toggle("is-hidden", !show);
                if (show && card.hasAttribute("data-reveal")) {
                    card.style.setProperty("--reveal-delay", "0ms");
                    card.classList.add("is-visible");
                }
            });
        });
    });

    /* =========================================
       4. EXISTING FAQ & CTA SCROLL REVEALS
    ========================================= */
    if (prefersReducedMotion) {
        return;
    }

    const animationGroups = [
        { selector: ".concept-gallery__header", animation: "gallery-up" },
        { selector: ".concept-gallery__filters", animation: "gallery-up" },
        { selector: ".gallery-card", animation: "gallery-card", stagger: true },
        { selector: ".concept-gallery__strip", animation: "gallery-up" },
        { selector: ".faq-section-left-container", animation: "faq-left" },
        { selector: ".faq-section-right-container", animation: "faq-right" },
        { selector: ".connect-with-us-content", animation: "cta" }
    ];

    const elements = [];
    animationGroups.forEach((group) => {
        document.querySelectorAll(group.selector).forEach((element, index) => {
            element.dataset.reveal = group.animation;
            if (group.stagger) {
                element.style.setProperty("--reveal-delay", `${index * 90}ms`);
            }
            elements.push(element);
        });
    });

    document.body.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    elements.forEach((element) => observer.observe(element));
});
