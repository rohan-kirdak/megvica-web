
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. BACKGROUND VIDEO INJECTION
    ========================================= */

    document.querySelectorAll("[data-bg-video]").forEach((section) => {

        // Skip header and sections that already contain a video
        if (
            section.classList.contains("site-header") ||
            section.querySelector(".section-bg-video")
        ) {
            return;
        }

        const src = section.getAttribute("data-bg-video");

        if (!src) return;

        // Create background video
        const video = document.createElement("video");

        video.className = "section-bg-video";
        video.autoplay = true;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;

        video.setAttribute("aria-hidden", "true");
        video.setAttribute("preload", "auto");

        // Create video source
        const source = document.createElement("source");

        source.src = src;
        source.type = "video/mp4";

        video.appendChild(source);
        video.addEventListener("error", () => {
            console.error("Failed to load video:", src, video.error);
        });
        video.load();

        // Create overlay only if one does not already exist
        let overlay = section.querySelector(".section-bg-overlay");

        if (!overlay) {

            overlay = document.createElement("div");

            overlay.className = "section-bg-overlay";
            overlay.setAttribute("aria-hidden", "true");

        }

        // Insert video and overlay behind section content
        section.prepend(overlay);
        section.prepend(video);

        // Attempt video playback
        video.play().catch((error) => {
            console.warn("Background video autoplay prevented:", src, error);
        });

    });


    /* =========================================
       2. STAGGERED SCROLL REVEALS
    ========================================= */

    const revealTargets = document.querySelectorAll(
        ".vision-text-content, " +
        ".vision-image-wrapper, " +
        ".mission-heading, " +
        ".mission-heading-hr-consulting, " +
        ".mission-description, " +
        ".mission-description-hr-consulting, " +
        ".mission-card, " +
        ".mission-card-hr-consulting, " +
        ".connect-with-us-content"
    );

    revealTargets.forEach((element, index) => {

        element.classList.add("vm-reveal");

        // Stagger mission card animations
        if (
            element.classList.contains("mission-card") ||
            element.classList.contains("mission-card-hr-consulting")
        ) {

            element.style.transitionDelay =
                `${(index % 3) * 110}ms`;

        }

    });


    // Check browser support for IntersectionObserver
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.14
            }

        );

        revealTargets.forEach((element) => {

            observer.observe(element);

        });

    } else {

        // Fallback for older browsers
        revealTargets.forEach((element) => {

            element.classList.add("is-visible");

        });

    }


    /* =========================================
       3. INTERACTIVE 3D MOUSE TILT ON CARDS
       DESKTOP ONLY
    ========================================= */

    const cards = document.querySelectorAll(
        ".mission-card, .mission-card-hr-consulting"
    );

    // Enable tilt only on devices with a fine pointer
    const isDesktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (isDesktop) {

        cards.forEach((card) => {

            card.addEventListener("mousemove", (event) => {

                const rect = card.getBoundingClientRect();

                // Calculate mouse position inside card
                const x =
                    (event.clientX - rect.left) / rect.width - 0.5;

                const y =
                    (event.clientY - rect.top) / rect.height - 0.5;

                // Apply 3D rotation
                card.style.setProperty(
                    "--ry",
                    `${(x * 10).toFixed(2)}deg`
                );

                card.style.setProperty(
                    "--rx",
                    `${(-y * 10).toFixed(2)}deg`
                );

            });


            // Reset card when mouse leaves
            card.addEventListener("mouseleave", () => {

                card.style.setProperty("--ry", "0deg");

                card.style.setProperty("--rx", "0deg");

            });

        });

    }

});
