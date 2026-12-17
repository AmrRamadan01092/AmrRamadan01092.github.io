'use strict';

/* ==========================================================================
   1. Project Data (Exact Paths, Metrics, Summaries, Descriptions & Architectures)
   ========================================================================== */
const PROJECTS = [
  {
    id: 'medcore',
    featured: true,
    badge: 'DEPI Graduation Project',
    title: 'MedCore Hospital Intelligence System',
    category: 'Power BI',
    tags: ['Power BI', 'Fact Constellation', '27+ DAX Measures', 'Power Query'],
    kpis: ['45K Admissions', '1.68B Revenue', '63K Lab Tests', '49.5% Collection Rate'],
    summary:
      'Enterprise 6-page hospital BI suite integrating 19 operational tables into a 13-table Fact Constellation Schema with 27+ DAX measures across clinical, financial, pharmacy, and bed operations.',
    description:
      'Cleaned and integrated 19 raw hospital tables into a 13-table Fact Constellation Schema (5 fact & 8 dimension tables) using Power Query, engineering 27+ DAX measures across a 6-page interactive Power BI report covering Executive Operations, Finance, Diagnostics, Pharmacy, and Bed Management.',
    impact:
      'Uncovered 851M in pending receivables (49.5% collection gap) and flagged 44 low-stock medications across 415 hospital beds to optimize revenue recovery and clinical inventory.',
    github: 'https://github.com/AmrRamadan01092/MedCore-Hospital-Intelligence-PowerBI',
    images: [
      { src: './Assets/MedCore/Home Page.png', label: 'Home Page & Navigation Hub' },
      { src: './Assets/MedCore/Executive & Operations Overview.png', label: 'Executive & Operations Overview' },
      { src: './Assets/MedCore/Financial & Billing Analytics.png', label: 'Financial & Billing Analytics' },
      { src: './Assets/MedCore/Clinical, Diagnostics & Doctors.png', label: 'Clinical, Diagnostics & Doctors' },
      { src: './Assets/MedCore/Pharmacy & Drug Inventory.png', label: 'Pharmacy & Drug Inventory' },
      { src: './Assets/MedCore/Beds & Staff Schedule.png', label: 'Beds & Staff Schedule' }
    ]
  },
  {
    id: 'country-comparison',
    title: 'Global Socio-Economic & Country Comparison Dashboard',
    category: 'Power BI',
    tags: ['Power BI', 'DAX', 'Global Macro EDA'],
    kpis: ['211 Countries', '$56T Total GDP', '$8.82T Exports', '67.65 Yrs Avg Life Expectancy'],
    summary:
      '3-page macroeconomic & development Power BI dashboard comparing GDP, trade, debt, inflation, and health outcomes across 211 nations and 6B people.',
    description:
      'Built a 3-page Power BI analytical dashboard evaluating Executive Overview, Economic Performance (Imports, Exports, External Debt, Inflation), and Health & Education indicators across 211 countries and 6B population.',
    impact:
      'Highlights stark socio-economic disparities—such as a 23.5-year life expectancy gap between Developed (78.8 yrs) and Low-Income nations (55.3 yrs) and inflation trends across income tiers.',
    github: 'https://github.com/AmrRamadan01092/Global-Country-Comparison-PowerBI',
    images: [
      { src: './Assets/Country Comparison/executive_overview.png', label: 'Executive Overview' },
      { src: './Assets/Country Comparison/economic_performance.png', label: 'Economic Performance' },
      { src: './Assets/Country Comparison/health_education.png', label: 'Health & Education Indicators' }
    ]
  },
  {
    id: 'airline-satisfaction',
    title: 'Airline Passenger Satisfaction Dashboard',
    category: 'Power BI',
    tags: ['Power BI', 'Customer Experience', 'KPI Reporting'],
    kpis: ['129,880 Passengers', '43.45% Satisfaction Rate', '32,568h Arrival Delay', '3.64/4.00 Service Score'],
    summary:
      '2-page customer experience report benchmarking 14 inflight service touchpoints, flight delays, and travel classes against an 80% satisfaction target.',
    description:
      'Designed a 2-page Power BI report analyzing passenger demographics, travel classes, flight delays, and 14 inflight service touchpoints against an 80% satisfaction target.',
    impact:
      'Pinpointed Economy class and personal travelers as primary dissatisfaction drivers, demonstrating that improving Online Boarding (4.03 vs. 2.66 rating) and In-flight Wi-Fi directly boosts retention.',
    github: 'https://github.com/AmrRamadan01092/Airline-Passenger-Satisfaction-PowerBI-Dashboard',
    images: [
      { src: './Assets/Passenger Satisfaction/Screenshot 2026-09-25 053758.png', label: 'Passenger Satisfaction Overview' },
      { src: './Assets/Passenger Satisfaction/Screenshot 2026-09-25 053839.png', label: 'Inflight Touchpoints & Delay Analysis' }
    ]
  },
  {
    id: 'imdb-top-250',
    title: 'IMDb Top 250 Movies Analytics Dashboard',
    category: 'Power BI',
    tags: ['Power BI', 'Power Query ETL', 'Entertainment Analytics'],
    kpis: ['250 Movies', '129.13 Min Avg Duration', '$36M Avg Budget', '9.30 Max Rating'],
    summary:
      '2-page entertainment BI explorer powered by 20+ Power Query ETL steps to uncover genre, budget, rating, and decade trends across IMDb Top 250 titles.',
    description:
      'Executed 20+ Power Query ETL transformations (splitting multi-genre delimiters, fixing budget outliers, standardizing decades) to build a 2-page cinematic trends and detailed ranking explorer.',
    impact:
      'Revealed that PG-13 films command the highest average budget ($111M) while R-rated dramas dominate critical rankings (97 of 250 titles), peaking during the 1990s–2000s.',
    github: 'https://github.com/AmrRamadan01092/IMDB-Top-250-Movies-PowerBI-Dashboard',
    images: [
      { src: './Assets/IMDb/Overview.png', label: 'Cinematic Overview & Trends' },
      { src: './Assets/IMDb/Details.png', label: 'Detailed Ranking Explorer' },
      { src: './Assets/IMDb/Screenshot 2026-10-13 023134.png', label: 'Genre & Certificate Breakdown' },
      { src: './Assets/IMDb/Screenshot 2026-10-13 023215.png', label: 'Budget & Decade Comparison' }
    ]
  },
  {
    id: 'superstore-sql',
    title: 'Central Superstore SQL Data Warehouse & Profitability Diagnostics',
    category: 'SQL & Excel',
    tags: ['SQL Server (SSMS)', '3NF Star Schema', 'CTEs & Aggregations'],
    kpis: ['$501,239.89 Sales', '3NF Star Schema', '24.04% Avg Discount', '$38,337 Loss Diagnosed'],
    summary:
      'Normalized retail transactions into a 3NF Star Schema in SQL Server and used CTE diagnostics to pinpoint regional discount-driven margin erosion.',
    description:
      'Normalized raw retail transactions into a 3NF Star Schema (Fact_Superstore linked to Dim_Product, Dim_Customer, Dim_Region, and Dim_Date) in SQL Server and authored CTE-driven analytical queries.',
    impact:
      'Exposed the "Texas & Illinois Profitability Paradox" (top sales volume states generating -$25,729 and -$12,608 net losses due to 29.74% Furniture discounts); capping discounts at 15–20% recovers $38,337 annually.',
    github: 'https://github.com/AmrRamadan01092/Central-Superstore-SQL-Data-Warehouse',
    images: [
      { src: './Assets/Superstore SQL/Star Schema.png', label: '3NF Star Schema Entity Diagram (SSMS)' }
    ]
  },
  {
    id: 'excel-sales',
    title: 'Excel Sales & Profitability Interactive Dashboard',
    category: 'SQL & Excel',
    tags: ['Microsoft Excel', 'Power Pivot', 'Pivot Tables', 'Slicers'],
    kpis: ['$2,297,201 Gross Sales', '$286,397 Net Profit', '5,009 Orders', '793 Customers'],
    summary:
      'Multi-region Excel Power Pivot & Pivot Table dashboard tracking Gross/Net Sales, returns, COGS, and profit targets with dynamic segment slicers.',
    description:
      'Built an interactive multi-region sales dashboard using Excel Power Pivot, Pivot Tables, and dynamic slicers (Segment, Category, Region) tracking Gross/Net Sales, Returns ($180,504), COGS, and Profit Goals.',
    impact:
      'Exceeded the $100K profit target by 186%, showing Technology ($145,455 profit) and Office Supplies ($122,491) generate 93% of net profit while Furniture lags at $18,451.',
    github: 'https://github.com/AmrRamadan01092/Excel-Sales-Dashboard',
    images: [
      { src: './Assets/Excel Sales/Sales.png', label: 'Executive Sales & Profit Dashboard' },
      { src: './Assets/Excel Sales/Screenshot 2026-08-23 045552.png', label: 'Regional & Segment Slicer View' },
      { src: './Assets/Excel Sales/Screenshot 2026-08-23 045622.png', label: 'Category Margin & Returns Analysis' },
      { src: './Assets/Excel Sales/Screenshot 2026-10-13 015956.png', label: 'Power Pivot KPI Breakdown' }
    ]
  },
  {
    id: 'titanic-eda',
    title: 'Titanic Exploratory Data Analysis (Python EDA)',
    category: 'Python & AI',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    kpis: ['891 Records', '38.38% Survival Rate', '+0.543 Gender Correlation', '177 Missing Ages Imputed'],
    summary:
      'Statistical profiling, median imputation, Pearson correlation diagnostics, and feature engineering pipeline built with Pandas, NumPy, and Matplotlib.',
    description:
      'Conducted statistical profiling, missing-value imputation (median age 28.0, dropping 77.1% null Cabin column), Pearson correlation analysis, and Matplotlib visual diagnostics on the Titanic manifest.',
    impact:
      'Quantified survival drivers—female survival (74.20%) nearly quadrupled male survival (18.89%), and 1st Class passengers survived at 62.96% vs. 24.24% in 3rd Class—supporting more informative family-size and fare features.',
    github: 'https://github.com/AmrRamadan01092/Titanic-EDA-Python',
    architecture: {
      badge: 'PYTHON DATA SCIENCE PIPELINE'
    }
  },
  {
    id: 'asl-recognition',
    title: 'Real-Time American Sign Language (ASL) Recognition System',
    category: 'Python & AI',
    tags: ['TensorFlow / Keras', 'MediaPipe', 'OpenCV', 'TFLite', 'Gradio'],
    kpis: ['36 ASL Classes (0-9, a-z)', 'Two-Stage MobileNetV2', '21 Hand Landmarks', 'Real-Time TFLite FPS'],
    summary:
      'End-to-end computer vision & TFLite pipeline using two-stage MobileNetV2 transfer learning and MediaPipe hand landmarks for live webcam ASL translation.',
    description:
      'Engineered an end-to-end Deep Learning & Computer Vision system with stratified 80/10/10 splitting, ASL-safe augmentation (no horizontal flips), two-stage transfer learning, OpenCV live webcam inference, and a Gradio web UI.',
    impact:
      'Delivers low-latency, real-time sign-to-text translation with temporal probability smoothing on standard CPU webcams for accessibility applications.',
    github: 'https://github.com/AmrRamadan01092/Real-Time-ASL-Recognition',
    architecture: {
      badge: 'COMPUTER VISION & TFLITE ARCHITECTURE'
    }
  }
];

/* ==========================================================================
   2. Utility Helpers
   ========================================================================== */
function encodeAssetPath(path) {
  return encodeURI(path);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ==========================================================================
   3. Theme Toggle (Dark Default + localStorage Persistence)
   ========================================================================== */
(function initTheme() {
  const STORAGE_KEY = 'amr-portfolio-theme';
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const initialTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
  root.setAttribute('data-theme', initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  }
})();

/* ==========================================================================
   4. Mobile Menu & Active Nav Highlighting
   ========================================================================== */
(function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if (menuBtn && navLinksContainer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const matches = link.dataset.section === sectionId;
      link.classList.toggle('active', matches);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();

/* ==========================================================================
   5. Hero Dynamic Typing Role Subtitle
   ========================================================================== */
(function initTypingEffect() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  const titles = [
    'Data Analyst • Power BI Developer • SQL & Python Specialist',
    'Data Analyst',
    'Power BI Developer',
    'SQL & Python Specialist'
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = titles[0];
    return;
  }

  let titleIndex = 0;
  let charIndex = titles[0].length;
  let isDeleting = true;

  function tick() {
    const currentWord = titles[titleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentWord.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        setTimeout(tick, 340);
        return;
      }
      setTimeout(tick, 30);
    } else {
      charIndex += 1;
      target.textContent = currentWord.slice(0, charIndex);
      if (charIndex >= currentWord.length) {
        isDeleting = true;
        setTimeout(tick, titleIndex === 0 ? 2600 : 1600);
        return;
      }
      setTimeout(tick, 52);
    }
  }

  setTimeout(tick, 2400);
})();

/* ==========================================================================
   6. Scroll Reveal Observer
   ========================================================================== */
function observeReveals() {
  const reveals = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   7. Render Balanced 2-Column Projects Grid, Carousels & Lightbox Modal
   ========================================================================== */
(function initProjects() {
  const grid = document.getElementById('projects-grid');
  const projectsSection = document.getElementById('projects');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  if (!grid || !projectsSection) return;

  const carouselState = {};

  function buildSvgVisual(projectId) {
    if (projectId === 'titanic-eda') {
      return `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Titanic Survival Analysis Bar Chart: Female 74.2% vs Male 18.9%, 1st Class 63.0% vs 3rd Class 24.2%">
          <defs>
            <linearGradient id="bg-grad-eda" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b1220"/>
              <stop offset="100%" stop-color="#111c33"/>
            </linearGradient>
            <linearGradient id="bar-emerald" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#34d399"/>
              <stop offset="100%" stop-color="#059669"/>
            </linearGradient>
            <linearGradient id="bar-cyan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <rect width="640" height="360" rx="10" fill="url(#bg-grad-eda)"/>
          <!-- Header -->
          <text x="28" y="42" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" letter-spacing="1.2">SURVIVAL DRIVERS • PYTHON EDA (N = 891)</text>
          <rect x="448" y="24" width="164" height="24" rx="12" fill="rgba(16,185,129,0.14)" stroke="rgba(52,211,153,0.4)" stroke-width="1"/>
          <text x="530" y="40" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">r = +0.543 (Gender)</text>

          <!-- Left Panel: By Gender -->
          <rect x="28" y="64" width="280" height="240" rx="10" fill="rgba(15,23,42,0.72)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
          <text x="46" y="88" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="13" font-weight="700">Survival by Gender</text>
          <!-- Gridlines -->
          <line x1="46" y1="120" x2="290" y2="120" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
          <line x1="46" y1="168" x2="290" y2="168" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
          <line x1="46" y1="216" x2="290" y2="216" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
          <line x1="46" y1="264" x2="290" y2="264" stroke="rgba(148,163,184,0.28)" stroke-width="1.2"/>
          <!-- Female Bar (74.2%) -> height ~ 126 -->
          <rect x="82" y="138" width="68" height="126" rx="6" fill="url(#bar-emerald)"/>
          <text x="116" y="128" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">74.2%</text>
          <text x="116" y="286" text-anchor="middle" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="12" font-weight="600">Female</text>
          <!-- Male Bar (18.9%) -> height ~ 32 -->
          <rect x="186" y="232" width="68" height="32" rx="6" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="1"/>
          <text x="220" y="222" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">18.9%</text>
          <text x="220" y="286" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="12" font-weight="600">Male</text>

          <!-- Right Panel: By Ticket Class -->
          <rect x="332" y="64" width="280" height="240" rx="10" fill="rgba(15,23,42,0.72)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
          <text x="350" y="88" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="13" font-weight="700">Survival by Ticket Class</text>
          <!-- Gridlines -->
          <line x1="350" y1="120" x2="594" y2="120" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
          <line x1="350" y1="168" x2="594" y2="168" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
          <line x1="350" y1="216" x2="594" y2="216" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 4"/>
          <line x1="350" y1="264" x2="594" y2="264" stroke="rgba(148,163,184,0.28)" stroke-width="1.2"/>
          <!-- 1st Class Bar (63.0%) -> height ~ 107 -->
          <rect x="386" y="157" width="68" height="107" rx="6" fill="url(#bar-cyan)"/>
          <text x="420" y="147" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">63.0%</text>
          <text x="420" y="286" text-anchor="middle" fill="#e2e8f0" font-family="Inter, sans-serif" font-size="12" font-weight="600">1st Class</text>
          <!-- 3rd Class Bar (24.2%) -> height ~ 41 -->
          <rect x="490" y="223" width="68" height="41" rx="6" fill="rgba(148,163,184,0.28)" stroke="#64748b" stroke-width="1"/>
          <text x="524" y="213" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">24.2%</text>
          <text x="524" y="286" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="12" font-weight="600">3rd Class</text>

          <!-- Footer Pill Strip -->
          <text x="320" y="334" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11">Overall Survival: 38.38%  •  Median Age Imputed: 28.0 Yrs  •  Pandas &amp; Matplotlib</text>
        </svg>
      `;
    }

    // Real-Time ASL Recognition CV Viewport SVG (21 MediaPipe Hand Landmarks + Bounding Box + Live Inference Badge)
    return `
      <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Real-Time ASL Computer Vision Viewport showing 21 MediaPipe hand landmarks and Sign A detection at 98.4% confidence">
        <defs>
          <linearGradient id="bg-grad-asl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b1220"/>
            <stop offset="100%" stop-color="#0f1b2e"/>
          </linearGradient>
          <linearGradient id="conf-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#34d399"/>
          </linearGradient>
        </defs>
        <rect width="640" height="360" rx="10" fill="url(#bg-grad-asl)"/>

        <!-- Left: Camera Viewport & Bounding Box -->
        <rect x="26" y="28" width="286" height="304" rx="12" fill="rgba(15,23,42,0.8)" stroke="rgba(56,189,248,0.22)" stroke-width="1"/>
        <!-- Subtle Crosshair Grid -->
        <line x1="169" y1="28" x2="169" y2="332" stroke="rgba(148,163,184,0.08)" stroke-dasharray="4 4"/>
        <line x1="26" y1="180" x2="312" y2="180" stroke="rgba(148,163,184,0.08)" stroke-dasharray="4 4"/>

        <!-- Detection Bounding Box + Corner Brackets -->
        <rect x="74" y="64" width="190" height="232" rx="8" fill="rgba(56,189,248,0.04)" stroke="rgba(56,189,248,0.35)" stroke-width="1" stroke-dasharray="6 4"/>
        <path d="M74 86 V64 H96 M242 64 H264 V86 M74 274 V296 H96 M242 296 H264 V274" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Hand Silhouette Glow -->
        <!-- Skeletal Connections (21 MediaPipe Hand Landmarks: 0=Wrist, 1-4=Thumb, 5-8=Index, 9-12=Middle, 13-16=Ring, 17-20=Pinky) -->
        <g stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" opacity="0.88">
          <!-- Palm & Wrist -->
          <line x1="169" y1="272" x2="128" y2="246"/>
          <line x1="169" y1="272" x2="146" y2="190"/>
          <line x1="169" y1="272" x2="170" y2="184"/>
          <line x1="169" y1="272" x2="195" y2="192"/>
          <line x1="169" y1="272" x2="218" y2="206"/>
          <line x1="146" y1="190" x2="170" y2="184"/>
          <line x1="170" y1="184" x2="195" y2="192"/>
          <line x1="195" y1="192" x2="218" y2="206"/>
          <!-- Thumb (1-4) -->
          <line x1="128" y1="246" x2="108" y2="218"/>
          <line x1="108" y1="218" x2="100" y2="188"/>
          <line x1="100" y1="188" x2="104" y2="160"/>
          <!-- Index (5-8) -->
          <line x1="146" y1="190" x2="142" y2="152"/>
          <line x1="142" y1="152" x2="140" y2="122"/>
          <line x1="140" y1="122" x2="139" y2="96"/>
          <!-- Middle (9-12) -->
          <line x1="170" y1="184" x2="170" y2="144"/>
          <line x1="170" y1="144" x2="170" y2="112"/>
          <line x1="170" y1="112" x2="170" y2="86"/>
          <!-- Ring (13-16) -->
          <line x1="195" y1="192" x2="198" y2="154"/>
          <line x1="198" y1="154" x2="201" y2="124"/>
          <line x1="201" y1="124" x2="203" y2="98"/>
          <!-- Pinky (17-20) -->
          <line x1="218" y1="206" x2="225" y2="174"/>
          <line x1="225" y1="174" x2="231" y2="150"/>
          <line x1="231" y1="150" x2="236" y2="128"/>
        </g>

        <!-- 21 Landmark Nodes -->
        <g fill="#f8fafc" stroke="#38bdf8" stroke-width="2">
          <circle cx="169" cy="272" r="5" fill="#34d399" stroke="#059669"/>
          <!-- Thumb 1-3 -->
          <circle cx="128" cy="246" r="4"/><circle cx="108" cy="218" r="4"/><circle cx="100" cy="188" r="4"/>
          <!-- Index 5-7 -->
          <circle cx="146" cy="190" r="4"/><circle cx="142" cy="152" r="4"/><circle cx="140" cy="122" r="4"/>
          <!-- Middle 9-11 -->
          <circle cx="170" cy="184" r="4"/><circle cx="170" cy="144" r="4"/><circle cx="170" cy="112" r="4"/>
          <!-- Ring 13-15 -->
          <circle cx="195" cy="192" r="4"/><circle cx="198" cy="154" r="4"/><circle cx="201" cy="124" r="4"/>
          <!-- Pinky 17-19 -->
          <circle cx="218" cy="206" r="4"/><circle cx="225" cy="174" r="4"/><circle cx="231" cy="150" r="4"/>
        </g>
        <!-- Fingertip Landmarks (4, 8, 12, 16, 20) -->
        <g fill="#34d399" stroke="#0f172a" stroke-width="1.5">
          <circle cx="104" cy="160" r="5"/><circle cx="139" cy="96" r="5"/><circle cx="170" cy="86" r="5"/><circle cx="203" cy="98" r="5"/><circle cx="236" cy="128" r="5"/>
        </g>
        <text x="169" y="318" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">21 MediaPipe Hand Landmarks • OpenCV</text>

        <!-- Right: Live Inference Telemetry HUD -->
        <rect x="332" y="28" width="282" height="304" rx="12" fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.2)" stroke-width="1"/>
        <!-- Live Pill -->
        <rect x="352" y="48" width="166" height="26" rx="13" fill="rgba(16,185,129,0.15)" stroke="rgba(52,211,153,0.4)" stroke-width="1"/>
        <circle cx="368" cy="61" r="4.5" fill="#34d399"/>
        <text x="380" y="65" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">LIVE TFLITE STREAM</text>

        <!-- Detected Sign Display -->
        <text x="352" y="106" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">REAL-TIME PREDICTION</text>
        <text x="352" y="142" fill="#f8fafc" font-family="Inter, sans-serif" font-size="25" font-weight="800">Detected: Sign 'A'</text>

        <!-- Confidence Meter -->
        <text x="352" y="178" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">98.4% Confidence</text>
        <text x="594" y="178" text-anchor="end" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">36 Classes</text>
        <rect x="352" y="188" width="242" height="10" rx="5" fill="rgba(148,163,184,0.18)"/>
        <rect x="352" y="188" width="236" height="10" rx="5" fill="url(#conf-grad)"/>

        <!-- Architecture Tags -->
        <rect x="352" y="220" width="116" height="44" rx="8" fill="rgba(30,41,59,0.85)" stroke="rgba(56,189,248,0.28)" stroke-width="1"/>
        <text x="364" y="238" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">MobileNetV2</text>
        <text x="364" y="254" fill="#94a3b8" font-family="Inter, sans-serif" font-size="10">2-Stage Transfer</text>

        <rect x="478" y="220" width="116" height="44" rx="8" fill="rgba(30,41,59,0.85)" stroke="rgba(16,185,129,0.28)" stroke-width="1"/>
        <text x="490" y="238" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">deque(6)</text>
        <text x="490" y="254" fill="#94a3b8" font-family="Inter, sans-serif" font-size="10">Logit Smoothing</text>

        <!-- Summary Badge -->
        <rect x="352" y="278" width="242" height="34" rx="8" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.25)" stroke-width="1"/>
        <text x="473" y="299" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">Sign 'A' • 98.4% • 36 Classes (0-9, a-z)</text>
      </svg>
    `;
  }

  function buildCardMedia(project) {
    if (project.images && project.images.length > 0) {
      carouselState[project.id] = 0;
      const hasMultiple = project.images.length > 1;

      const slidesHtml = project.images
        .map(
          (img, idx) => `
          <div class="carousel-slide ${idx === 0 ? 'active' : ''}" data-slide-idx="${idx}">
            <img
              src="${encodeAssetPath(img.src)}"
              alt="${escapeHtml(project.title)} — ${escapeHtml(img.label)}"
              loading="${idx === 0 ? 'eager' : 'lazy'}"
              data-open-case="${project.id}"
            />
          </div>
        `
        )
        .join('');

      const badgeHtml = project.badge
        ? `<span class="project-featured-badge">${escapeHtml(project.badge)}</span>`
        : '';

      const navHtml = hasMultiple
        ? `
          <button type="button" class="carousel-btn carousel-prev" data-carousel-dir="-1" data-carousel-project="${project.id}" aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button type="button" class="carousel-btn carousel-next" data-carousel-dir="1" data-carousel-project="${project.id}" aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        `
        : '';

      return `
        <div class="project-card-media" data-project-media="${project.id}">
          <div class="media-overlay-top">
            <div class="media-overlay-badges">
              <span class="project-category-badge">${escapeHtml(project.category)}</span>
              ${badgeHtml}
            </div>
            <span class="slide-counter" data-counter="${project.id}">1 / ${project.images.length}</span>
          </div>
          <div class="carousel-track">${slidesHtml}</div>
          ${navHtml}
        </div>
      `;
    }

    return `
      <div class="project-card-media">
        <div class="media-overlay-top">
          <div class="media-overlay-badges">
            <span class="project-category-badge">${escapeHtml(project.category)}</span>
          </div>
        </div>
        <div class="svg-preview-wrapper" data-open-case="${project.id}" role="button" tabindex="0" aria-label="Open ${escapeHtml(project.title)} case study">
          ${buildSvgVisual(project.id)}
        </div>
      </div>
    `;
  }

  function renderProjects() {
    grid.innerHTML = PROJECTS.map((project) => {
      const kpisHtml = project.kpis
        .slice(0, 4)
        .map((k) => `<span class="kpi-pill">${escapeHtml(k)}</span>`)
        .join('');

      return `
        <article class="glass-card project-card reveal" data-category="${escapeHtml(project.category)}">
          ${buildCardMedia(project)}
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <div class="project-kpis">${kpisHtml}</div>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-actions">
              <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"></path>
                </svg>
                <span>GitHub Repo</span>
              </a>
              <button type="button" class="btn btn-sm btn-secondary" data-open-case="${project.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
                <span>Details &amp; Gallery</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function updateCardCarousel(projectId, nextIdx) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !project.images) return;

    const total = project.images.length;
    const normalized = ((nextIdx % total) + total) % total;
    carouselState[projectId] = normalized;

    const mediaEl = grid.querySelector(`[data-project-media="${projectId}"]`);
    if (!mediaEl) return;

    mediaEl.querySelectorAll('.carousel-slide').forEach((slide, idx) => {
      slide.classList.toggle('active', idx === normalized);
    });

    const counterEl = mediaEl.querySelector(`[data-counter="${projectId}"]`);
    if (counterEl) counterEl.textContent = `${normalized + 1} / ${total}`;
  }

  renderProjects();
  observeReveals();

  // Category Filtering across All 8 Projects
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const cards = grid.querySelectorAll('.project-card');
      cards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Modal Elements & State
  const modal = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCaption = document.getElementById('modal-caption');
  const modalGithub = document.getElementById('modal-github-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  let activeModalProject = null;
  let activeModalSlide = 0;

  function buildCaseStudyDetailsHtml(project) {
    const tagsHtml = project.tags.map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`).join('');
    const kpisHtml = project.kpis.map((k) => `<span class="kpi-pill">${escapeHtml(k)}</span>`).join('');

    return `
      <div class="modal-case-study">
        <div class="modal-meta-pills">${kpisHtml}${tagsHtml}</div>
        <div class="modal-description-box">
          <span class="modal-section-label">Problem &amp; Analytical Solution</span>
          <p>${escapeHtml(project.description)}</p>
        </div>
        <div class="impact-box">
          <span class="impact-box-label">Business Impact</span>
          ${escapeHtml(project.impact)}
        </div>
      </div>
    `;
  }

  function renderModalContent() {
    if (!activeModalProject) return;
    const project = activeModalProject;
    const caseStudyHtml = buildCaseStudyDetailsHtml(project);

    if (project.images && project.images.length > 0) {
      const images = project.images;
      const total = images.length;
      activeModalSlide = ((activeModalSlide % total) + total) % total;
      const current = images[activeModalSlide];

      const navHtml =
        total > 1
          ? `
          <button type="button" class="carousel-btn carousel-prev" id="modal-prev-btn" aria-label="Previous image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button type="button" class="carousel-btn carousel-next" id="modal-next-btn" aria-label="Next image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        `
          : '';

      const thumbsHtml =
        total > 1
          ? `<div class="modal-thumbnails">
              ${images
                .map(
                  (img, idx) => `
                <button type="button" class="modal-thumb ${idx === activeModalSlide ? 'active' : ''}" data-modal-thumb="${idx}" aria-label="View ${escapeHtml(img.label)}">
                  <img src="${encodeAssetPath(img.src)}" alt="${escapeHtml(img.label)}" />
                </button>
              `
                )
                .join('')}
            </div>`
          : '';

      modalBody.innerHTML = `
        <div class="modal-gallery-stage">
          <img src="${encodeAssetPath(current.src)}" alt="${escapeHtml(project.title)} — ${escapeHtml(current.label)}" />
          ${navHtml}
        </div>
        ${thumbsHtml}
        ${caseStudyHtml}
      `;

      modalCaption.textContent = `${current.label} (${activeModalSlide + 1} of ${total})`;
      return;
    }

    if (project.architecture) {
      const arch = project.architecture;
      modalBody.innerHTML = `
        <div class="modal-gallery-stage">
          <div class="svg-preview-wrapper">${buildSvgVisual(project.id)}</div>
        </div>
        ${caseStudyHtml}
      `;

      modalCaption.textContent = arch.badge;
    }
  }

  function openCaseStudyModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    activeModalProject = project;
    activeModalSlide = carouselState[projectId] || 0;

    modalCategory.textContent = project.architecture ? `${project.category} • Technical Case Study` : `${project.category} • Case Study`;
    if (project.badge && modalBadge) {
      modalBadge.textContent = project.badge;
      modalBadge.hidden = false;
    } else if (modalBadge) {
      modalBadge.hidden = true;
    }
    modalTitle.textContent = project.title;
    modalGithub.href = project.github;

    renderModalContent();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    activeModalProject = null;
  }

  // Event Delegation across Project Grid Carousels & Case Study Modals
  projectsSection.addEventListener('click', (e) => {
    const dirBtn = e.target.closest('[data-carousel-dir]');
    if (dirBtn) {
      const pid = dirBtn.dataset.carouselProject;
      const delta = Number(dirBtn.dataset.carouselDir);
      updateCardCarousel(pid, (carouselState[pid] || 0) + delta);
      return;
    }

    const caseTrigger = e.target.closest('[data-open-case]');
    if (caseTrigger) {
      openCaseStudyModal(caseTrigger.dataset.openCase);
    }
  });

  projectsSection.addEventListener('keydown', (e) => {
    const trigger = e.target.closest('[data-open-case]');
    if (trigger && trigger.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openCaseStudyModal(trigger.dataset.openCase);
    }
  });

  modal.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-modal') || e.target.closest('#modal-close-btn')) {
      closeModal();
      return;
    }
    if (e.target.closest('#modal-prev-btn')) {
      activeModalSlide -= 1;
      renderModalContent();
      return;
    }
    if (e.target.closest('#modal-next-btn')) {
      activeModalSlide += 1;
      renderModalContent();
      return;
    }
    const thumb = e.target.closest('[data-modal-thumb]');
    if (thumb) {
      activeModalSlide = Number(thumb.dataset.modalThumb);
      renderModalContent();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft' && activeModalProject && activeModalProject.images) {
      activeModalSlide -= 1;
      renderModalContent();
    } else if (e.key === 'ArrowRight' && activeModalProject && activeModalProject.images) {
      activeModalSlide += 1;
      renderModalContent();
    }
  });
})();

/* ========================================================================
   CV Preview Modal
   ======================================================================== */
(function initCvModal() {
  const modal = document.getElementById('cv-modal');
  const closeBtn = document.getElementById('cv-modal-close-btn');
  const openTriggers = document.querySelectorAll('[data-open-cv]');
  if (!modal || !closeBtn || openTriggers.length === 0) return;

  let returnFocusTo = null;

  function openModal(trigger) {
    returnFocusTo = trigger;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (returnFocusTo) returnFocusTo.focus();
    returnFocusTo = null;
  }

  openTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger);
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-cv') || e.target.closest('#cv-modal-close-btn')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.hidden && e.key === 'Escape') closeModal();
  });
})();

/* ==========================================================================
   8. 2-Column Contact Form, One-Click Copy Email & Toast Notification
   ========================================================================== */
(function initContactAndToast() {
  const form = document.getElementById('contact-form');
  const copyBtn = document.getElementById('copy-email-btn');
  const submitBtn = document.getElementById('contact-submit-btn');
  const fallbackEl = document.getElementById('contact-fallback');
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const submitLabel = submitBtn ? submitBtn.querySelector('span') : null;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (submitLabel) submitLabel.textContent = 'Sending...';
      if (fallbackEl) fallbackEl.hidden = true;

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Unable to send message.');
        }

        form.reset();
        showToast("Message sent successfully! I'll get back to you soon.");
      } catch (error) {
        if (fallbackEl) fallbackEl.hidden = false;
        showToast('Unable to send your message. Please use the email link below.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
        }
        if (submitLabel) submitLabel.textContent = 'Send Message';
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const targetEmail = 'amrramadan01092@gmail.com';
      try {
        await copyToClipboard(targetEmail);
        showToast('Email Copied!');
      } catch {
        showToast(targetEmail);
      }
    });
  }
})();

/* ========================================================================
   Scroll Progress Bar
   ======================================================================== */
(function initScrollProgress() {
  const progressFill = document.getElementById('scroll-progress-fill');
  if (!progressFill) return;

  let framePending = false;
  function updateProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    framePending = false;
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateProgress();
})();

/* ==========================================================================
   9. Floating Back to Top Button
   ========================================================================== */
(function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  function toggleVisibility() {
    backToTopBtn.classList.toggle('visible', window.scrollY > 400);
  }

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  backToTopBtn.addEventListener('click', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  });
})();

/* ========================================================================
   First-Visit Portfolio Preloader
   ======================================================================== */
(function initPortfolioPreloader() {
  const preloader = document.getElementById('portfolio-preloader');
  const progressRing = document.getElementById('preloader-progress-ring');
  const progressOrbit = document.querySelector('.preloader-orbit');
  const percentLabel = document.getElementById('preloader-percent');
  const statusLabel = document.getElementById('preloader-status');
  if (!preloader || !progressRing || !progressOrbit || !percentLabel || !statusLabel) return;

  let alreadyLoaded = false;
  try {
    alreadyLoaded = sessionStorage.getItem('amr_portfolio_loaded') === 'true';
    if (!alreadyLoaded) sessionStorage.setItem('amr_portfolio_loaded', 'true');
  } catch {
    // Continue with the splash if session storage is unavailable.
  }

  if (alreadyLoaded) {
    preloader.hidden = true;
    preloader.setAttribute('aria-hidden', 'true');
    return;
  }

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  const duration = 2800;
  const circumference = 2 * Math.PI * 90;
  const startTime = performance.now();

  function updateProgress(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const percent = Math.round(progress * 100);
    progressRing.style.strokeDashoffset = String(circumference * (1 - progress));
    progressOrbit.setAttribute('aria-valuenow', String(percent));
    percentLabel.textContent = `${percent}%`;

    if (percent <= 35) {
      statusLabel.textContent = 'Querying Data Models...';
    } else if (percent <= 75) {
      statusLabel.textContent = 'Compiling DAX & BI Visuals...';
    } else {
      statusLabel.textContent = 'Launching Portfolio...';
    }

    if (progress < 1) {
      requestAnimationFrame(updateProgress);
      return;
    }

    preloader.classList.add('is-fading');
    window.setTimeout(() => {
      preloader.hidden = true;
      preloader.style.visibility = 'hidden';
      preloader.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = previousOverflow;
    }, 550);
  }

  requestAnimationFrame(updateProgress);
})();
