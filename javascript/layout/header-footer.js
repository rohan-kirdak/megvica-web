// REUSABLE MEGVICA HEADER, FOOTER & RESPONSIVE NAVIGATION
const HEADER_TEMPLATE = `
  <div class="header-inner">
    <a class="brand" href="/index.html" aria-label="MEGVICA home">
      <img
        src="https://www.megvica.com/logo.png"
        alt="MEGVICA Globe Ventures Pvt Ltd"
      />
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
      <a class="nav-link" href="/index.html">Home</a>

      

      
      <!-- TECH SOLUTIONS -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-group">
          <a class="nav-link nav-trigger-link" href="/pages/services/technology-engineering/technology-engineering.html">Tech Solutions</a>
          <button
            class="nav-link nav-trigger"
            type="button"
            aria-label="Toggle Tech Solutions menu"
            aria-expanded="false"
          >
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu tech-menu">
          <!-- TECHNOLOGY & ENGINEERING -->
          <div class="mega-column">
            <a class="mega-heading-link" href="/pages/services/technology-engineering/technology-engineering.html">
              <span class="mega-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </span>
              <span class="mega-heading-text">
                <strong>Technology &amp; Engineering</strong>
                <small>Software, platforms &amp; automation</small>
              </span>
              <span class="mega-heading-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="mega-links">
              <a href="/pages/services/technology-engineering/custom-software.html">Custom Software</a>
              <a href="/pages/services/technology-engineering/erp-crm.html">ERP &amp; CRM</a>
              <a href="/pages/services/technology-engineering/web-development.html">Web Development</a>
              <a href="/pages/services/technology-engineering/mobile-apps.html">Mobile Apps</a>
              <a href="/pages/services/technology-engineering/e-commerce.html">E-commerce</a>
              <a href="/pages/services/technology-engineering/ai.html">Artificial Intelligence</a>
              <a href="/pages/services/technology-engineering/cyber-security.html">Cyber Security</a>
              <a href="/pages/services/technology-engineering/automation-integrations.html">Automation &amp; Integrations</a>

            </div>
          </div>

          <!-- DESIGN & DIGITAL EXPERIENCE -->
          <div class="mega-column">
            <a class="mega-heading-link" href="/pages/services/design-digital-experience/design-digital-experience.html">
              <span class="mega-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </span>
              <span class="mega-heading-text">
                <strong>Design &amp; Digital Experience</strong>
                <small>UI/UX, web &amp; brand systems</small>
              </span>
              <span class="mega-heading-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="mega-links">
              <a href="/pages/services/design-digital-experience/ui-ux-design.html">UI/UX Design</a>
              <a href="/pages/services/design-digital-experience/website-design.html">Website Design</a>
              <a href="/pages/services/design-digital-experience/product.html">Product Design</a>
              <a href="/pages/services/design-digital-experience/design-system.html">Design Systems</a>
              <a href="/pages/services/design-digital-experience/brand-identity-creative.html">Brand Identity &amp; Creative</a>
            </div>
          </div>

          <!-- DIGITAL GROWTH -->
          <div class="mega-column">
            <a class="mega-heading-link" href="/pages/services/digital-growth/digital-growth.html">
              <span class="mega-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                  <polyline points="16 7 22 7 22 13"></polyline>
                </svg>
              </span>
              <span class="mega-heading-text">
                <strong>Digital Growth</strong>
                <small>SEO, content, ads &amp; analytics</small>
              </span>
              <span class="mega-heading-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="mega-links">
              <a href="/pages/services/digital-growth/seo.html">SEO</a>
              <a href="/pages/services/digital-growth/social-content.html">Social &amp; Content</a>
              <a href="/pages/services/digital-growth/paid-campaigns.html">Paid Campaigns</a>
              <a href="/pages/services/digital-growth/advertising-creative.html">Advertising Creative</a>
              <a href="/pages/services/digital-growth/analytics.html">Analytics</a>
            </div>
          </div>
        </div>
      </div>

      <!-- HR SOLUTIONS -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-group">
          <a class="nav-link nav-trigger-link" href="/pages/services/people-consulting/people-consulting.html">HR Solutions</a>
          <button
            class="nav-link nav-trigger"
            type="button"
            aria-label="Toggle HR Solutions menu"
            aria-expanded="false"
          >
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu hr-menu">
          <div class="mega-column">
            <a class="mega-heading-link" href="/pages/services/people-consulting/people-consulting.html">
              <span class="mega-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </span>
              <span class="mega-heading-text">
                <strong>People &amp; Consulting</strong>
                <small>HR strategy, HRMS &amp; workflows</small>
              </span>
              <span class="mega-heading-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="mega-links">
              <a href="/pages/services/people-consulting/hr-consulting.html">HR Consulting</a>
              <a href="/pages/services/people-consulting/hrms.html">HRMS</a>
              <a href="/pages/services/people-consulting/employee-workflows.html">Employee Workflows</a>
            </div>
          </div>
        </div>
      </div>


      <!-- INDUSTRIES -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-group">
          <a class="nav-link nav-trigger-link" href="/pages/industries/industries.html">Industries</a>
          <button
            class="nav-link nav-trigger"
            type="button"
            aria-label="Toggle Industries menu"
            aria-expanded="false"
          >
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu industries-menu">
          <div class="mega-column">
            <a class="mega-heading-link" href="/pages/industries/industries.html">
              <span class="mega-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1"></rect>
                  <rect x="14" y="3" width="7" height="7" rx="1"></rect>
                  <rect x="14" y="14" width="7" height="7" rx="1"></rect>
                  <rect x="3" y="14" width="7" height="7" rx="1"></rect>
                </svg>
              </span>
              <span class="mega-heading-text">
                <strong>All Industries</strong>
                <small>Tailored solutions across 9 sectors</small>
              </span>
              <span class="mega-heading-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="mega-links">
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


      <!-- COMPANY -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-group">
          <a class="nav-link nav-trigger-link" href="/pages/company/company.html">Company</a>
          <button
            class="nav-link nav-trigger"
            type="button"
            aria-label="Toggle Company menu"
            aria-expanded="false"
          >
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu company-menu">
          <div class="mega-column">
            <a class="mega-heading-link" href="/pages/company/company.html">
              <span class="mega-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                  <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"></path>
                </svg>
              </span>
              <span class="mega-heading-text">
                <strong>Who We Are</strong>
                <small>Know us more &amp; how we work</small>
              </span>
              <span class="mega-heading-arrow" aria-hidden="true">↗</span>
            </a>
            <div class="mega-links">
              <a href="/pages/company/company.html">About</a>
              <a href="/pages/company/vision-mission.html">Vision &amp; Mission</a>
              <a href="/pages/company/leadership.html">Leadership</a>
              <a href="/pages/company/why-partner.html">Why Partner</a>
            </div>
          </div>
        </div>
      </div>

      <!-- LET'S TALK -->
      <a href="/pages/contact/contact-us.html" class="connect-with-us-cta"> Let's Talk
                <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z" clip-rule="evenodd">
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
      link.closest(".nav-item")?.classList.add("is-current");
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
    btn.classList.toggle("is-visible", window.scrollY > 200);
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

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNavigation = document.querySelector(".primary-navigation");
  const dropdownItems = document.querySelectorAll(".has-mega-menu");
  const MOBILE_BREAKPOINT = 1024;

  function updateHeaderScrollState() {
    header?.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
  updateHeaderScrollState();

  function closeDropdowns(exceptItem = null) {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
      }
    });
  }

  function setMobileMenuState(isOpen) {
    if (!primaryNavigation || !menuToggle) return;
    primaryNavigation.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    if (!isOpen) {
      closeDropdowns();
    }
  }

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
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      closeDropdowns(item);
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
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

  // Reset mobile menu state cleanly when resizing above tablet breakpoint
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