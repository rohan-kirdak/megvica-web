// MEGVICA REUSABLE HEADER & RESPONSIVE NAVIGATION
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
          <div class="mega-intro">
            <p class="mega-eyebrow">EXPLORE MEGVICA</p>
            <h2>Company</h2>
            <a class="overview-link" href="/pages/company/company.html">
              View overview <span>↗</span>
            </a>
          </div>

          <div class="mega-column">
            <h3>COMPANY</h3>
            <a href="/pages/company/company.html">About</a>
            <a href="/pages/company/vision-mission.html">Vision &amp; Mission</a>
            <a href="/pages/company/leadership.html">Leadership</a>
            <a href="/pages/company/why-partner.html">Why Partner</a>
          </div>
        </div>
      </div>

      <!-- SERVICES -->
      <div class="nav-item has-mega-menu">
        <div class="nav-trigger-group">
          <a class="nav-link nav-trigger-link" href="/pages/services/services.html">Services</a>
          <button
            class="nav-link nav-trigger"
            type="button"
            aria-label="Toggle Services menu"
            aria-expanded="false"
          >
            <span class="chevron" aria-hidden="true"></span>
          </button>
        </div>

        <div class="mega-menu services-menu">
          <div class="mega-intro">
            <p class="mega-eyebrow">EXPLORE MEGVICA</p>
            <h2>Services</h2>
            <a class="overview-link" href="/pages/services/services.html">
              View overview <span>↗</span>
            </a>
          </div>

          <!-- TECHNOLOGY & ENGINEERING -->
          <div class="mega-column">
            <h3>TECHNOLOGY &amp; ENGINEERING</h3>
            <a href="/pages/services/technology-engineering/technology-engineering.html">Technology &amp; Engineering</a>
            <a href="/pages/services/technology-engineering/custom-software.html">Custom Software</a>
            <a href="/pages/services/technology-engineering/erp-crm.html">ERP &amp; CRM</a>
            <a href="/pages/services/technology-engineering/web-development.html">Web Development</a>
            <a href="/pages/services/technology-engineering/mobile-apps.html">Mobile Apps</a>
            <a href="/pages/services/technology-engineering/e-commerce.html">E-commerce</a>
            <a href="/pages/services/technology-engineering/automation-integrations.html">Automation &amp; Integrations</a>

            <div class="mega-subgroup">
              <h3>EXPLORE</h3>
              <a href="/pages/services/services.html">All Services</a>
              <a href="/pages/services/solutions.html">Solutions</a>
            </div>
          </div>

          <!-- DESIGN & DIGITAL EXPERIENCE -->
          <div class="mega-column">
            <h3>DESIGN &amp; DIGITAL EXPERIENCE</h3>
            <a href="/pages/services/design-digital-experience/design-digital-experience.html">Design &amp; Digital Experience</a>
            <a href="/pages/services/design-digital-experience/ui-ux-design.html">UI/UX Design</a>
            <a href="/pages/services/design-digital-experience/website-design.html">Website Design</a>
            <a href="/pages/services/design-digital-experience/product.html">Product Design</a>
            <a href="/pages/services/design-digital-experience/design-system.html">Design Systems</a>
            <a href="/pages/services/design-digital-experience/brand-identity-creative.html">Brand Identity &amp; Creative</a>
          </div>

          <!-- PEOPLE & CONSULTING -->
          <div class="mega-column">
            <h3>PEOPLE &amp; CONSULTING</h3>
            <a href="/pages/services/people-consulting/people-consulting.html">People &amp; Consulting</a>
            <a href="/pages/services/people-consulting/hr-consulting.html">HR Consulting</a>
            <a href="/pages/services/people-consulting/hrms.html">HRMS</a>
            <a href="/pages/services/people-consulting/employee-workflows.html">Employee Workflows</a>
          </div>

          <!-- DIGITAL GROWTH -->
          <div class="mega-column">
            <h3>DIGITAL GROWTH</h3>
            <a href="/pages/services/digital-growth/digital-growth.html">Digital Growth</a>
            <a href="/pages/services/digital-growth/seo.html">SEO</a>
            <a href="/pages/services/digital-growth/social-content.html">Social &amp; Content</a>
            <a href="/pages/services/digital-growth/paid-campaigns.html">Paid Campaigns</a>
            <a href="/pages/services/digital-growth/advertising-creative.html">Advertising Creative</a>
            <a href="/pages/services/digital-growth/analytics.html">Analytics</a>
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
          <div class="mega-intro">
            <p class="mega-eyebrow">EXPLORE MEGVICA</p>
            <h2>Industries</h2>
            <a class="overview-link" href="/pages/industries/industries.html">
              View overview <span>↗</span>
            </a>
          </div>

          <div class="mega-column">
            <h3>DIRECTORY</h3>
            <a href="/pages/industries/industries.html">All Industries</a>
          </div>

          <div class="mega-column">
            <h3>FOCUS AREAS</h3>
            <a href="/pages/industries/retail-ecommerce.html">Retail &amp; E-commerce</a>
            <a href="/pages/industries/manufacturing.html">Manufacturing</a>
            <a href="/pages/industries/education.html">Education</a>
          </div>

          <div class="mega-column">
            <h3>FOCUS AREAS</h3>
            <a href="/pages/industries/healthcare.html">Healthcare</a>
            <a href="/pages/industries/finance.html">Finance</a>
            <a href="/pages/industries/real-estate.html">Real Estate</a>
          </div>

          <div class="mega-column">
            <h3>FOCUS AREAS</h3>
            <a href="/pages/industries/professional-services.html">Professional Services</a>
            <a href="/pages/industries/hospitality.html">Hospitality</a>
            <a href="/pages/industries/startups.html">Startups</a>
          </div>
        </div>
      </div>

      <!-- OUR WORK -->
      <a class="nav-link" href="/pages/work/our-work.html">Our Work</a>

      <!-- LET'S TALK -->
      <a class="header-cta" href="/pages/contact/contact-us.html">
        Let's Talk <span>↗</span>
      </a>
    </nav>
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

function initializeNavigation() {
    renderReusableHeader();
    renderReusableFooter();

    const header = document.querySelector(".site-header");
    if (!header) return;
    const menuToggle = header.querySelector(".menu-toggle");
    const primaryNavigation = header.querySelector(".primary-navigation");
    const dropdownItems = header.querySelectorAll(".has-mega-menu");
    const MOBILE_BREAKPOINT = 900;
    if (!menuToggle || !primaryNavigation) return;

    function closeDropdowns(exceptItem = null) {
        dropdownItems.forEach((item) => {
            if (item !== exceptItem) {
                item.classList.remove("is-open");
                const trigger = item.querySelector(".nav-trigger");
                if (trigger) trigger.setAttribute("aria-expanded", "false");
            }
        });
    }

    function setMobileMenuState(isOpen) {
        primaryNavigation.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("nav-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        if (!isOpen) closeDropdowns();
    }

    menuToggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const isOpen = !primaryNavigation.classList.contains("is-open");
        setMobileMenuState(isOpen);
    });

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

    document.addEventListener("click", (event) => {
        if (!header.contains(event.target)) {
            closeDropdowns();
            if (primaryNavigation.classList.contains("is-open")) {
                setMobileMenuState(false);
            }
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeDropdowns();
            setMobileMenuState(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > MOBILE_BREAKPOINT) {
            setMobileMenuState(false);
        }
    });

    primaryNavigation.querySelectorAll("a").forEach((link) => {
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