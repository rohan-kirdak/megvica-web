/* ==========================================================================
   MEGVICA - REUSABLE SCROLL REVEAL & MOTION CONTROLLER
   Uses a single IntersectionObserver instance. Never modifies layout or HTML.
   ========================================================================== */
(function () {
  if (window.__megvicaAnimationsInitialized) return;
  window.__megvicaAnimationsInitialized = true;

  function initAnimations() {
    var reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    var hasCaseStudyReveal = document.documentElement.classList.contains("js-reveal");
    var hasLeaderMotion = document.body.classList.contains("leader-motion-ready");
    var hasHireReveal = Boolean(document.querySelector(".hire.is-anim-ready"));
    var candidates = [];
    var seen = new Set();

    function isExcluded(el) {
      if (!el || el.nodeType !== 1) return true;
      if (el.hasAttribute("data-reveal") || el.classList.contains("vm-reveal")) return true;
      if (el.closest(".hero-section, .page-hero, .site-header, .industry-slider, .vm-reveal")) return true;
      if (el.querySelector(".vm-reveal")) return true;
      if (hasHireReveal && el.closest(".hire")) return true;
      if (hasLeaderMotion && el.closest(".director-profile")) return true;
      if (hasCaseStudyReveal && el.closest(".case-overview-section, .visual-gallery-section, .deliverables-section")) {
        return true;
      }
      return false;
    }

    function register(el, direction, delayMs, isCard) {
      if (!el || seen.has(el) || isExcluded(el)) return;
      seen.add(el);
      el.setAttribute("data-mgv-reveal", direction || "up");
      if (delayMs && delayMs > 0) {
        el.style.setProperty("--mgv-delay", delayMs + "ms");
      }
      if (isCard) {
        el.setAttribute("data-mgv-card", "true");
        var imgs = el.querySelectorAll("img");
        imgs.forEach(function (img) {
          if (img.parentElement) {
            var ov = window.getComputedStyle(img.parentElement).overflow;
            if (ov === "hidden") {
              img.setAttribute("data-mgv-zoom", "true");
            }
          }
        });
      }
      candidates.push(el);
    }

    // 1. Section headers & intros
    var headerSelectors = [
      ".home-insights-header",
      ".Perspectives-testimonials-head",
      ".process-section-header",
      ".section-header",
      ".section-heading",
      ".vision-text-content",
      ".mission-header",
      ".directors-header",
      ".services-header",
      ".industries-header"
    ];
    document.querySelectorAll(headerSelectors.join(",")).forEach(function (el) {
      register(el, "up", 0, false);
    });

    // 2. Split / Image & Content pairs
    var splitPairs = [
      [".faq-section-left-container", "left"],
      [".faq-section-right-container", "right"],
      [".cnt-us-form-section-left-container", "left"],
      [".cnt-us-form-section-right-container", "right"],
      [".vision-image-content", "right"],
      [".Perspectives-feature", "scale"]
    ];
    splitPairs.forEach(function (pair) {
      document.querySelectorAll(pair[0]).forEach(function (el) {
        register(el, pair[1], 0, false);
      });
    });

    // 3. Card grids & list containers (staggered children)
    var gridSelectors = [
      ".home-insights-grid",
      ".Perspectives-cards",
      ".mission-cards",
      ".directors-grid",
      ".services-grid",
      ".industries-grid",
      ".process-steps",
      ".benefits-grid",
      ".capabilities-grid",
      ".approach-grid",
      ".solutions-grid",
      ".work-grid",
      "[class*='-grid']",
      "[class*='-cards']"
    ];
    document.querySelectorAll(gridSelectors.join(",")).forEach(function (grid) {
      if (isExcluded(grid)) return;
      var children = Array.prototype.slice.call(grid.children);
      children.forEach(function (child, idx) {
        var delay = Math.min(idx, 5) * 70;
        register(child, "up", delay, true);
      });
    });

    // 4. Generic top-level content sections not yet targeted
    document.querySelectorAll("main > section, body > section").forEach(function (sec) {
      if (isExcluded(sec) || sec.classList.contains("connect-with-us-section")) return;
      if (seen.has(sec) || sec.querySelector("[data-mgv-reveal], [data-reveal], .vm-reveal")) return;
      register(sec, "up", 0, false);
    });

    // 5. FAQ accordion items (staggered entrance without touching maxHeight logic)
    document.querySelectorAll(".faq-section, .faq-container").forEach(function (faqWrap) {
      var items = faqWrap.querySelectorAll(".accordion");
      items.forEach(function (btn, idx) {
        register(btn, "up", Math.min(idx, 6) * 55, false);
      });
    });

    // 6. Connect With Us CTA content
    document.querySelectorAll(".connect-with-us-content").forEach(function (el) {
      register(el, "fade", 0, false);
    });

    // 7. Footer columns & bottom bar
    document.querySelectorAll(".site-footer .footer-brand, .site-footer .footer-column").forEach(function (col, idx) {
      register(col, "up", Math.min(idx, 4) * 65, false);
    });
    document.querySelectorAll(".site-footer .footer-bottom").forEach(function (el) {
      register(el, "fade", 160, false);
    });

    if (!candidates.length) {
      document.documentElement.classList.add("mgv-anim-ready");
      return;
    }

    // Activate initial hidden state only right before observing
    document.documentElement.classList.add("mgv-anim-ready");

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("mgv-is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -32px 0px"
      }
    );

    // Reveal anything already in or above the viewport immediately; observe the rest
    var vh = window.innerHeight || document.documentElement.clientHeight;
    candidates.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.95 && rect.bottom > 0) {
        requestAnimationFrame(function () {
          el.classList.add("mgv-is-visible");
        });
      } else if (rect.bottom <= 0) {
        el.classList.add("mgv-is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAnimations);
  } else {
    initAnimations();
  }
})();
