// =============================================
// DATA LAYER (Database simulation)
// =============================================
const DATA = {
  site_settings: {
    site_status: "online",
    default_theme: "dark",
    allow_theme_toggle: true,
    default_language: "en",
    allow_language_toggle: true
  },

  profile: {
    en: {
      full_name: "Mohamed Hamdy",
      job_title: "Accountant with Data Analysis Skills",
      short_title: "Junior Accountant | Data Analyst",
      hero_description: "I help businesses understand their financial data and make better decisions through accounting analysis, structured reporting, and data-driven insights.",
      location: "Egypt – Open to Remote Opportunities",
      open_to_work: true
    },
    ar: {
      full_name: "محمد حمدي",
      job_title: "محاسب مع مهارات تحليل البيانات",
      short_title: "محاسب مبتدئ | محلل بيانات",
      hero_description: "أساعد الشركات على فهم بياناتها المالية واتخاذ قرارات أفضل من خلال التحليل المحاسبي وإعداد التقارير المنظمة.",
      location: "مصر - منفتح على الفرص عن بُعد",
      open_to_work: true
    }
  },

  about: {
    en: {
      short: "I am a final-year accounting student with a strong interest in financial analysis and data-driven decision making. I focus on analyzing financial data and presenting it in a clear and structured way to help support business decisions.",
      full: "I am an accounting graduate with a strong interest in financial reporting and data analysis. I enjoy working with numbers, analyzing financial data, and transforming complex information into clear insights that support business decisions. I am continuously improving my skills in accounting, SQL, and business intelligence tools to become a well-rounded professional.",
      highlights: [
        { icon: "📊", title: "Financial Reporting", desc: "IFRS-aligned financial statements and analysis" },
        { icon: "🔍", title: "Data Analysis", desc: "SQL queries, Excel modeling, and Power BI dashboards" },
        { icon: "📈", title: "Business Insights", desc: "Turning raw data into clear, actionable insights" },
        { icon: "🎓", title: "Continuous Learning", desc: "Advanced SQL, Financial Analysis, IFRS applications" }
      ]
    },
    ar: {
      short: "طالب محاسبة في السنة الأخيرة مع اهتمام قوي بالتحليل المالي واتخاذ القرارات القائمة على البيانات.",
      full: "خريج محاسبة مع اهتمام قوي بإعداد التقارير المالية وتحليل البيانات. أستمتع بالعمل مع الأرقام وتحليل البيانات المالية وتحويل المعلومات المعقدة إلى رؤى واضحة.",
      highlights: [
        { icon: "📊", title: "التقارير المالية", desc: "قوائم مالية وفق معايير IFRS" },
        { icon: "🔍", title: "تحليل البيانات", desc: "SQL وExcel وPower BI" },
        { icon: "📈", title: "الرؤى التجارية", desc: "تحويل البيانات إلى رؤى قابلة للتنفيذ" },
        { icon: "🎓", title: "التعلم المستمر", desc: "SQL متقدم، تحليل مالي، تطبيقات IFRS" }
      ]
    }
  },

  skills: {
    accounting: [
      { name: "Financial Statements", level: "intermediate", pct: 65 },
      { name: "Journal Entries", level: "intermediate", pct: 70 },
      { name: "IFRS Basics", level: "beginner", pct: 45 },
      { name: "Financial Ratios", level: "intermediate", pct: 60 }
    ],
    data_analysis: [
      { name: "Excel (Advanced)", level: "advanced", pct: 85 },
      { name: "SQL", level: "intermediate", pct: 65 },
      { name: "Power BI", level: "intermediate", pct: 60 },
      { name: "Data Cleaning", level: "intermediate", pct: 68 }
    ],
    tools: [
      { name: "Google Sheets", level: "intermediate", pct: 72 },
      { name: "Git (Basics)", level: "beginner", pct: 35 },
      { name: "Power Query", level: "beginner", pct: 45 },
      { name: "MS Office", level: "advanced", pct: 88 }
    ]
  },

  projects: [
    {
      id: 1,
      slug: "financial-performance-dashboard",
      category: "dashboard",
      title_en: "Financial Performance Analysis Dashboard",
      title_ar: "لوحة تحليل الأداء المالي",
      short_desc_en: "Analyzed company financial data and built an interactive dashboard to track performance and key financial indicators.",
      short_desc_ar: "تحليل البيانات المالية للشركة وبناء لوحة تفاعلية لتتبع الأداء والمؤشرات المالية الرئيسية.",
      tools: ["Excel", "SQL", "Power BI"],
      featured: true,
      status: "published",
      icon: "📊",
      details: {
        en: {
          problem: "The company had raw financial data but lacked a clear system to monitor financial performance and trends.",
          data_used: ["Income Statement data", "Balance Sheet data", "Monthly transaction records"],
          process: ["Cleaned and structured the raw financial data", "Calculated key financial ratios", "Analyzed revenue and expense trends", "Identified performance gaps and opportunities", "Designed interactive Power BI dashboard"],
          insights: "Operating expenses were increasing faster than revenue, affecting profitability. The dashboard revealed cost optimization opportunities that were previously hidden.",
          outcome: "Management now has a clear dashboard to monitor performance and support better financial decisions, resulting in more informed monthly reviews."
        },
        ar: {
          problem: "كانت الشركة تمتلك بيانات مالية خام لكنها تفتقر إلى نظام واضح لمراقبة الأداء المالي.",
          data_used: ["بيانات قائمة الدخل", "بيانات الميزانية العمومية", "سجلات المعاملات الشهرية"],
          process: ["تنظيف وهيكلة البيانات المالية", "حساب النسب المالية الرئيسية", "تحليل اتجاهات الإيرادات والمصروفات"],
          insights: "المصروفات التشغيلية تزداد أسرع من الإيرادات، مما يؤثر على الربحية.",
          outcome: "الإدارة تمتلك الآن لوحة واضحة لمراقبة الأداء ودعم القرارات المالية."
        }
      }
    },
    {
      id: 2,
      slug: "monthly-budget-analysis",
      category: "accounting",
      title_en: "Monthly Budget vs Actual Analysis",
      title_ar: "تحليل الميزانية الشهرية مقابل الفعلي",
      short_desc_en: "Comprehensive budget variance analysis comparing planned versus actual financial performance across departments.",
      short_desc_ar: "تحليل شامل للانحرافات بين الميزانية المخططة والأداء الفعلي.",
      tools: ["Excel", "Power Query"],
      featured: true,
      status: "published",
      icon: "💰",
      details: {
        en: {
          problem: "The finance team struggled to identify which departments were overspending and why variances occurred.",
          data_used: ["Departmental budget plans", "Actual expense records", "Historical cost data"],
          process: ["Collected budget data from all departments", "Imported and cleaned actual expense records", "Built dynamic variance calculations in Excel", "Created visual summaries for management reporting"],
          insights: "Marketing and operations consistently exceeded budget by 12-18%. Identified seasonal patterns affecting cost spikes.",
          outcome: "Finance team reduced month-end closing time by 30% and improved budget accuracy in the next cycle."
        },
        ar: {
          problem: "كان فريق المالية يعاني من تحديد الأقسام التي تتجاوز ميزانيتها والأسباب.",
          data_used: ["خطط ميزانية الأقسام", "سجلات المصروفات الفعلية"],
          process: ["جمع بيانات الميزانية", "تنظيف سجلات المصروفات", "بناء حسابات الانحرافات"],
          insights: "التسويق والعمليات تتجاوز الميزانية باستمرار بنسبة 12-18%.",
          outcome: "تقليل وقت إغلاق الشهر بنسبة 30%."
        }
      }
    },
    {
      id: 3,
      slug: "sales-kpi-tracker",
      category: "dashboard",
      title_en: "Sales KPI Tracker Dashboard",
      title_ar: "لوحة متتبع مؤشرات المبيعات",
      short_desc_en: "Interactive Power BI dashboard tracking key sales metrics including revenue, growth rate, and regional performance.",
      short_desc_ar: "لوحة Power BI تفاعلية لتتبع مؤشرات المبيعات الرئيسية.",
      tools: ["Power BI", "Excel"],
      featured: false,
      status: "published",
      icon: "📈",
      details: {
        en: {
          problem: "Sales management had no real-time visibility into team performance across different regions.",
          data_used: ["Sales transaction data", "Regional target data", "Customer records"],
          process: ["Aggregated sales data from multiple sources", "Built region and product hierarchies", "Created interactive slicers and filters", "Designed KPI cards for quick performance review"],
          insights: "North region consistently outperformed targets while East region showed declining trend needing intervention.",
          outcome: "Sales managers can now identify underperforming areas in minutes rather than waiting for weekly reports."
        },
        ar: {
          problem: "لم تكن إدارة المبيعات تمتلك رؤية فورية لأداء الفريق.",
          data_used: ["بيانات معاملات المبيعات", "بيانات الأهداف الإقليمية"],
          process: ["تجميع بيانات المبيعات", "إنشاء تسلسل هرمي للمناطق", "تصميم بطاقات KPI"],
          insights: "المنطقة الشمالية تتفوق باستمرار بينما المنطقة الشرقية تتراجع.",
          outcome: "يمكن لمديري المبيعات تحديد المناطق الضعيفة في دقائق."
        }
      }
    },
    {
      id: 4,
      slug: "ifrs-financial-statements",
      category: "accounting",
      title_en: "IFRS-Compliant Financial Statements Preparation",
      title_ar: "إعداد القوائم المالية وفق معايير IFRS",
      short_desc_en: "Prepared full set of financial statements including Balance Sheet, Income Statement, and Cash Flow following IFRS standards.",
      short_desc_ar: "إعداد مجموعة كاملة من القوائم المالية وفق معايير IFRS.",
      tools: ["Excel", "Google Sheets"],
      featured: false,
      status: "published",
      icon: "📋",
      details: {
        en: {
          problem: "A small business needed properly structured financial statements for investor presentations but had only raw transaction data.",
          data_used: ["Trial balance", "Transaction journal", "Prior year comparatives"],
          process: ["Classified all transactions to appropriate accounts", "Prepared income statement with proper line items", "Constructed balance sheet with correct classifications", "Created cash flow statement using indirect method"],
          insights: "Business was profitable but had serious cash flow issues due to high receivables. Working capital management was identified as critical.",
          outcome: "Client received professional financial statements ready for bank loan application and investor review."
        },
        ar: {
          problem: "احتاجت شركة صغيرة إلى قوائم مالية منظمة لعرضها على المستثمرين.",
          data_used: ["ميزان المراجعة", "دفتر اليومية"],
          process: ["تصنيف جميع المعاملات", "إعداد قائمة الدخل", "بناء الميزانية العمومية"],
          insights: "الشركة مربحة لكن لديها مشاكل في التدفق النقدي.",
          outcome: "حصل العميل على قوائم مالية احترافية جاهزة للبنوك."
        }
      }
    },
    {
      id: 5,
      slug: "inventory-data-analysis",
      category: "data-analysis",
      title_en: "Inventory Data Analysis & Optimization",
      title_ar: "تحليل بيانات المخزون وتحسينه",
      short_desc_en: "Analyzed inventory movement data to identify slow-moving items, reduce carrying costs, and improve stock management.",
      short_desc_ar: "تحليل بيانات حركة المخزون لتحديد العناصر بطيئة الحركة وخفض تكاليف التخزين.",
      tools: ["SQL", "Excel"],
      featured: false,
      status: "published",
      icon: "📦",
      details: {
        en: {
          problem: "Retail business was facing high inventory carrying costs with frequent stockouts on popular items simultaneously.",
          data_used: ["Inventory transaction logs", "Sales history", "Supplier lead times"],
          process: ["Queried inventory database using SQL", "Classified items using ABC analysis", "Calculated reorder points and safety stock levels", "Built Excel model for inventory projections"],
          insights: "20% of SKUs drove 78% of sales (Pareto principle confirmed). 35% of inventory had turnover below threshold.",
          outcome: "Recommendations to reduce slow-moving SKUs saved estimated 22% in carrying costs."
        },
        ar: {
          problem: "كانت شركة التجزئة تواجه تكاليف مخزون عالية مع نفاد مخزون العناصر الشعبية.",
          data_used: ["سجلات معاملات المخزون", "تاريخ المبيعات"],
          process: ["الاستعلام عن قاعدة بيانات المخزون بـSQL", "تصنيف العناصر بتحليل ABC"],
          insights: "20% من المنتجات تولد 78% من المبيعات.",
          outcome: "توفير تقديري 22% في تكاليف التخزين."
        }
      }
    }
  ],

  experience: {
    en: [
      {
        date: "2025 – Present",
        role: "Freelance Data Analyst",
        company: "Self-employed",
        points: [
          "Completed multiple data analysis projects for clients across Egypt",
          "Built interactive Power BI dashboards for sales and financial reporting",
          "Executed data cleaning and transformation pipelines for reliable insights",
          "Delivered accounting analysis and IFRS-compliant financial statements"
        ]
      },
      {
        date: "2025",
        role: "Data Analyst Trainee",
        company: "Analytics Training Program",
        points: [
          "Worked on practical analytical projects under expert mentorship",
          "Conducted comprehensive data cleaning and deep-dive analysis",
          "Created dynamic dashboards using Excel, Power BI, and SQL"
        ]
      }
    ],
    ar: [
      {
        date: "2025 – الآن",
        role: "محلل بيانات مستقل",
        company: "عمل حر",
        points: [
          "إنجاز مشاريع تحليل بيانات متعددة لعملاء في مصر",
          "بناء لوحات Power BI تفاعلية للمبيعات والتقارير المالية",
          "تنفيذ عمليات تنظيف وتحويل البيانات"
        ]
      },
      {
        date: "2025",
        role: "متدرب تحليل بيانات",
        company: "برنامج تدريب التحليلات",
        points: [
          "العمل على مشاريع تحليلية عملية",
          "إجراء تنظيف شامل للبيانات",
          "إنشاء لوحات تفاعلية باستخدام Excel وPower BI"
        ]
      }
    ]
  },

  contact: {
    en: {
      intro: "I am open to internship and junior-level opportunities in accounting and data analysis. Feel free to reach out.",
      items: [
        { icon: "✉️", label: "Email", value: "your_email@example.com", href: "mailto:your_email@example.com" },
        { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/your-profile", href: "https://linkedin.com/in/your-profile" },
        { icon: "📍", label: "Location", value: "Egypt – Open to Remote", href: null }
      ]
    },
    ar: {
      intro: "أنا منفتح على فرص التدريب والمناصب المبتدئة في المحاسبة وتحليل البيانات.",
      items: [
        { icon: "✉️", label: "البريد الإلكتروني", value: "your_email@example.com", href: "mailto:your_email@example.com" },
        { icon: "💼", label: "لينكدإن", value: "linkedin.com/in/your-profile", href: "https://linkedin.com/in/your-profile" },
        { icon: "📍", label: "الموقع", value: "مصر – منفتح على العمل عن بُعد", href: null }
      ]
    }
  }
};

// =============================================
// I18N / TRANSLATIONS
// =============================================
const LANG = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_contact: "Contact",
    view_projects: "View My Projects",
    download_cv: "Download CV",
    contact_me: "Contact Me",
    skills_title: "Technical <span>Skills</span>",
    skills_tag: "What I Know",
    accounting_label: "Accounting",
    data_analysis_label: "Data Analysis",
    tools_label: "Tools",
    projects_title: "My <span>Projects</span>",
    projects_tag: "Work",
    filter_all: "All Projects",
    filter_accounting: "Accounting",
    filter_data: "Data Analysis",
    filter_dashboard: "Dashboards",
    view_details: "View Details",
    experience_title: "My <span>Experience</span>",
    experience_tag: "Career",
    contact_title: "Let's <span>Connect</span>",
    contact_tag: "Get In Touch",
    send_message: "Send Message",
    your_name: "Your Name",
    your_email: "Email Address",
    your_message: "Your Message",
    about_tag: "About Me",
    about_title: "Who I <span>Am</span>",
    currently_improving: "Currently Improving:",
    looking_for: "Looking For:",
    target_roles: ["Junior Accountant", "Accounting Intern", "Entry-Level Data Analyst"],
    footer_tagline: "Accountant | Data Analysis | Financial Reporting",
    footer_copy: "© 2025 Mohamed Hamdy. All rights reserved.",
    open_to_work: "Open to Work",
    clients_title: "Tools I Work With",
    back: "← Back to Projects",
    problem_label: "The Problem",
    data_label: "Data Used",
    process_label: "Analysis Process",
    insights_label: "Business Insights",
    outcome_label: "Outcome",
    tools_used_label: "Tools Used",
    project_category_label: "Category"
  },
  ar: {
    nav_home: "الرئيسية",
    nav_about: "عني",
    nav_skills: "المهارات",
    nav_projects: "المشاريع",
    nav_experience: "الخبرة",
    nav_contact: "تواصل",
    view_projects: "عرض مشاريعي",
    download_cv: "تحميل السيرة الذاتية",
    contact_me: "تواصل معي",
    skills_title: "<span>مهاراتي</span> التقنية",
    skills_tag: "ما أعرفه",
    accounting_label: "المحاسبة",
    data_analysis_label: "تحليل البيانات",
    tools_label: "الأدوات",
    projects_title: "<span>مشاريعي</span>",
    projects_tag: "الأعمال",
    filter_all: "جميع المشاريع",
    filter_accounting: "محاسبة",
    filter_data: "تحليل بيانات",
    filter_dashboard: "لوحات بيانات",
    view_details: "عرض التفاصيل",
    experience_title: "<span>خبرتي</span>",
    experience_tag: "المسيرة",
    contact_title: "لنتواصل",
    contact_tag: "اتصل بي",
    send_message: "إرسال الرسالة",
    your_name: "اسمك",
    your_email: "البريد الإلكتروني",
    your_message: "رسالتك",
    about_tag: "عني",
    about_title: "<span>من أنا</span>",
    currently_improving: "أتحسن حاليًا في:",
    looking_for: "أبحث عن:",
    target_roles: ["محاسب مبتدئ", "متدرب محاسبة", "محلل بيانات مبتدئ"],
    footer_tagline: "محاسب | تحليل بيانات | تقارير مالية",
    footer_copy: "© 2025 محمد حمدي. جميع الحقوق محفوظة.",
    open_to_work: "متاح للعمل",
    clients_title: "الأدوات التي أستخدمها",
    back: "← العودة إلى المشاريع",
    problem_label: "المشكلة",
    data_label: "البيانات المستخدمة",
    process_label: "عملية التحليل",
    insights_label: "الرؤى التجارية",
    outcome_label: "النتيجة",
    tools_used_label: "الأدوات المستخدمة",
    project_category_label: "الفئة"
  }
};

// =============================================
// GLOBAL STATE
// =============================================
let currentLang = DATA.site_settings.default_language;
let currentTheme = DATA.site_settings.default_theme;
let currentFilter = "all";

// =============================================
// UTILITIES
// =============================================
function t(key) { return LANG[currentLang][key] || key; }
function pdata(key) { return DATA.profile[currentLang][key]; }
function sanitize(str) {
  return str ? str.replace(/</g, "&lt;").replace(/>/g, "&gt;") : "";
}

// =============================================
// THEME
// =============================================
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme === "light" ? "light" : "");
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("mh_theme", theme);
}

function toggleTheme() {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
}

// =============================================
// LANGUAGE
// =============================================
function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.querySelectorAll("[data-lang-en]").forEach(el => {
    el.textContent = lang === "ar" ? el.dataset.langAr : el.dataset.langEn;
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  if (typeof renderCurrentPage === "function") renderCurrentPage();
  localStorage.setItem("mh_lang", lang);
}

function toggleLang(lang) { applyLang(lang); }

// =============================================
// NAV
// =============================================
function initNav() {
  const currentPath = window.location.pathname.split('/').pop() || "index.html";
  document.querySelectorAll(".nav-links a, .nav-drawer-panel a").forEach(a => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("active", href.includes(currentPath) || (currentPath === "index.html" && href === "index.html"));
  });

  // Hamburger
  const ham = document.getElementById("hamburger");
  const drawer = document.getElementById("navDrawer");
  if (ham && drawer) {
    ham.addEventListener("click", () => drawer.classList.add("open"));
    drawer.querySelector(".nav-drawer-backdrop")?.addEventListener("click", () => drawer.classList.remove("open"));
  }

  // Scroll effect
  window.addEventListener("scroll", () => {
    document.querySelector("nav")?.classList.toggle("scrolled", window.scrollY > 40);
  });
}

// =============================================
// SCROLL ANIMATIONS
// =============================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = `${i * 0.08}s`;
        e.target.classList.add("visible");
        // Animate skill bars
        e.target.querySelectorAll(".skill-bar-fill").forEach(bar => {
          bar.style.width = bar.dataset.pct + "%";
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
}

// =============================================
// SKILLS RENDERER
// =============================================
function renderSkills() {
  const container = document.getElementById("skillsContainer");
  if (!container) return;
  const cats = [
    { key: "accounting", icon: "📒", labelKey: "accounting_label" },
    { key: "data_analysis", icon: "🔢", labelKey: "data_analysis_label" },
    { key: "tools", icon: "🔧", labelKey: "tools_label" }
  ];
  container.innerHTML = cats.map(cat => `
    <div class="skills-card fade-up">
      <div class="skills-card-icon">${cat.icon}</div>
      <h3>${t(cat.labelKey)}</h3>
      <div class="skill-items">
        ${DATA.skills[cat.key].map(s => `
          <div class="skill-item">
            <div class="skill-item-header">
              <span>${s.name}</span>
              <span class="skill-level">${s.level}</span>
            </div>
            <div class="skill-bar"><div class="skill-bar-fill" data-pct="${s.pct}" style="width:0"></div></div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

// =============================================
// PROJECTS RENDERER
// =============================================
function renderProjects(filter = "all") {
  const container = document.getElementById("projectsGrid");
  if (!container) return;
  const filtered = filter === "all" ? DATA.projects : DATA.projects.filter(p => p.category === filter);
  if (!filtered.length) {
    container.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:2rem;">No projects in this category yet.</p>`;
    return;
  }
  container.innerHTML = filtered.map(p => `
    <div class="project-card fade-up" onclick="location.href='project-detail.html?id=${p.id}'">
      <div class="project-card-img">
        <span class="img-icon">${p.icon}</span>
        <span class="project-category-badge">${p.category.replace("-"," ")}</span>
      </div>
      <div class="project-card-body">
        <h3>${currentLang === "ar" ? p.title_ar : p.title_en}</h3>
        <p>${currentLang === "ar" ? p.short_desc_ar : p.short_desc_en}</p>
        <div class="project-tools">
          ${p.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join("")}
        </div>
        <button class="btn btn-outline btn-sm" onclick="event.stopPropagation();location.href='project-detail.html?id=${p.id}'">${t("view_details")} →</button>
      </div>
    </div>
  `).join("");
}

function initProjectFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProjects(currentFilter);
      setTimeout(initScrollAnimations, 50);
    });
  });
}

// =============================================
// EXPERIENCE RENDERER
// =============================================
function renderExperience() {
  const container = document.getElementById("experienceTimeline");
  if (!container) return;
  const exps = DATA.experience[currentLang];
  container.innerHTML = exps.map(e => `
    <div class="timeline-item fade-up">
      <div class="timeline-dot"></div>
      <div class="timeline-date">${e.date}</div>
      <div class="timeline-card">
        <h3>${e.role}</h3>
        <div class="company">${e.company}</div>
        <ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>
    </div>
  `).join("");
}

// =============================================
// CONTACT RENDERER
// =============================================
function renderContact() {
  const container = document.getElementById("contactItems");
  if (!container) return;
  const items = DATA.contact[currentLang].items;
  container.innerHTML = items.map(item => `
    ${item.href
      ? `<a href="${item.href}" class="contact-item" target="_blank">`
      : `<div class="contact-item">`}
      <div class="contact-item-icon">${item.icon}</div>
      <div class="contact-item-text">
        <span>${item.label}</span>
        <p>${item.value}</p>
      </div>
    ${item.href ? `</a>` : `</div>`}
  `).join("");

  const introEl = document.getElementById("contactIntro");
  if (introEl) introEl.textContent = DATA.contact[currentLang].intro;
}

// =============================================
// HERO RENDERER
// =============================================
function renderHero() {
  const profile = DATA.profile[currentLang];
  const el = (id) => document.getElementById(id);
  if (el("heroName")) el("heroName").textContent = profile.full_name;
  if (el("heroRole")) el("heroRole").textContent = profile.job_title;
  if (el("heroDesc")) el("heroDesc").textContent = profile.hero_description;
  if (el("heroBadgeText")) el("heroBadgeText").textContent = t("open_to_work");
  if (el("ctaProjects")) el("ctaProjects").textContent = t("view_projects");
  if (el("ctaCV")) el("ctaCV").textContent = t("download_cv");
  if (el("heroLocation")) el("heroLocation").textContent = profile.location;
}

// =============================================
// ABOUT RENDERER
// =============================================
function renderAbout() {
  const ab = DATA.about[currentLang];
  const container = document.getElementById("aboutHighlights");
  if (container) {
    container.innerHTML = ab.highlights.map(h => `
      <div class="about-highlight-item fade-up">
        <div class="about-icon">${h.icon}</div>
        <div>
          <h4>${h.title}</h4>
          <p>${h.desc}</p>
        </div>
      </div>
    `).join("");
  }
  const shortEl = document.getElementById("aboutShort");
  if (shortEl) shortEl.textContent = ab.short;
}

// =============================================
// PROJECT DETAIL PAGE
// =============================================
function renderProjectDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const project = DATA.projects.find(p => p.id === id);

  if (!project) {
    document.body.innerHTML = `<div style="padding:120px 5%;text-align:center;font-family:var(--font-display)"><h1 style="color:var(--primary)">Project Not Found</h1><a href="projects.html" class="btn btn-primary" style="margin-top:2rem;display:inline-flex">← Back to Projects</a></div>`;
    return;
  }

  const d = project.details[currentLang];
  const title = currentLang === "ar" ? project.title_ar : project.title_en;

  document.title = `${title} – Mohamed Hamdy`;

  const titleEl = document.getElementById("detailTitle");
  if (titleEl) titleEl.textContent = title;

  const metaEl = document.getElementById("detailMeta");
  if (metaEl) {
    metaEl.innerHTML = `
      <span class="skill-pill">${project.category.replace("-", " ")}</span>
      ${project.tools.map(t => `<span class="skill-pill">${t}</span>`).join("")}
    `;
  }

  const bodyEl = document.getElementById("detailBody");
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="detail-section fade-up">
        <h2>${t("problem_label")}</h2>
        <p>${d.problem}</p>
      </div>
      <div class="detail-section fade-up">
        <h2>${t("data_label")}</h2>
        <ul class="detail-list">
          ${d.data_used.map(item => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-section fade-up">
        <h2>${t("process_label")}</h2>
        <ul class="detail-list">
          ${d.process.map(step => `<li>${step}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-section fade-up">
        <h2>${t("outcome_label")}</h2>
        <p>${d.outcome}</p>
      </div>
    `;
  }

  const sidebarEl = document.getElementById("detailSidebar");
  if (sidebarEl) {
    sidebarEl.innerHTML = `
      <div class="detail-sidebar-card fade-up">
        <h3>${t("tools_used_label")}</h3>
        <div class="project-tools" style="flex-wrap:wrap;gap:0.5rem">
          ${project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join("")}
        </div>
      </div>
      <div class="detail-sidebar-card fade-up" style="margin-top:1rem">
        <h3>${t("insights_label")}</h3>
        <div class="insight-box"><p>${d.insights}</p></div>
      </div>
    `;
  }
}

// =============================================
// FULL ABOUT PAGE
// =============================================
function renderAboutPage() {
  const ab = DATA.about[currentLang];
  const profile = DATA.profile[currentLang];
  const lang = LANG[currentLang];

  const fullEl = document.getElementById("aboutFullText");
  if (fullEl) fullEl.textContent = ab.full;

  const rolesEl = document.getElementById("targetRoles");
  if (rolesEl) {
    rolesEl.innerHTML = lang.target_roles.map(r => `<span class="role-badge">${r}</span>`).join("");
  }
}

// =============================================
// INIT / BOOT
// =============================================
function renderCurrentPage() {
  const page = window.location.pathname.split('/').pop() || "index.html";
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects(currentFilter);
  renderExperience();
  renderContact();
  if (page === "project-detail.html") renderProjectDetail();
  if (page === "about.html") renderAboutPage();
  setTimeout(initScrollAnimations, 100);
}

document.addEventListener("DOMContentLoaded", () => {
  // Restore preferences
  const savedTheme = localStorage.getItem("mh_theme") || DATA.site_settings.default_theme;
  const savedLang = localStorage.getItem("mh_lang") || DATA.site_settings.default_language;

  applyTheme(savedTheme);

  initNav();

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => toggleLang(btn.dataset.lang));
  });

  // Theme toggle
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  applyLang(savedLang);
});
