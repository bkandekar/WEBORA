/* ==========================================================================
   WEBORA Shared Configuration & JavaScript Engine (v3.0)
   Covers Phases 1, 2, and 3: Shared Header/Footer, Dropdowns, Mobile Drawer,
   Enquiry Modal, Lead Forms, Stats Counter, FAQ Accordions, Portfolio Filters,
   Blog Loader/Search/Filter/Pagination, Article TOC & Real Social Sharing.
   ========================================================================== */

/* --------------------------------------------------------------------------
   REPLACE WITH REAL DETAILS
   Keep all business details centralized in WEBORA_CONFIG below.
   -------------------------------------------------------------------------- */
const WEBORA_CONFIG = {
  brandName: 'WEBORA',
  tagline: 'Professional Websites That Turn Visitors Into Customers.',
  phone: '+91 92266 80953',
  phoneHref: '+919226680953',
  whatsapp: '918329931123',
  email: 'kandekarbalu8314@gmail.com',
  city: 'Kolhapur, Maharashtra, India', // REPLACE WITH REAL DETAILS
  serviceAreas: 'Kolhapur, Pune, Mumbai, Sangli, Satara & Pan-India', // REPLACE WITH REAL DETAILS
  websiteUrl: 'https://webora.in', // REPLACE WITH REAL DETAILS
  gaId: '', // Optional: e.g. 'G-XXXXXXXXXX' (REPLACE WITH REAL DETAILS)
  formEndpoint: '', // Optional: Web3Forms or Formspree URL (leave empty to open WhatsApp)
  googleReviewsUrl: 'https://www.google.com/search?q=WEBORA+Kolhapur+website+design+reviews', // REPLACE WITH YOUR GOOGLE BUSINESS PROFILE REVIEW LINK
  mapsEmbedUrl: 'https://www.google.com/maps?q=Kolhapur,Maharashtra,India&output=embed', // REPLACE WITH YOUR EXACT OFFICE MAP LINK
  social: {
    facebook: 'https://facebook.com/', // REPLACE WITH REAL DETAILS
    instagram: 'https://instagram.com/', // REPLACE WITH REAL DETAILS
    linkedin: 'https://linkedin.com/', // REPLACE WITH REAL DETAILS
    x: 'https://x.com/', // REPLACE WITH REAL DETAILS
    youtube: 'https://youtube.com/' // REPLACE WITH REAL DETAILS
  },
  stats: [
    { value: 85, suffix: '+', label: 'Websites Launched', note: 'Sample milestone' },
    { value: 94, suffix: '%', label: 'Client Retention', note: 'Sample milestone' },
    { value: 14, suffix: ' Days', label: 'Avg. Business Launch', note: 'Typical timeline' },
    { value: 90, suffix: '+', label: 'Performance Target', note: 'Lighthouse standard' }
  ],
  packages: {
    starter: '₹14,999', // REPLACE WITH REAL DETAILS
    growth: '₹29,999', // REPLACE WITH REAL DETAILS
    ecommerce: '₹49,999' // REPLACE WITH REAL DETAILS
  }
};

/* --------------------------------------------------------------------------
   REPLACE WITH REAL DATA BEFORE LAUNCH
   Sample portfolio and testimonial records for preview and Phase 2 reference.
   -------------------------------------------------------------------------- */
const WEBORA_SAMPLE_DATA = {
  notice: 'Sample portfolio projects and testimonials shown below — replace with verified client data before launch.',
  portfolio: [
    {
      id: 'project-1',
      title: 'Arogya Dental & Skin Clinic',
      category: 'Website Design',
      result: 'Sample Result: +62% online appointment requests in 90 days',
      image: '/src/assets/images/portfolio_healthcare_clinic_1797746993163.webp',
      alt: 'Modern dental and medical clinic reception displaying a calm appointment booking website',
      href: 'project-1.html'
    },
    {
      id: 'project-2',
      title: 'KalaCraft Homeware Store',
      category: 'E-commerce',
      result: 'Sample Result: 2.1x mobile checkout completion after launch',
      image: '/src/assets/images/portfolio_ecommerce_retail_1797746992285.webp',
      alt: 'Artisanal Indian homeware ceramics styled beside an online e-commerce storefront',
      href: 'project-2.html'
    },
    {
      id: 'project-3',
      title: 'IronCore Fitness Studio',
      category: 'Landing Page',
      result: 'Sample Result: 140+ trial pass enquiries in first 60 days',
      image: '/src/assets/images/portfolio_fitness_studio_1797746992541.webp',
      alt: 'Boutique modern strength training gym interior with warm recessed ceiling lighting',
      href: 'project-3.html'
    },
    {
      id: 'project-4',
      title: 'Pragati Coaching Academy',
      category: 'Website Design',
      result: 'Sample Result: Faster batch enquiry routing via WhatsApp',
      image: '',
      alt: 'Pragati Coaching Academy website showcase',
      href: 'project-4.html'
    },
    {
      id: 'project-5',
      title: 'ShieldGuard Pest Control',
      category: 'Redesign',
      result: 'Sample Result: 38% drop in bounce rate on mobile devices',
      image: '',
      alt: 'ShieldGuard Pest Control redesign showcase',
      href: 'project-5.html'
    },
    {
      id: 'project-6',
      title: 'Veda Botanical Salon & Spa',
      category: 'Website Design',
      result: 'Sample Result: Streamlined booking enquiries from Google Maps',
      image: '',
      alt: 'Veda Botanical Salon and Spa website showcase',
      href: 'project-6.html'
    }
  ],
  testimonials: [
    {
      quote:
        'Our clinic website finally looks trustworthy on mobile phones. Patients can check treatments and request a slot directly on WhatsApp without calling three times.',
      name: 'Dr. Rohan Kulkarni',
      role: 'Founder, Arogya Dental Clinic (Sample Placeholder)'
    },
    {
      quote:
        'WEBORA simplified our online catalogue and made checkout straightforward for UPI and card buyers. Managing products no longer feels stressful.',
      name: 'Meera Deshmukh',
      role: 'Owner, KalaCraft Homeware (Sample Placeholder)'
    },
    {
      quote:
        'Before our new landing page, most ad clicks left without messaging us. Now prospects immediately see membership plans and book a trial visit.',
      name: 'Vikram Patil',
      role: 'Director, IronCore Fitness (Sample Placeholder)'
    }
  ]
};

/* ---------- Navigation Definitions ---------- */
const SERVICES_MENU = [
  { label: 'Website Design', href: 'website-design.html' },
  { label: 'Website Development', href: 'website-development.html' },
  { label: 'E-commerce Website', href: 'ecommerce-website.html' },
  { label: 'Landing Page Design', href: 'landing-page-design.html' },
  { label: 'Website Redesign', href: 'website-redesign.html' },
  { label: 'Maintenance & Support', href: 'maintenance-support.html' }
];

const BLOG_CATEGORIES_MENU = [
  { label: 'All Articles', href: 'blog.html', slug: 'all' },
  { label: 'Website Design', href: 'category-website-design.html', slug: 'website-design' },
  { label: 'Website Development', href: 'category-website-development.html', slug: 'website-development' },
  { label: 'SEO & Digital Marketing', href: 'category-seo-digital-marketing.html', slug: 'seo-digital-marketing' },
  { label: 'E-commerce Tips', href: 'category-ecommerce-tips.html', slug: 'ecommerce-tips' },
  { label: 'Business Growth', href: 'category-business-growth.html', slug: 'business-growth' }
];

/* ---------- SVG Helpers ---------- */
function getWordmarkSVG() {
  return `
    <svg class="brand-wordmark" width="138" height="28" viewBox="0 0 138 28" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(WEBORA_CONFIG.brandName)}">
      <rect x="0" y="3" width="22" height="22" rx="5" fill="#FFC107"/>
      <path d="M5.2 9.5L8.3 18.5L11 11.7L13.7 18.5L16.8 9.5" stroke="#0B1426" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="31" y="20" fill="#FFFFFF" font-family="Montserrat, system-ui, sans-serif" font-weight="800" font-size="18.5" letter-spacing="0.06em">WEBORA</text>
    </svg>
  `.trim();
}

function getChevronSVG() {
  return `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
}

function getWhatsAppSVG(size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.17h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.21 8.21 0 0 1-1.26-4.41c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.25-8.24 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z"/></svg>`;
}

function getFallbackCoverHTML(title) {
  return `
    <div class="media-fallback" role="img" aria-label="${escapeHtml(title)}">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2"/>
        <path d="M3 10h18"/>
        <path d="M8 15h4"/>
      </svg>
      <span class="media-fallback-label">${escapeHtml(title)}</span>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCurrentPageFile() {
  const path = window.location.pathname || '';
  const parts = path.split('/').filter(Boolean);
  const file = parts.length ? parts[parts.length - 1] : 'index.html';
  return file.includes('.') ? file.toLowerCase() : 'index.html';
}

function slugifyCategory(category) {
  return String(category || '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(
    message || `Hello ${WEBORA_CONFIG.brandName}, I would like to discuss a website project.`
  );
  return `https://wa.me/${WEBORA_CONFIG.whatsapp}?text=${encoded}`;
}

/* ---------- Toast Helper ---------- */
function showToast(message) {
  let toast = document.getElementById('webora-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'webora-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toast._hideTimer);
  toast._hideTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}

/* ---------- Optional Analytics ---------- */
function initAnalytics() {
  const id = (WEBORA_CONFIG.gaId || '').trim();
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id);
}

/* ---------- Shared Header & Mobile Drawer ---------- */
function renderHeader() {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  const currentFile = getCurrentPageFile();
  const isServicesActive =
    currentFile === 'services.html' || SERVICES_MENU.some((item) => item.href === currentFile);
  const isBlogActive =
    currentFile === 'blog.html' ||
    currentFile.startsWith('post-') ||
    currentFile.startsWith('category-');
  const isPortfolioActive =
    currentFile === 'portfolio.html' || currentFile.startsWith('project-');

  const servicesDesktopItems = SERVICES_MENU.map(
    (item) =>
      `<a class="dropdown-link${currentFile === item.href ? ' is-active' : ''}" href="${item.href}"${
        currentFile === item.href ? ' aria-current="page"' : ''
      }>${escapeHtml(item.label)}</a>`
  ).join('');

  const blogDesktopItems = BLOG_CATEGORIES_MENU.map((item, idx) => {
    const isActive = currentFile === item.href;
    const divider = idx === 0 ? '<div class="dropdown-divider" role="separator"></div>' : '';
    return `${`<a class="dropdown-link${isActive ? ' is-active' : ''}" href="${item.href}"${
      isActive ? ' aria-current="page"' : ''
    }>${escapeHtml(item.label)}</a>`}${divider}`;
  }).join('');

  const servicesMobileItems = SERVICES_MENU.map(
    (item) =>
      `<a class="mobile-sublink${currentFile === item.href ? ' is-active' : ''}" href="${item.href}">${escapeHtml(
        item.label
      )}</a>`
  ).join('');

  const blogMobileItems = BLOG_CATEGORIES_MENU.map(
    (item) =>
      `<a class="mobile-sublink${currentFile === item.href ? ' is-active' : ''}" href="${item.href}">${escapeHtml(
        item.label
      )}</a>`
  ).join('');

  mount.innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a href="index.html" class="brand-link" aria-label="${escapeHtml(WEBORA_CONFIG.brandName)} Home">
          ${getWordmarkSVG()}
        </a>

        <nav class="primary-nav" aria-label="Primary navigation">
          <a class="nav-link" href="index.html"${currentFile === 'index.html' ? ' aria-current="page"' : ''}>Home</a>

          <div class="nav-item" data-dropdown="services">
            <button
              type="button"
              class="nav-dropdown-trigger${isServicesActive ? ' is-active' : ''}"
              aria-expanded="false"
              aria-haspopup="true"
              aria-controls="dropdown-services"
            >
              Services ${getChevronSVG()}
            </button>
            <div class="nav-dropdown-menu" id="dropdown-services" role="menu">
              <a class="dropdown-link${currentFile === 'services.html' ? ' is-active' : ''}" href="services.html">All Services Overview</a>
              <div class="dropdown-divider" role="separator"></div>
              ${servicesDesktopItems}
            </div>
          </div>

          <a class="nav-link" href="portfolio.html"${isPortfolioActive ? ' aria-current="page"' : ''}>Portfolio</a>

          <div class="nav-item" data-dropdown="blog">
            <button
              type="button"
              class="nav-dropdown-trigger${isBlogActive ? ' is-active' : ''}"
              aria-expanded="false"
              aria-haspopup="true"
              aria-controls="dropdown-blog"
            >
              Blog ${getChevronSVG()}
            </button>
            <div class="nav-dropdown-menu" id="dropdown-blog" role="menu">
              ${blogDesktopItems}
            </div>
          </div>

          <a class="nav-link" href="about.html"${currentFile === 'about.html' ? ' aria-current="page"' : ''}>About</a>
          <a class="nav-link" href="contact.html"${currentFile === 'contact.html' ? ' aria-current="page"' : ''}>Contact</a>
        </nav>

        <div class="header-actions">
          <button type="button" class="btn btn-primary btn-sm header-cta" data-open-enquiry="General Consultation">
            Get Free Consultation
          </button>
          <button
            type="button"
            class="mobile-menu-toggle"
            id="mobile-menu-open"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16"/>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop" hidden></div>
    <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden="true">
      <div class="mobile-drawer-head">
        <a href="index.html" class="brand-link" aria-label="${escapeHtml(WEBORA_CONFIG.brandName)} Home">
          ${getWordmarkSVG()}
        </a>
        <button type="button" class="drawer-close" id="mobile-menu-close" aria-label="Close navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18"/>
          </svg>
        </button>
      </div>

      <ul class="mobile-nav-list">
        <li>
          <a class="mobile-nav-link" href="index.html"${currentFile === 'index.html' ? ' aria-current="page"' : ''}>Home</a>
        </li>
        <li>
          <button type="button" class="mobile-accordion-trigger${isServicesActive ? ' is-active' : ''}" aria-expanded="false" aria-controls="mobile-panel-services">
            Services ${getChevronSVG()}
          </button>
          <div class="mobile-accordion-panel" id="mobile-panel-services">
            <a class="mobile-sublink${currentFile === 'services.html' ? ' is-active' : ''}" href="services.html">All Services Overview</a>
            ${servicesMobileItems}
          </div>
        </li>
        <li>
          <a class="mobile-nav-link" href="portfolio.html"${isPortfolioActive ? ' aria-current="page"' : ''}>Portfolio</a>
        </li>
        <li>
          <button type="button" class="mobile-accordion-trigger${isBlogActive ? ' is-active' : ''}" aria-expanded="false" aria-controls="mobile-panel-blog">
            Blog ${getChevronSVG()}
          </button>
          <div class="mobile-accordion-panel" id="mobile-panel-blog">
            ${blogMobileItems}
          </div>
        </li>
        <li>
          <a class="mobile-nav-link" href="about.html"${currentFile === 'about.html' ? ' aria-current="page"' : ''}>About</a>
        </li>
        <li>
          <a class="mobile-nav-link" href="contact.html"${currentFile === 'contact.html' ? ' aria-current="page"' : ''}>Contact</a>
        </li>
      </ul>

      <div class="mobile-drawer-footer">
        <button type="button" class="btn btn-primary btn-full" data-open-enquiry="General Consultation">
          Get Free Consultation
        </button>
        <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-full">
          Chat on WhatsApp
        </a>
      </div>
    </aside>
  `;

  initNavigationInteractions();
}

function initNavigationInteractions() {
  const dropdownWrappers = Array.from(document.querySelectorAll('[data-dropdown]'));

  function closeAllDropdowns(except) {
    dropdownWrappers.forEach((wrapper) => {
      if (wrapper === except) return;
      const trigger = wrapper.querySelector('.nav-dropdown-trigger');
      const menu = wrapper.querySelector('.nav-dropdown-menu');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (menu) menu.classList.remove('is-open');
    });
  }

  dropdownWrappers.forEach((wrapper) => {
    const trigger = wrapper.querySelector('.nav-dropdown-trigger');
    const menu = wrapper.querySelector('.nav-dropdown-menu');
    if (!trigger || !menu) return;

    let closeTimer;

    function openMenu() {
      window.clearTimeout(closeTimer);
      closeAllDropdowns(wrapper);
      trigger.setAttribute('aria-expanded', 'true');
      menu.classList.add('is-open');
    }

    function scheduleClose() {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        trigger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      }, 150);
    }

    wrapper.addEventListener('mouseenter', openMenu);
    wrapper.addEventListener('mouseleave', scheduleClose);

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
      } else {
        openMenu();
      }
    });

    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        openMenu();
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });

    wrapper.addEventListener('focusout', () => {
      window.setTimeout(() => {
        if (!wrapper.contains(document.activeElement)) {
          trigger.setAttribute('aria-expanded', 'false');
          menu.classList.remove('is-open');
        }
      }, 0);
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-dropdown]')) {
      closeAllDropdowns();
    }
  });

  // Mobile Drawer
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');

  function setDrawerOpen(isOpen) {
    if (!drawer || !backdrop || !openBtn) return;
    openBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
    drawer.classList.toggle('is-open', isOpen);
    backdrop.hidden = !isOpen;
    backdrop.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    if (isOpen && closeBtn) {
      closeBtn.focus();
    } else if (!isOpen) {
      openBtn.focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawerOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawerOpen(false));

  // Mobile Accordions
  document.querySelectorAll('.mobile-accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });
  });

  // Close mobile drawer when clicking consultation button inside
  drawer?.querySelectorAll('[data-open-enquiry]').forEach((btn) => {
    btn.addEventListener('click', () => setDrawerOpen(false));
  });

  // Global Escape handler
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllDropdowns();
      if (drawer && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
      if (document.getElementById('enquiry-modal')?.classList.contains('is-open')) {
        closeEnquiryModal();
      }
    }
  });
}

/* ---------- Shared Footer & Floating Controls ---------- */
function renderFooter() {
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  const year = new Date().getFullYear();

  const serviceLinks = SERVICES_MENU.map(
    (s) => `<li><a href="${s.href}">${escapeHtml(s.label)}</a></li>`
  ).join('');

  const blogLinks = BLOG_CATEGORIES_MENU.map(
    (c) => `<li><a href="${c.href}">${escapeHtml(c.label)}</a></li>`
  ).join('');

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="brand-link" aria-label="${escapeHtml(WEBORA_CONFIG.brandName)} Home">
              ${getWordmarkSVG()}
            </a>
            <p>
              ${escapeHtml(WEBORA_CONFIG.tagline)} Serving local businesses, clinics, coaching institutes, gyms, retailers, and growing brands across India.
            </p>
            <button type="button" class="btn btn-primary btn-sm" data-open-enquiry="Footer Consultation">
              Get Free Consultation
            </button>
          </div>

          <div class="footer-col">
            <h3>Quick Links</h3>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="portfolio.html">Portfolio</a></li>
              <li><a href="about.html">About WEBORA</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="website-design-kolhapur.html">Kolhapur Agency</a></li>
              <li><a href="clinic-website-design.html">Clinic Websites</a></li>
              <li><a href="coaching-website-design.html">Coaching Websites</a></li>
              <li><a href="gym-website-design.html">Gym Websites</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Services</h3>
            <ul class="footer-links">
              ${serviceLinks}
            </ul>
          </div>

          <div class="footer-col">
            <h3>Blog Categories</h3>
            <ul class="footer-links">
              ${blogLinks}
            </ul>
          </div>

          <div class="footer-col">
            <h3>Contact</h3>
            <ul class="footer-links">
              <li><a href="tel:${escapeHtml(WEBORA_CONFIG.phoneHref)}">${escapeHtml(WEBORA_CONFIG.phone)}</a></li>
              <li><a href="mailto:${escapeHtml(WEBORA_CONFIG.email)}">${escapeHtml(WEBORA_CONFIG.email)}</a></li>
              <li><span>${escapeHtml(WEBORA_CONFIG.city)}</span></li>
              <li><a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp Chat</a></li>
            </ul>
            <div class="social-row" aria-label="Social media links">
              <a class="social-icon-link" href="${escapeHtml(WEBORA_CONFIG.social.facebook)}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z"/></svg>
              </a>
              <a class="social-icon-link" href="${escapeHtml(WEBORA_CONFIG.social.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a class="social-icon-link" href="${escapeHtml(WEBORA_CONFIG.social.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.5H3.6V20h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3.2-1.7-4.9-4.1-4.9-1.9 0-2.7 1-3.2 1.8V8.5H9.8c0 .9 0 11.5 0 11.5h3.3v-6.4c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h3.2v-6.6z"/></svg>
              </a>
              <a class="social-icon-link" href="${escapeHtml(WEBORA_CONFIG.social.x)}" target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.2 2h3.1l-6.8 7.8L22.5 22h-6.2l-4.9-6.4L5.8 22H2.7l7.3-8.3L2.2 2h6.3l4.4 5.8L18.2 2zm-1.1 18h1.7L7.6 3.9H5.8L17.1 20z"/></svg>
              </a>
              <a class="social-icon-link" href="${escapeHtml(WEBORA_CONFIG.social.youtube)}" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>
              </a>
              <a class="social-icon-link" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                ${getWhatsAppSVG(17)}
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p style="margin:0;">&copy; <span id="footer-year">${year}</span> ${escapeHtml(WEBORA_CONFIG.brandName)}. All rights reserved.</p>
          <div class="footer-legal-links">
            <a href="privacy-policy.html">Privacy Policy</a>
            <a href="terms.html">Terms of Service</a>
            <a href="rss.xml">RSS Feed</a>
            <a href="sitemap.xml">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>

    <a
      class="floating-whatsapp"
      href="${buildWhatsAppUrl('Hello WEBORA, I would like a free website consultation.')}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WEBORA on WhatsApp"
    >
      ${getWhatsAppSVG(26)}
    </a>

    <nav class="mobile-sticky-bar" aria-label="Quick contact actions">
      <a class="mobile-bar-btn" href="tel:${escapeHtml(WEBORA_CONFIG.phoneHref)}">Call</a>
      <a class="mobile-bar-btn" href="${buildWhatsAppUrl('Hello WEBORA, I would like to discuss a website.')}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <button type="button" class="mobile-bar-btn" data-open-enquiry="Mobile Bar Consultation">Consult</button>
    </nav>
  `;
}

/* ---------- Shared Enquiry Modal ---------- */
let lastFocusedBeforeModal = null;

function renderEnquiryModal() {
  if (document.getElementById('enquiry-modal')) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div class="modal-backdrop" id="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title" hidden>
      <div class="modal-dialog">
        <div class="modal-head">
          <div>
            <h2 id="enquiry-modal-title">Get a Free Website Consultation</h2>
            <p>Share your business goals. We respond within one working day.</p>
          </div>
          <button type="button" class="modal-close" id="enquiry-modal-close" aria-label="Close consultation modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18"/>
            </svg>
          </button>
        </div>

        <form id="enquiry-form" data-lead-form novalidate>
          <input type="text" name="website_hp" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />
          <div class="form-grid form-grid-2">
            <div class="form-field">
              <label class="form-label" for="eq-name">Full Name *</label>
              <input class="form-input" id="eq-name" name="name" type="text" required placeholder="Your full name" />
              <span class="field-error" data-error-for="name"></span>
            </div>
            <div class="form-field">
              <label class="form-label" for="eq-phone">Phone / WhatsApp *</label>
              <input class="form-input" id="eq-phone" name="phone" type="tel" required placeholder="+91 98765 43210" />
              <span class="field-error" data-error-for="phone"></span>
            </div>
          </div>

          <div class="form-grid form-grid-2" style="margin-top:14px;">
            <div class="form-field">
              <label class="form-label" for="eq-email">Email Address *</label>
              <input class="form-input" id="eq-email" name="email" type="email" required placeholder="you@business.com" />
              <span class="field-error" data-error-for="email"></span>
            </div>
            <div class="form-field">
              <label class="form-label" for="eq-service">Service Required *</label>
              <select class="form-select" id="eq-service" name="service" required>
                <option value="">Select a service</option>
                <option value="Website Design">Website Design</option>
                <option value="Website Development">Website Development</option>
                <option value="E-commerce Website">E-commerce Website</option>
                <option value="Landing Page Design">Landing Page Design</option>
                <option value="Website Redesign">Website Redesign</option>
                <option value="Maintenance & Support">Maintenance &amp; Support</option>
                <option value="Free Website Audit">Free Website Audit</option>
              </select>
              <span class="field-error" data-error-for="service"></span>
            </div>
          </div>

          <div class="form-field" style="margin-top:14px;">
            <label class="form-label" for="eq-budget">Estimated Budget Range</label>
            <select class="form-select" id="eq-budget" name="budget">
              <option value="Under ₹15,000">Under ₹15,000</option>
              <option value="₹15,000 – ₹30,000" selected>₹15,000 – ₹30,000</option>
              <option value="₹30,000 – ₹60,000">₹30,000 – ₹60,000</option>
              <option value="₹60,000+">₹60,000+</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </div>

          <div class="form-field" style="margin-top:14px;">
            <label class="form-label" for="eq-message">Project Details *</label>
            <textarea class="form-textarea" id="eq-message" name="message" required placeholder="Tell us about your business and what you want your website to achieve."></textarea>
            <span class="field-error" data-error-for="message"></span>
          </div>

          <div style="margin-top:18px;">
            <button type="submit" class="btn btn-primary btn-full" data-submit-btn>
              Send Enquiry
            </button>
          </div>
          <div class="form-status" data-form-status role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper.firstElementChild);

  const modal = document.getElementById('enquiry-modal');
  const closeBtn = document.getElementById('enquiry-modal-close');

  closeBtn?.addEventListener('click', closeEnquiryModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeEnquiryModal();
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-enquiry]');
    if (!trigger) return;
    event.preventDefault();
    const preset = trigger.getAttribute('data-open-enquiry') || '';
    openEnquiryModal(preset);
  });
}

function openEnquiryModal(servicePreset) {
  const modal = document.getElementById('enquiry-modal');
  if (!modal) return;
  lastFocusedBeforeModal = document.activeElement;
  const serviceSelect = document.getElementById('eq-service');
  if (serviceSelect && servicePreset) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === servicePreset.toLowerCase()
    );
    if (match) serviceSelect.value = match.value;
  }
  modal.hidden = false;
  modal.classList.add('is-open');
  document.body.classList.add('modal-open');
  const firstInput = document.getElementById('eq-name');
  firstInput?.focus();
}

function closeEnquiryModal() {
  const modal = document.getElementById('enquiry-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
}

/* ---------- Lead Form Validation & Submission ---------- */
function initLeadForms() {
  document.querySelectorAll('[data-lead-form]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      // Honeypot check
      const hp = form.querySelector('input[name="website_hp"]');
      if (hp && hp.value.trim() !== '') return;

      const statusBox = form.querySelector('[data-form-status]');
      const submitBtn = form.querySelector('[data-submit-btn]');
      const clearErrors = () => {
        form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
        form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
        if (statusBox) {
          statusBox.className = 'form-status';
          statusBox.textContent = '';
        }
      };

      clearErrors();

      const name = form.querySelector('[name="name"]')?.value.trim() || '';
      const email = form.querySelector('[name="email"]')?.value.trim() || '';
      const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
      const service = form.querySelector('[name="service"]')?.value.trim() || '';
      const budget = form.querySelector('[name="budget"]')?.value.trim() || 'Not specified';
      const message = form.querySelector('[name="message"]')?.value.trim() || '';

      let isValid = true;
      function setError(fieldName, text) {
        isValid = false;
        const input = form.querySelector(`[name="${fieldName}"]`);
        const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
        if (input) input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = text;
      }

      if (name.length < 2) setError('name', 'Please enter your full name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setError('email', 'Please enter a valid email address.');
      if (phone.replace(/\D/g, '').length < 10) setError('phone', 'Please enter a valid 10-digit phone or WhatsApp number.');
      if (!service) setError('service', 'Please select the service you need.');
      if (message.length < 10) setError('message', 'Please share at least a short sentence about your project.');

      if (!isValid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      const originalText = submitBtn ? submitBtn.textContent : 'Send Enquiry';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      const endpoint = (WEBORA_CONFIG.formEndpoint || '').trim();
      if (endpoint) {
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, phone, service, budget, message, source: window.location.href })
          });
          if (!response.ok) throw new Error('Submission failed');
          if (statusBox) {
            statusBox.className = 'form-status is-success';
            statusBox.textContent = 'Thank you. Your enquiry has been received. We will contact you within one working day.';
          }
          form.reset();
        } catch (_err) {
          if (statusBox) {
            statusBox.className = 'form-status is-error';
            statusBox.textContent = 'We could not send your enquiry right now. Please message us directly on WhatsApp or call ' + WEBORA_CONFIG.phone + '.';
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        }
      } else {
        // Fallback: open WhatsApp with prefilled enquiry details
        const waText = [
          `Hello ${WEBORA_CONFIG.brandName},`,
          `New website enquiry:`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Service: ${service}`,
          `Budget: ${budget}`,
          `Message: ${message}`
        ].join('\n');

        const waUrl = buildWhatsAppUrl(waText);
        if (statusBox) {
          statusBox.className = 'form-status is-success';
          statusBox.innerHTML = `Enquiry prepared! Opening WhatsApp to send your message. If it did not open, <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">tap here to send via WhatsApp</a>.`;
        }
        const link = document.createElement('a');
        link.href = waUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.click();

        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  });

  // Newsletter / Audit quick form (if present on blog.html)
  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const statusEl = form.querySelector('[data-form-status]');
      const val = emailInput?.value.trim() || '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        if (statusEl) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Please enter a valid email address.';
        }
        return;
      }
      const waUrl = buildWhatsAppUrl(`Hello ${WEBORA_CONFIG.brandName}, please send new website growth guides to: ${val}`);
      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.innerHTML = `Thanks! To receive direct updates on WhatsApp, <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">confirm your subscription here</a>.`;
      }
      form.reset();
    });
  });
}

/* ---------- Animated Statistics ---------- */
function initStatsCounter() {
  const counters = Array.from(document.querySelectorAll('[data-stat-target]'));
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderFinal(el) {
    const target = Number(el.getAttribute('data-stat-target')) || 0;
    const suffix = el.getAttribute('data-stat-suffix') || '';
    el.textContent = `${target}${suffix}`;
  }

  if (prefersReduced || !('IntersectionObserver' in window)) {
    counters.forEach(renderFinal);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute('data-stat-target')) || 0;
        const suffix = el.getAttribute('data-stat-suffix') || '';
        const duration = 900;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.textContent = `${target}${suffix}`;
          }
        }
        window.requestAnimationFrame(step);
        obs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ---------- Accessible FAQ Accordions ---------- */
function initAccordions() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.classList.toggle('is-open', !isExpanded);
    });
  });
}

/* ---------- Portfolio Filtering ---------- */
function initPortfolioFilters() {
  const filterBars = document.querySelectorAll('[data-portfolio-filters]');
  if (!filterBars.length) return;

  filterBars.forEach((bar) => {
    const targetId = bar.getAttribute('data-portfolio-filters');
    const grid = document.getElementById(targetId);
    if (!grid) return;

    const buttons = Array.from(bar.querySelectorAll('.filter-btn'));
    const cards = Array.from(grid.querySelectorAll('[data-category]'));

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const cardCat = card.getAttribute('data-category') || '';
          card.hidden = filter !== 'all' && cardCat !== filter;
        });
      });
    });
  });
}

/* ---------- Blog System: Loader, Search, Filters & Pagination ---------- */
function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00+05:30`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function buildBlogCardHTML(post) {
  const articleUrl = `post-${encodeURIComponent(post.slug)}.html`;
  const absoluteShareUrl = `${WEBORA_CONFIG.websiteUrl.replace(/\/$/, '')}/${articleUrl}`;
  const mediaHTML = post.featuredImage
    ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.imageAlt || post.title)}" width="640" height="360" loading="lazy" onerror="this.parentElement.innerHTML = window.__weboraFallback('${escapeHtml(post.title).replace(/'/g, '')}')" />`
    : getFallbackCoverHTML(post.title);

  return `
    <article class="blog-card" data-category="${escapeHtml(slugifyCategory(post.category))}">
      <a href="${articleUrl}" class="card-media" aria-label="Read ${escapeHtml(post.title)}">
        ${mediaHTML}
      </a>
      <div class="blog-card-body">
        <div class="meta-line">
          <span class="meta-cat">${escapeHtml(post.category)}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(formatDisplayDate(post.publishDate))}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(post.readingTime || '5 min read')}</span>
        </div>
        <h3 class="blog-card-title">
          <a href="${articleUrl}">${escapeHtml(post.title)}</a>
        </h3>
        <p class="blog-card-excerpt">${escapeHtml(post.excerpt || '')}</p>
        <div class="blog-card-footer">
          <a href="${articleUrl}" class="text-link">Read Article &rarr;</a>
          <button
            type="button"
            class="blog-share-btn"
            data-quick-share-url="${escapeHtml(absoluteShareUrl)}"
            data-quick-share-title="${escapeHtml(post.title)}"
            aria-label="Share ${escapeHtml(post.title)}"
          >
            Share
          </button>
        </div>
      </div>
    </article>
  `;
}

window.__weboraFallback = function (title) {
  return getFallbackCoverHTML(title || 'WEBORA Article');
};

async function fetchBlogIndex() {
  try {
    const res = await fetch('blog-index.json', { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : Array.isArray(data.articles) ? data.articles : [];
    return list.sort((a, b) => {
      const dateA = new Date(`${a.publishDate}T${a.publishTime || '09:00'}:00+05:30`).getTime();
      const dateB = new Date(`${b.publishDate}T${b.publishTime || '09:00'}:00+05:30`).getTime();
      return dateB - dateA;
    });
  } catch (_err) {
    return [];
  }
}

async function initHomepageLatestPosts() {
  const container = document.getElementById('latest-blog-grid');
  if (!container) return;

  const articles = await fetchBlogIndex();
  const latest = articles.slice(0, 3);

  if (!latest.length) {
    container.innerHTML = `
      <div class="blog-empty-state" style="grid-column: 1 / -1;">
        <h3>New Articles Coming Soon</h3>
        <p>Our editorial team publishes practical guides on website design, development, SEO, and growing Indian businesses online. Check back shortly or explore our blog categories.</p>
        <a href="blog.html" class="btn btn-navy btn-sm">Visit Blog Section</a>
      </div>
    `;
    return;
  }

  container.innerHTML = latest.map(buildBlogCardHTML).join('');
}

async function initBlogListingPage() {
  const grid = document.getElementById('blog-listing-grid');
  if (!grid) return;

  const searchInput = document.getElementById('blog-search-input');
  const filterBar = document.getElementById('blog-filter-bar');
  const featuredMount = document.getElementById('blog-featured-slot');
  const paginationMount = document.getElementById('blog-pagination');
  const fixedCategory = (grid.getAttribute('data-fixed-category') || '').trim().toLowerCase();

  const PER_PAGE = 9;
  let allArticles = await fetchBlogIndex();
  if (fixedCategory && fixedCategory !== 'all') {
    allArticles = allArticles.filter((a) => slugifyCategory(a.category) === fixedCategory);
  }

  let activeCategory = fixedCategory || 'all';
  let searchQuery = '';
  let currentPage = 1;

  function renderFeatured(articles) {
    if (!featuredMount) return;
    if (searchQuery || (activeCategory !== 'all' && !fixedCategory)) {
      featuredMount.innerHTML = '';
      return;
    }
    const featured = articles.find((a) => a.featured) || articles[0];
    if (!featured) {
      featuredMount.innerHTML = '';
      return;
    }
    const url = `post-${encodeURIComponent(featured.slug)}.html`;
    const mediaHTML = featured.featuredImage
      ? `<img src="${escapeHtml(featured.featuredImage)}" alt="${escapeHtml(featured.imageAlt || featured.title)}" width="800" height="450" onerror="this.parentElement.innerHTML = window.__weboraFallback('${escapeHtml(featured.title).replace(/'/g, '')}')" />`
      : getFallbackCoverHTML(featured.title);

    featuredMount.innerHTML = `
      <article class="featured-article">
        <a href="${url}" class="featured-article-media">${mediaHTML}</a>
        <div class="featured-article-body">
          <p class="eyebrow" style="margin-bottom:8px;">Featured Article</p>
          <div class="meta-line">
            <span class="meta-cat">${escapeHtml(featured.category)}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(formatDisplayDate(featured.publishDate))}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(featured.readingTime || '5 min read')}</span>
          </div>
          <h2><a href="${url}">${escapeHtml(featured.title)}</a></h2>
          <p>${escapeHtml(featured.excerpt || '')}</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
            <a href="${url}" class="btn btn-primary btn-sm">Read Full Article</a>
            <span style="font-size:0.85rem;color:var(--color-text-muted-light);">By ${escapeHtml(featured.author || 'WEBORA Editorial Team')}</span>
          </div>
        </div>
      </article>
    `;
  }

  function getFiltered() {
    return allArticles.filter((post) => {
      const catMatch =
        activeCategory === 'all' || slugifyCategory(post.category) === activeCategory;
      if (!catMatch) return false;
      if (!searchQuery) return true;
      const hay = [
        post.title,
        post.category,
        post.excerpt,
        Array.isArray(post.tags) ? post.tags.join(' ') : ''
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(searchQuery);
    });
  }

  function renderPagination(totalPages) {
    if (!paginationMount) return;
    if (totalPages <= 1) {
      paginationMount.innerHTML = '';
      return;
    }

    let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${
      currentPage === 1 ? 'disabled' : ''
    }>Previous</button>`;

    for (let i = 1; i <= totalPages; i++) {
      html += `<button type="button" class="page-btn${i === currentPage ? ' is-active' : ''}" data-page="${i}"${
        i === currentPage ? ' aria-current="page"' : ''
      }>${i}</button>`;
    }

    html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${
      currentPage === totalPages ? 'disabled' : ''
    }>Next</button>`;

    paginationMount.innerHTML = html;
    paginationMount.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.getAttribute('data-page'));
        if (next >= 1 && next <= totalPages && next !== currentPage) {
          currentPage = next;
          render();
          grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function render() {
    const filtered = getFiltered();
    renderFeatured(filtered);

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="blog-empty-state" style="grid-column: 1 / -1;">
          <h3>No matching articles published yet</h3>
          <p>${
            searchQuery
              ? `No articles matched "${escapeHtml(searchQuery)}". Try a different keyword or reset the category filter.`
              : 'Articles added to content/blog/ will appear here automatically after running the publishing build.'
          }</p>
          <a href="contact.html" class="btn btn-primary btn-sm">Request a Topic or Consultation</a>
        </div>
      `;
      renderPagination(0);
      return;
    }

    const totalPages = Math.ceil(filtered.length / PER_PAGE);
    if (currentPage > totalPages) currentPage = 1;
    const start = (currentPage - 1) * PER_PAGE;
    const slice = filtered.slice(start, start + PER_PAGE);

    grid.innerHTML = slice.map(buildBlogCardHTML).join('');
    renderPagination(totalPages);
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      currentPage = 1;
      render();
    });
  }

  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter') || 'all';
        currentPage = 1;
        filterBar.querySelectorAll('.filter-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        render();
      });
    });
  }

  render();
}

/* ---------- Article Automatic Table of Contents ---------- */
function initArticleTOC() {
  const content = document.querySelector('.article-content');
  const tocList = document.getElementById('article-toc-list');
  if (!content || !tocList) return;

  const box = tocList.closest('.toc-box');
  const headings = Array.from(content.querySelectorAll('h2, h3'));
  if (!headings.length) {
    if (box) box.style.display = 'none';
    return;
  }

  tocList.innerHTML = headings
    .map((h, i) => {
      if (!h.id) {
        const clean = h.textContent
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
        h.id = clean || `section-${i + 1}`;
      }
      const cls = h.tagName === 'H3' ? ' class="toc-level-3"' : '';
      return `<li${cls}><a href="#${escapeHtml(h.id)}">${escapeHtml(h.textContent)}</a></li>`;
    })
    .join('');

  const toggleBtn = box ? box.querySelector('.toc-toggle') : null;
  if (toggleBtn && box) {
    const setOpen = (isOpen) => {
      box.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      tocList.hidden = !isOpen;
    };

    setOpen(false);
    toggleBtn.addEventListener('click', () => {
      const nextOpen = !box.classList.contains('is-open');
      setOpen(nextOpen);
    });
  }
}

/* ---------- Real Social Sharing & Instagram Story Card ---------- */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok;
}

function downloadInstagramStoryCard(title, category, urlText) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep Navy background
  ctx.fillStyle = '#0B1426';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Accent bar
  ctx.fillStyle = '#FFC107';
  ctx.fillRect(96, 220, 110, 10);

  // Brand
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 54px Montserrat, Arial, sans-serif';
  ctx.fillText(WEBORA_CONFIG.brandName, 96, 320);

  // Category
  ctx.fillStyle = '#00D4FF';
  ctx.font = '700 34px Inter, Arial, sans-serif';
  ctx.fillText((category || 'WEBORA Insights').toUpperCase(), 96, 520);

  // Wrapped Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 72px Montserrat, Arial, sans-serif';
  const words = (title || '').split(/\s+/);
  let line = '';
  let y = 650;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > 888 && line) {
      ctx.fillText(line, 96, y);
      line = words[i];
      y += 92;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 96, y);

  // Footer instruction
  ctx.fillStyle = '#9AA6BD';
  ctx.font = '500 34px Inter, Arial, sans-serif';
  ctx.fillText('Paste the article link in an Instagram Story Link Sticker:', 96, 1580);
  ctx.fillStyle = '#FFC107';
  ctx.font = '600 30px Inter, Arial, sans-serif';
  ctx.fillText(urlText.slice(0, 56), 96, 1645);

  const link = document.createElement('a');
  link.download = 'webora-instagram-story.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Instagram Story card downloaded. Copy the link to add a Story sticker.');
}

function initSocialSharing() {
  // Quick share buttons on blog cards
  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-quick-share-url]');
    if (!btn) return;
    const url = btn.getAttribute('data-quick-share-url') || window.location.href;
    const title = btn.getAttribute('data-quick-share-title') || document.title;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (_err) {
        // User dismissed or unsupported, fall back to copy
      }
    }
    try {
      await copyText(url);
      showToast('Article link copied to clipboard.');
    } catch (_err) {
      showToast('Could not copy link automatically.');
    }
  });

  // Full share panel on article pages
  const panel = document.querySelector('[data-share-panel]');
  if (!panel) return;

  const canonical =
    document.querySelector('link[rel="canonical"]')?.getAttribute('href') || window.location.href;
  const title =
    panel.getAttribute('data-share-title') ||
    document.querySelector('h1')?.textContent.trim() ||
    document.title;
  const category = panel.getAttribute('data-share-category') || 'Blog';

  const waBtn = panel.querySelector('[data-share="whatsapp"]');
  const fbBtn = panel.querySelector('[data-share="facebook"]');
  const liBtn = panel.querySelector('[data-share="linkedin"]');
  const xBtn = panel.querySelector('[data-share="x"]');
  const copyBtn = panel.querySelector('[data-share="copy"]');
  const nativeBtn = panel.querySelector('[data-share="native"]');
  const igCopyBtn = panel.querySelector('[data-share="ig-copy"]');
  const igCardBtn = panel.querySelector('[data-share="ig-card"]');

  const encodedUrl = encodeURIComponent(canonical);
  const encodedTitle = encodeURIComponent(title);

  if (waBtn) waBtn.href = `https://wa.me/?text=${encodeURIComponent(`${title} — ${canonical}`)}`;
  if (fbBtn) fbBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  if (liBtn) liBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  if (xBtn) xBtn.href = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;

  async function handleCopy() {
    try {
      await copyText(canonical);
      showToast('Article link copied! Paste it into Instagram, WhatsApp, or email.');
    } catch (_err) {
      showToast('Please copy the URL from your browser address bar.');
    }
  }

  copyBtn?.addEventListener('click', handleCopy);
  igCopyBtn?.addEventListener('click', handleCopy);
  igCardBtn?.addEventListener('click', () => downloadInstagramStoryCard(title, category, canonical));

  if (nativeBtn) {
    if (navigator.share) {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener('click', async () => {
        try {
          await navigator.share({ title, url: canonical });
        } catch (_err) {
          // Dismissed by user
        }
      });
    } else {
      nativeBtn.hidden = true;
    }
  }
}

/* ---------- GA4 Conversion Tracking Helper ---------- */
function trackEvent(eventName, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

function initConversionTracking() {
  document.addEventListener('click', (event) => {
    const waLink = event.target.closest('a[href*="wa.me/"]');
    if (waLink) {
      trackEvent('whatsapp_click', { link_url: waLink.href, page_path: window.location.pathname });
    }
    const telLink = event.target.closest('a[href^="tel:"]');
    if (telLink) {
      trackEvent('call_click', { phone: telLink.getAttribute('href'), page_path: window.location.pathname });
    }
  });
}

/* ---------- Interactive Website Cost Calculator ---------- */
function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function initCostCalculator() {
  const root = document.getElementById('cost-calculator');
  if (!root) return;

  const typeButtons = Array.from(root.querySelectorAll('[data-calc-type]'));
  const pagesInput = document.getElementById('calc-pages');
  const pagesVal = document.getElementById('calc-pages-val');
  const addonInputs = Array.from(root.querySelectorAll('[data-calc-addon]'));
  const expressInput = document.getElementById('calc-express');
  const totalEl = document.getElementById('calc-total');
  const timelineEl = document.getElementById('calc-timeline');
  const breakdownEl = document.getElementById('calc-breakdown');
  const waBtn = document.getElementById('calc-send-whatsapp');

  const TYPES = {
    landing: { name: 'Campaign Landing Page', base: 9999, includedPages: 1, days: 7 },
    starter: { name: 'Business Website', base: 14999, includedPages: 5, days: 12 },
    growth: { name: 'Growth Website + Blog', base: 29999, includedPages: 10, days: 16 },
    ecommerce: { name: 'E-commerce Store', base: 49999, includedPages: 12, days: 24 }
  };

  let activeType = 'starter';

  function update() {
    const cfg = TYPES[activeType] || TYPES.starter;
    const pages = Math.max(1, Number(pagesInput?.value) || 5);
    if (pagesVal) pagesVal.textContent = `${pages} ${pages === 1 ? 'page' : 'pages'}`;

    const extraPages = Math.max(0, pages - cfg.includedPages);
    const extraPageCost = extraPages * 1500;
    const items = [[cfg.name, cfg.base]];
    let subtotal = cfg.base;

    if (extraPages > 0) {
      items.push([`${extraPages} extra page(s) @ ₹1,500`, extraPageCost]);
      subtotal += extraPageCost;
    }

    const selectedAddons = [];
    addonInputs.forEach((input) => {
      if (!input.checked) return;
      const label = input.getAttribute('data-label') || 'Add-on';
      const price = Number(input.getAttribute('data-price')) || 0;
      items.push([label, price]);
      selectedAddons.push(label);
      subtotal += price;
    });

    let days = cfg.days + Math.ceil(extraPages / 2);
    if (expressInput?.checked) {
      const rushFee = Math.round(subtotal * 0.2);
      items.push(['Priority express delivery (+20%)', rushFee]);
      subtotal += rushFee;
      days = Math.max(4, Math.ceil(days * 0.6));
    }

    if (totalEl) totalEl.textContent = formatINR(subtotal);
    if (timelineEl) timelineEl.textContent = `Estimated timeline: ~${days} working days`;
    if (breakdownEl) {
      breakdownEl.innerHTML = items
        .map(([label, val]) => `<li><span>${escapeHtml(label)}</span><span>${formatINR(val)}</span></li>`)
        .join('');
    }

    if (waBtn) {
      const msg = [
        `Hello ${WEBORA_CONFIG.brandName},`,
        `I used the Website Cost Estimator:`,
        `Type: ${cfg.name}`,
        `Pages: ${pages}`,
        selectedAddons.length ? `Add-ons: ${selectedAddons.join(', ')}` : 'Add-ons: None',
        expressInput?.checked ? 'Timeline: Priority Express' : 'Timeline: Standard',
        `Estimated Budget: ${formatINR(subtotal)}`,
        `Please share a final quote.`
      ].join('\n');
      waBtn.href = buildWhatsAppUrl(msg);
    }
  }

  typeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeType = btn.getAttribute('data-calc-type') || 'starter';
      typeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (pagesInput && TYPES[activeType]) {
        pagesInput.value = String(TYPES[activeType].includedPages);
      }
      update();
    });
  });

  pagesInput?.addEventListener('input', update);
  addonInputs.forEach((input) => input.addEventListener('change', update));
  expressInput?.addEventListener('change', update);
  waBtn?.addEventListener('click', () => {
    trackEvent('calculator_whatsapp_send', { type: activeType });
  });

  update();
}

/* ---------- Before / After Redesign Slider ---------- */
function initBeforeAfterSlider() {
  document.querySelectorAll('[data-ba-slider]').forEach((stage) => {
    const range = stage.querySelector('.ba-range');
    const beforeLayer = stage.querySelector('.ba-before');
    const divider = stage.querySelector('.ba-divider');
    const handle = stage.querySelector('.ba-handle');
    if (!range || !beforeLayer || !divider || !handle) return;

    function sync(value) {
      const pct = Math.max(0, Math.min(100, Number(value)));
      beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
    }

    range.addEventListener('input', () => sync(range.value));
    sync(range.value || 50);
  });
}

/* ---------- Real Minimal PDF Generator (Free Audit Checklist) ---------- */
function buildAuditChecklistPDF(recipientName) {
  const safePdfText = (str) =>
    String(str)
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const lines = [
    'WEBORA — 15-Point Website Audit Checklist',
    `Prepared for: ${recipientName || 'Business Owner'}`,
    `Contact: ${WEBORA_CONFIG.phone} | WhatsApp: +${WEBORA_CONFIG.whatsapp}`,
    `Email: ${WEBORA_CONFIG.email}`,
    '----------------------------------------------------------------',
    '1. Clear above-the-fold headline explaining what you offer & city.',
    '2. One strong primary CTA button (Consult / Book / Call).',
    '3. Tested cleanly at 360px, 768px, 1024px & 1440px widths.',
    '4. All buttons & tap targets are at least 44px tall on mobile.',
    '5. Prefilled WhatsApp button & click-to-call phone link work.',
    '6. Contact form validates fields inline and blocks spam.',
    '7. Compressed WebP/JPEG images with explicit width & height.',
    '8. Below-the-fold images lazy-loaded; hero image loaded eagerly.',
    '9. Unique SEO <title> and meta description on every page.',
    '10. Single H1 per page with clean H2/H3 section hierarchy.',
    '11. JSON-LD schema (Organization, LocalBusiness, FAQ, Blog).',
    '12. XML sitemap.xml, robots.txt, and branded 404.html are live.',
    '13. Google Business Profile NAP matches website footer exactly.',
    '14. Real photos, starting pricing cues & genuine client reviews.',
    '15. Privacy Policy, Terms of Service & HTTPS SSL active.',
    '----------------------------------------------------------------',
    'Need a free personal audit? Message WEBORA on WhatsApp:',
    `https://wa.me/${WEBORA_CONFIG.whatsapp}`
  ];

  const ops = ['BT', '/F1 15 Tf', '50 780 Td', `(${safePdfText(lines[0])}) Tj`, '/F1 10 Tf', '0 -24 Td'];
  for (let i = 1; i < lines.length; i++) {
    ops.push(`(${safePdfText(lines[i])}) Tj`);
    ops.push(i === 4 || i === 20 ? '0 -20 Td' : '0 -22 Td');
  }
  ops.push('ET');
  const stream = ops.join('\n');

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
    `4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}

function initLeadMagnetPDF() {
  document.querySelectorAll('[data-audit-pdf-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = form.querySelector('[name="lm_name"]');
      const contactInput = form.querySelector('[name="lm_contact"]');
      const statusEl = form.querySelector('[data-form-status]');

      const name = nameInput?.value.trim() || '';
      const contact = contactInput?.value.trim() || '';
      if (name.length < 2 || contact.length < 6) {
        if (statusEl) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Please enter your name and valid email or WhatsApp number.';
        }
        return;
      }

      const blob = buildAuditChecklistPDF(name);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'WEBORA-15-Point-Website-Audit-Checklist.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);

      trackEvent('checklist_download', { page_path: window.location.pathname });
      if (statusEl) {
        const waUrl = buildWhatsAppUrl(
          `Hello ${WEBORA_CONFIG.brandName}, I downloaded the Website Audit Checklist. Name: ${name}, Contact: ${contact}. Please review my website!`
        );
        statusEl.className = 'form-status is-success';
        statusEl.innerHTML = `Your PDF checklist is downloading! Want us to audit your website personally? <a href="${escapeHtml(
          waUrl
        )}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Message us on WhatsApp</a>.`;
      }
      form.reset();
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initAnalytics();
  renderHeader();
  renderFooter();
  renderEnquiryModal();
  initLeadForms();
  initStatsCounter();
  initAccordions();
  initPortfolioFilters();
  initHomepageLatestPosts();
  initBlogListingPage();
  initArticleTOC();
  initSocialSharing();
  initCostCalculator();
  initBeforeAfterSlider();
  initLeadMagnetPDF();
  initConversionTracking();

  // Wire Google Reviews link from config if element exists
  document.querySelectorAll('[data-google-reviews-link]').forEach((el) => {
    if (WEBORA_CONFIG.googleReviewsUrl) {
      el.href = WEBORA_CONFIG.googleReviewsUrl;
    }
  });
  document.querySelectorAll('iframe.map-frame').forEach((iframe) => {
    if (WEBORA_CONFIG.mapsEmbedUrl) {
      iframe.src = WEBORA_CONFIG.mapsEmbedUrl;
    }
  });
});
