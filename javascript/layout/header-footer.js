// MEGVICA REUSABLE HEADER, FOOTER & RESPONSIVE NAVIGATION
const HEADER_TEMPLATE = `
  <div class="header-inner">
    <a class="brand" href="/index.html" aria-label="MEGVICA home">
      <img
        src="/assets/images/branding/megvica-round-favicon.png"
        alt=""
        class="brand__icon"
        width="36"
        height="36"
      />
      <span class="brand__name">MEGVICA</span>
    </a>

    <button
      class="menu-toggle"
      type="button"
      aria-label="Open navigation"
      aria-expanded="false"
      aria-controls="primary-navigation"
    >
      <span></span><span></span><span></span>
    </button>

    <nav
      class="primary-navigation"
      id="primary-navigation"
      aria-label="Main navigation"
    >
      <!-- COMPANY -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-row">
          <a class="nav-link" href="/pages/company/company.html">Company</a>
          <button class="nav-trigger" type="button" aria-expanded="false" aria-label="Toggle Company menu">
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu company-menu">
          <div class="mega-column">
            <div class="mega-links">
              <a href="/pages/company/company.html">About</a>
              <a href="/pages/company/vision-mission.html">Vision &amp; Mission</a>
              <a href="/pages/company/leadership.html">Leadership</a>
              <a href="/pages/company/why-partner.html">Why Partner</a>
            </div>
          </div>
        </div>
      </div>

      <!-- SERVICES -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-row">
          <a class="nav-link" href="/pages/services/services.html">Services</a>
          <button class="nav-trigger" type="button" aria-expanded="false" aria-label="Toggle Services menu">
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu services-menu">
          <div class="services-grid">
            <!-- 1. IT SOLUTIONS (WIDEST, TWO SUB-COLUMNS) -->
            <div class="services-col services-col--it">
              <div class="services-col__head">
                <a class="mega-col-title" href="/pages/services/technology-engineering/technology-engineering.html">IT Solutions</a>
                <button class="mega-acc-toggle" type="button" aria-expanded="false" aria-label="Toggle IT Solutions menu">
                  <span class="chevron" aria-hidden="true"></span>
                </button>
              </div>

              <div class="services-col__body services-subgrid">
                <div class="services-subcol">
                  <a class="mega-sub-title" href="/pages/services/technology-engineering/technology-engineering.html">TECHNOLOGY &amp; ENGINEERING</a>
                  <div class="mega-links">
                    <a href="/pages/services/technology-engineering/custom-software.html">Custom Software</a>
                    <a href="/pages/services/technology-engineering/erp-crm.html">ERP &amp; CRM</a>
                    <a href="/pages/services/technology-engineering/web-development.html">Web Development</a>
                    <a href="/pages/services/technology-engineering/mobile-apps.html">Mobile Apps</a>
                    <a href="/pages/services/technology-engineering/e-commerce.html">E-commerce</a>
                    <a href="/pages/services/technology-engineering/automation-integrations.html">Automation &amp; Integrations</a>
                  </div>
                </div>

                <div class="services-subcol">
                  <a class="mega-sub-title" href="/pages/services/design-digital-experience/design-digital-experience.html">DESIGN &amp; EXPERIENCE</a>
                  <div class="mega-links">
                    <a href="/pages/services/design-digital-experience/ui-ux-design.html">UI/UX Design</a>
                    <a href="/pages/services/design-digital-experience/website-design.html">Website Design</a>
                    <a href="/pages/services/design-digital-experience/product.html">Product Design</a>
                    <a href="/pages/services/design-digital-experience/design-system.html">Design Systems</a>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2. HR SOLUTIONS -->
            <div class="services-col services-col--hr">
              <div class="services-col__head">
                <a class="mega-col-title" href="/pages/services/people-consulting/people-consulting.html">HR Solutions</a>
                <button class="mega-acc-toggle" type="button" aria-expanded="false" aria-label="Toggle HR Solutions menu">
                  <span class="chevron" aria-hidden="true"></span>
                </button>
              </div>

              <div class="services-col__body">
                <div class="mega-links">
                  <a href="/pages/services/people-consulting/hr-consulting.html">HR Consulting</a>
                  <a href="/pages/services/people-consulting/hrms.html">HRMS</a>
                  <a href="/pages/services/people-consulting/employee-workflows.html">Employee Workflows</a>
                </div>
              </div>
            </div>

            <!-- 3. DIGITAL MARKETING -->
            <div class="services-col services-col--growth">
              <div class="services-col__head">
                <a class="mega-col-title" href="/pages/services/digital-growth/digital-growth.html">Digital Marketing</a>
                <button class="mega-acc-toggle" type="button" aria-expanded="false" aria-label="Toggle Digital Marketing menu">
                  <span class="chevron" aria-hidden="true"></span>
                </button>
              </div>

              <div class="services-col__body">
                <div class="mega-links">
                  <a href="/pages/services/digital-growth/seo.html">SEO</a>
                  <a href="/pages/services/digital-growth/social-content.html">Social &amp; Content</a>
                  <a href="/pages/services/digital-growth/paid-campaigns.html">Paid Campaigns</a>
                  <a href="/pages/services/digital-growth/advertising-creative.html">Advertising Creative</a>
                  <a href="/pages/services/digital-growth/analytics.html">Analytics</a>
                  <a href="/pages/services/design-digital-experience/brand-identity-creative.html">Brand Identity &amp; Creative</a>
                </div>
              </div>
            </div>
          </div>

          <div class="services-bottom-strip">
            <p class="services-bottom-strip__text">Not sure where to start? Explore packaged capabilities built around business goals.</p>
            <a href="/pages/services/solutions.html">View all solutions <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>

      <!-- INDUSTRIES -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-row">
          <a class="nav-link" href="/pages/industries/industries.html">Industries</a>
          <button class="nav-trigger" type="button" aria-expanded="false" aria-label="Toggle Industries menu">
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu industries-menu">
          <div class="mega-column">
            <div class="mega-links industries-links">
              <a href="/pages/industries/retail-ecommerce.html">Retail &amp; E-commerce</a>
              <a href="/pages/industries/manufacturing.html">Manufacturing</a>
              <a href="/pages/industries/education.html">Education</a>
              <a href="/pages/industries/healthcare.html">Healthcare</a>
              <a href="/pages/industries/finance.html">Finance</a>
              <a href="/pages/industries/real-estate.html">Real Estate</a>
              <a href="/pages/industries/professional-services.html">Professional Services</a>
              <a href="/pages/industries/hospitality.html">Hospitality</a>
              <a href="/pages/industries/startups.html">Startups</a>
            </div>
          </div>
        </div>
      </div>

      <!-- OUR WORK -->
      <a class="nav-link" href="/pages/work/our-work.html">Our Work</a>

      <!-- CAREERS -->
      <a class="nav-link" href="/pages/careers/careers.html">Careers</a>

      <!-- LET'S TALK -->
      <a class="header-cta" href="/pages/contact/contact-us.html">
        Let's Talk
        <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd"
            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
            clip-rule="evenodd">
          </path>
        </svg>
      </a>
    </nav>
  </div>
`;

const FOOTER_TEMPLATE = `
  <div class="footer-main">
    <div class="footer-brand">
      <a href="/index.html">
        <img
          src="/assets/images/branding/FooterLogo.png"
          alt="MEGVICA Globe Ventures Pvt Ltd"
        >
      </a>
    </div>

    <!-- COMPANY -->
    <div class="footer-column">
      <h2>COMPANY</h2>
      <a href="/pages/company/company.html">About</a>
      <a href="/pages/company/vision-mission.html">Vision &amp; Mission</a>
      <a href="/pages/company/leadership.html">Leadership</a>
      <a href="/pages/company/why-partner.html">Why Partner</a>
      <a href="/pages/careers/careers.html">Careers</a>
      <a href="/pages/work/our-work.html">Our Work</a>
    </div>

    <!-- SERVICES -->
    <div class="footer-column">
      <h2>SERVICES</h2>
      <a href="/pages/services/technology-engineering/technology-engineering.html">Technology &amp; Engineering</a>
      <a href="/pages/services/design-digital-experience/design-digital-experience.html">Design &amp; Digital Experience</a>
      <a href="/pages/services/people-consulting/people-consulting.html">People &amp; Consulting</a>
      <a href="/pages/services/digital-growth/digital-growth.html">Digital Growth</a>
    </div>

    <!-- EXPLORE -->
    <div class="footer-column">
      <h2>EXPLORE</h2>
      <a href="/pages/industries/industries.html">Industries</a>
      <a href="/pages/work/our-work.html">Our Work</a>
      <a href="/pages/contact/contact-us.html">Contact Us</a>
    </div>

    <!-- CONTACT -->
    <div class="footer-column footer-contact">
      <h2>CONTACT</h2>
      <a href="tel:+917249237880">+91 724 923 7880</a>
      <a href="mailto:info@megvica.com">info@megvica.com</a>
      <p>
        Gera's Imperium Gateway, A Wing, 2nd Floor,
        Office No. 229, Next to Bhosari Metro Station,
        Kasarwadi, Pimpri-Chinchwad, Pune,
        Maharashtra 411034, <strong>India</strong>
      </p>
    </div>
  </div>

  <div class="footer-bottom">
    <p>&copy; 2026 MEGVICA Globe Ventures Pvt Ltd.</p>
    <p>Ideas Today. Impact Tomorrow.</p>
  </div>
`;

function renderReusableHeader() {
  let header = document.querySelector(".site-header");
  if (!header) {
    header = document.createElement("header");
    header.className = "site-header";
    document.body.prepend(header);
  }
  header.innerHTML = HEADER_TEMPLATE;

  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/index.html";
  header.querySelectorAll(".primary-navigation a[href]").forEach((link) => {
    const linkPath = link.getAttribute("href").replace(/\/+$/, "");
    if (linkPath === currentPath || (currentPath === "" && linkPath === "/index.html")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function renderReusableFooter() {
  let footer = document.querySelector(".site-footer");
  if (!footer) {
    footer = document.createElement("footer");
    footer.className = "site-footer";
    document.body.appendChild(footer);
  }
  footer.innerHTML = FOOTER_TEMPLATE;
}

function initializeScrollTopButton() {
  if (document.querySelector(".scroll-top-btn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "scroll-top-btn";
  btn.setAttribute("aria-label", "Back to top");
  btn.setAttribute("title", "Back to top");
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </svg>
  `;
  document.body.appendChild(btn);

  const toggleVisibility = () => {
    btn.classList.toggle("is-visible", window.scrollY > 320);
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  });
}

function initializeNavigation() {
  renderReusableHeader();
  renderReusableFooter();
  initializeScrollTopButton();

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNavigation = document.querySelector(".primary-navigation");
  const dropdownItems = Array.from(document.querySelectorAll(".has-mega-menu"));
  const serviceCols = Array.from(document.querySelectorAll(".services-col"));
  const MOBILE_BREAKPOINT = 1199;
  const HOVER_CLOSE_DELAY = 160;

  let backdrop = document.querySelector(".nav-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);
  }

  let hoverCloseTimer = null;

  function syncBackdrop() {
    const hasOpenDropdown = dropdownItems.some((item) => item.classList.contains("is-open"));
    const hasMobileNav = Boolean(primaryNavigation?.classList.contains("is-open"));
    document.body.classList.toggle("menu-backdrop-open", hasOpenDropdown || hasMobileNav);
  }

  function closeServiceAccordions(exceptCol = null) {
    serviceCols.forEach((col) => {
      if (col !== exceptCol) {
        col.classList.remove("is-open");
        col.querySelector(".mega-acc-toggle")?.setAttribute("aria-expanded", "false");
      }
    });
  }

  function closeDropdowns(exceptItem = null) {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
      }
    });
    if (!exceptItem) {
      closeServiceAccordions();
    }
    syncBackdrop();
  }

  function openDropdown(item) {
    clearTimeout(hoverCloseTimer);
    closeDropdowns(item);
    item.classList.add("is-open");
    item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "true");
    syncBackdrop();
  }

  function setMobileMenuState(isOpen) {
    if (!primaryNavigation || !menuToggle) return;
    primaryNavigation.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    if (!isOpen) {
      closeDropdowns();
    } else {
      syncBackdrop();
    }
  }

  backdrop.addEventListener("click", () => {
    closeDropdowns();
    setMobileMenuState(false);
  });

  if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const isOpen = !primaryNavigation.classList.contains("is-open");
      setMobileMenuState(isOpen);
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");
    if (!trigger) return;

    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        openDropdown(item);
      }
    });

    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = setTimeout(() => {
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
          syncBackdrop();
        }, HOVER_CLOSE_DELAY);
      }
    });

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      if (willOpen) {
        openDropdown(item);
      } else {
        closeDropdowns();
      }
    });
  });

  // Below 1200px: Services shows 3 accordions, one open at a time, via separate arrow button
  serviceCols.forEach((col) => {
    const accBtn = col.querySelector(".mega-acc-toggle");
    if (!accBtn) return;
    accBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = !col.classList.contains("is-open");
      closeServiceAccordions(col);
      col.classList.toggle("is-open", willOpen);
      accBtn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // Close dropdowns and mobile drawer when clicking outside the header
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) {
      closeDropdowns();
      if (primaryNavigation?.classList.contains("is-open")) {
        setMobileMenuState(false);
      }
    }
  });

  // Escape closes any open dropdown and the mobile navigation
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDropdowns();
      setMobileMenuState(false);
    }
  });

  // Reset mobile menu state cleanly when resizing above 1200px breakpoint
  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_BREAKPOINT) {
      setMobileMenuState(false);
    }
  });

  primaryNavigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= MOBILE_BREAKPOINT) {
        setMobileMenuState(false);
      }
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeNavigation);
} else {
  initializeNavigation();
}

(function () {
  if (window.__megvicaAnimationsLoaded) return;
  window.__megvicaAnimationsLoaded = true;
  const animScript = document.createElement("script");
  animScript.src = "/javascript/components/animations.js";
  animScript.defer = true;
  document.head.appendChild(animScript);
})();
