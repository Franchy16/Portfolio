(function () {
  var STORAGE_THEME = "portfolio-theme";
  var STORAGE_LANG = "portfolio-lang";

  var I18N = {
    vi: {
      meta_title: "Portfolio",
      meta_desc:
        "Portfolio — Developer & Designer. Web nhanh, rõ ràng, đẹp.",
      nav_about: "Giới thiệu",
      nav_skills: "Kỹ năng",
      nav_projects: "Dự án",
      nav_blog: "Blog",
      nav_contact: "Liên hệ",
      hero_kicker: "Xin chào, tôi là",
      hero_role: "Full-stack developer",
      hero_desc:
        "Thiết kế và xây dựng trải nghiệm web nhanh, rõ ràng và đẹp mắt — từ ý tưởng đến sản phẩm hoàn chỉnh.",
      hero_cta_projects: "Xem dự án",
      hero_cta_contact: "Liên hệ",
      hero_cv: "CV / PDF",
      hero_scroll: "Kéo xuống",
      about_title: "Giới thiệu",
      about_1_h: "Về tôi",
      about_1_p:
        "Tôi tập trung vào code sạch, hiệu năng và giao diện người dùng tinh tế. Mỗi dự án là cơ hội để học và nâng chất lượng lên một bậc.",
      about_2_h: "Cách làm việc",
      about_2_p:
        "Làm việc theo sprint ngắn, phản hồi nhanh, tài liệu rõ ràng. Ưu tiên sản phẩm dùng được thật trước khi hoàn thiện từng chi tiết nhỏ.",
      about_3_h: "Mục tiêu",
      about_3_p:
        "Xây sản phẩm có ý nghĩa: dễ truy cập, bảo trì được lâu dài và mang lại giá trị rõ ràng cho người dùng.",
      skills_title: "Kỹ năng",
      projects_title: "Dự án nổi bật",
      badge_web: "Web",
      badge_app: "App",
      badge_api: "API",
      project_1_title: "Bảng điều khiển phân tích",
      project_1_desc:
        "Dashboard realtime với biểu đồ và bộ lọc nâng cao cho đội vận hành.",
      project_2_title: "Ứng dụng ghi chú đồng bộ",
      project_2_desc: "Đồng bộ đa thiết bị, tìm kiếm nhanh và giao diện tối/sáng.",
      project_3_title: "Nền tảng tích hợp",
      project_3_desc: "REST & webhook, tài liệu OpenAPI và giám sát lỗi tập trung.",
      project_link: "Chi tiết →",
      blog_title: "Blog",
      blog_1_meta: "12 tháng 3, 2026",
      blog_1_title: "Tối ưu Core Web Vitals thực tế",
      blog_1_excerpt:
        "Chiến lược đo đạc LCP và giảm layout shift mà không phá vỡ thiết kế hiện có.",
      blog_2_meta: "28 tháng 2, 2026",
      blog_2_title: "API thiết kế cho người mới bắt đầu",
      blog_2_excerpt:
        "Phân trang, idempotency và mã lỗi có ý nghĩa — những điểm thường bị bỏ qua.",
      blog_3_meta: "15 tháng 1, 2026",
      blog_3_title: "Ghi chú sau khi ship sản phẩm đầu tiên",
      blog_3_excerpt:
        "Quy trình review, logging và cách học từ người dùng thật sau go-live.",
      blog_read: "Đọc thêm →",
      contact_title: "Liên hệ",
      contact_lead:
        "Có ý tưởng hoặc dự án? Hãy gửi một dòng — tôi thường trả lời trong 24–48 giờ.",
      contact_cv: "CV (in / PDF)",
      footer_line: "Được xây với sự tỉ mỉ.",
      aria_menu_open: "Mở menu",
      aria_menu_close: "Đóng menu",
      aria_theme_to_light: "Chuyển sang giao diện sáng",
      aria_theme_to_dark: "Chuyển sang giao diện tối",
    },
    en: {
      meta_title: "Portfolio",
      meta_desc:
        "Portfolio — Developer & Designer. Fast, clear, beautiful web.",
      nav_about: "About",
      nav_skills: "Skills",
      nav_projects: "Projects",
      nav_blog: "Blog",
      nav_contact: "Contact",
      hero_kicker: "Hi, I'm",
      hero_role: "Full-stack developer",
      hero_desc:
        "I design and build fast, clear, and polished web experiences — from idea to shipped product.",
      hero_cta_projects: "View work",
      hero_cta_contact: "Contact",
      hero_cv: "CV / PDF",
      hero_scroll: "Scroll",
      about_title: "About",
      about_1_h: "About me",
      about_1_p:
        "I focus on clean code, performance, and thoughtful UI. Every project is a chance to learn and raise the bar.",
      about_2_h: "How I work",
      about_2_p:
        "Short sprints, quick feedback, clear docs. Ship something usable first, then refine the details.",
      about_3_h: "Goals",
      about_3_p:
        "Build meaningful products: accessible, maintainable, and clearly valuable to users.",
      skills_title: "Skills",
      projects_title: "Featured projects",
      badge_web: "Web",
      badge_app: "App",
      badge_api: "API",
      project_1_title: "Analytics dashboard",
      project_1_desc:
        "Real-time dashboard with charts and advanced filters for operations teams.",
      project_2_title: "Synced notes app",
      project_2_desc: "Multi-device sync, fast search, and light/dark UI.",
      project_3_title: "Integration platform",
      project_3_desc: "REST & webhooks, OpenAPI docs, and centralized error monitoring.",
      project_link: "Details →",
      blog_title: "Blog",
      blog_1_meta: "Mar 12, 2026",
      blog_1_title: "Core Web Vitals in practice",
      blog_1_excerpt:
        "How we measured LCP and reduced layout shift without breaking the existing design.",
      blog_2_meta: "Feb 28, 2026",
      blog_2_title: "API design for beginners",
      blog_2_excerpt:
        "Pagination, idempotency, and meaningful error codes — often overlooked.",
      blog_3_meta: "Jan 15, 2026",
      blog_3_title: "Notes after shipping my first product",
      blog_3_excerpt:
        "Review process, logging, and learning from real users after go-live.",
      blog_read: "Read more →",
      contact_title: "Contact",
      contact_lead:
        "Have an idea or a project? Send a line — I usually reply within 24–48 hours.",
      contact_cv: "CV (print / PDF)",
      footer_line: "Built with care.",
      aria_menu_open: "Open menu",
      aria_menu_close: "Close menu",
      aria_theme_to_light: "Switch to light theme",
      aria_theme_to_dark: "Switch to dark theme",
    },
  };

  var skills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "CSS / SCSS",
    "Git",
    "REST API",
    "UI/UX",
  ];

  function getLang() {
    var saved = localStorage.getItem(STORAGE_LANG);
    if (saved === "en" || saved === "vi") return saved;
    return "vi";
  }

  function getTheme() {
    var saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches)
      return "light";
    return "dark";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.setAttribute("lang", lang === "vi" ? "vi" : "en");
    var dict = I18N[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.title = dict.meta_title;
    var meta = document.getElementById("metaDesc");
    if (meta && dict.meta_desc) meta.setAttribute("content", dict.meta_desc);

    var viBtn = document.getElementById("langVi");
    var enBtn = document.getElementById("langEn");
    if (viBtn && enBtn) {
      viBtn.classList.toggle("is-active", lang === "vi");
      enBtn.classList.toggle("is-active", lang === "en");
      viBtn.setAttribute("aria-pressed", lang === "vi" ? "true" : "false");
      enBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    }

    updateMenuAria();
    updateThemeAria();
  }

  function setTheme(theme) {
    localStorage.setItem(STORAGE_THEME, theme);
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeAria();
  }

  function updateThemeAria() {
    var theme = document.documentElement.getAttribute("data-theme") || "dark";
    var btn = document.getElementById("themeBtn");
    var lang = getLang();
    var dict = I18N[lang];
    if (!btn || !dict) return;
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? dict.aria_theme_to_light : dict.aria_theme_to_dark
    );
  }

  function updateMenuAria() {
    var menuBtn = document.getElementById("menuBtn");
    var nav = document.getElementById("nav");
    if (!menuBtn || !nav) return;
    var lang = getLang();
    var dict = I18N[lang];
    if (!dict) return;
    var open = nav.classList.contains("is-open");
    menuBtn.setAttribute("aria-label", open ? dict.aria_menu_close : dict.aria_menu_open);
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var container = document.getElementById("skillTags");
  if (container) {
    skills.forEach(function (name) {
      var span = document.createElement("span");
      span.className = "skill-tag";
      span.textContent = name;
      container.appendChild(span);
    });
  }

  setTheme(getTheme());
  setLang(getLang());

  document.getElementById("langVi") &&
    document.getElementById("langVi").addEventListener("click", function () {
      setLang("vi");
    });
  document.getElementById("langEn") &&
    document.getElementById("langEn").addEventListener("click", function () {
      setLang("en");
    });

  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var t = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(t === "dark" ? "light" : "dark");
    });
  }

  var nav = document.getElementById("nav");
  var menuBtn = document.getElementById("menuBtn");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      updateMenuAria();
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        updateMenuAria();
      });
    });
  }

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
