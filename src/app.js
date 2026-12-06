import { CV_DATA } from "./data/cvData.js";

const STORAGE_KEYS = {
  lang: "cv_lang",
  theme: "cv_theme",
};

const ICON_PATHS = {
  mapPin:
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  server:
    '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  voip: '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
};

const state = {
  lang: resolveInitialLang(),
  theme: resolveInitialTheme(),
  skillFilter: "all",
  toastTimer: null,
};

function resolveInitialLang() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "fr" || urlLang === "en") {
    return urlLang;
  }
  const saved = safeStorageGet(STORAGE_KEYS.lang);
  if (saved === "fr" || saved === "en") {
    return saved;
  }
  return "en";
}

function resolveInitialTheme() {
  const saved = safeStorageGet(STORAGE_KEYS.theme);
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage may be unavailable in restricted browser contexts.
  }
}

function el(tag, className, textContent) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

function createIcon(name, extraClass = "") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("icon");
  if (extraClass) svg.classList.add(extraClass);
  svg.innerHTML = ICON_PATHS[name] || "";
  return svg;
}

function createTagList(tags) {
  const container = el("div", "tag-list");
  tags.forEach((tag) => {
    container.appendChild(el("span", "tag", tag));
  });
  return container;
}

function getCompanyInitials(name) {
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
}

function renderStaticLabels(locale) {
  document.documentElement.lang = locale.htmlLang;
  document.title = locale.pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", locale.metaDescription);

  document.querySelectorAll("[data-i18n-nav]").forEach((link) => {
    const key = link.getAttribute("data-i18n-nav");
    if (locale.nav[key]) link.textContent = locale.nav[key];
  });

  document.querySelectorAll("[data-lang-option]").forEach((pill) => {
    const opt = pill.getAttribute("data-lang-option");
    pill.classList.toggle("is-active", opt === state.lang);
  });

  document.getElementById("lang-toggle").setAttribute("aria-label", locale.actions.toggleLangAria);
  document.getElementById("theme-toggle").setAttribute("aria-label", locale.actions.toggleThemeAria);
  document.getElementById("print-label").textContent = locale.actions.printPdf;

  const backTopBtn = document.getElementById("back-to-top");
  backTopBtn.setAttribute("aria-label", locale.actions.backToTop);
  backTopBtn.setAttribute("title", locale.actions.backToTop);

  document.getElementById("hero-badge").textContent = locale.hero.availabilityBadge;
  document.getElementById("hero-name").textContent = CV_DATA.profile.name;
  document.getElementById("hero-role").textContent = locale.hero.role;
  document.getElementById("hero-tagline").textContent = locale.hero.tagline;
  document.getElementById("spec-title").textContent = locale.hero.specTitle;

  document.getElementById("heading-summary").textContent = locale.sections.summary;
  document.getElementById("summary-text").textContent = locale.summaryText;
  document.getElementById("heading-skills").textContent = locale.sections.skills;
  document.getElementById("heading-experience").textContent = locale.sections.experience;
  document.getElementById("heading-projects").textContent = locale.sections.projects;
  document.getElementById("heading-education").textContent = locale.sections.education;
  document.getElementById("heading-additional").textContent = locale.sections.additional;
  document.getElementById("footer-note").textContent = locale.footerNote;
}

function renderSpecPanel(locale) {
  const list = document.getElementById("spec-list");
  list.replaceChildren();

  locale.hero.specs.forEach((spec) => {
    const row = el("div", "spec-row");
    row.append(
      el("dt", "spec-key", `"${spec.key}":`),
      el("dd", "spec-val", `"${spec.value}"`)
    );
    list.appendChild(row);
  });
}

function renderContactBar(locale) {
  const container = document.getElementById("contact-bar");
  const { profile } = CV_DATA;
  container.replaceChildren();

  const locationPill = el("span", "contact-pill");
  locationPill.append(createIcon("mapPin"), el("span", "", profile.location));
  container.appendChild(locationPill);

  const phoneLink = el("a", "contact-pill");
  phoneLink.href = profile.phoneHref;
  phoneLink.append(createIcon("phone"), el("span", "", profile.phone));
  container.appendChild(phoneLink);

  const mailLink = el("a", "contact-pill");
  mailLink.href = `mailto:${profile.email}`;
  mailLink.append(createIcon("mail"), el("span", "", profile.email));
  container.appendChild(mailLink);

  const linkedinLink = el("a", "contact-pill");
  linkedinLink.href = profile.linkedinUrl;
  linkedinLink.target = "_blank";
  linkedinLink.rel = "noopener noreferrer";
  linkedinLink.append(createIcon("linkedin"), el("span", "", profile.linkedinDisplay));
  container.appendChild(linkedinLink);

  const copyBtn = el("button", "contact-pill contact-pill-copy");
  copyBtn.type = "button";
  copyBtn.append(createIcon("copy"), el("span", "", locale.actions.copyEmail));
  copyBtn.addEventListener("click", () => copyEmail(locale));
  container.appendChild(copyBtn);
}

function renderHighlights(locale) {
  const grid = document.getElementById("highlights-grid");
  grid.replaceChildren();

  locale.highlights.forEach((item) => {
    const box = el("div", "highlight-item spotlight-card");
    box.append(el("span", "highlight-value", item.value), el("span", "highlight-label", item.label));
    grid.appendChild(box);
  });
}

function renderSkillFilters(locale) {
  const container = document.getElementById("skill-filters");
  container.replaceChildren();

  locale.skillFilters.forEach((filter) => {
    const btn = el("button", "filter-btn", filter.label);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    const isActive = state.skillFilter === filter.id;
    btn.setAttribute("aria-selected", String(isActive));
    btn.classList.toggle("is-active", isActive);

    btn.addEventListener("click", () => {
      state.skillFilter = filter.id;
      renderSkillFilters(locale);
      renderSkills(locale);
    });
    container.appendChild(btn);
  });
}

function renderSkills(locale) {
  const grid = document.getElementById("skills-grid");
  grid.replaceChildren();

  const items =
    state.skillFilter === "all"
      ? locale.skills
      : locale.skills.filter((skill) => skill.category === state.skillFilter);

  items.forEach((skill, idx) => {
    const card = el("article", "skill-card spotlight-card");
    card.dataset.category = skill.category;
    card.style.setProperty("--idx", String(idx));

    const head = el("div", "skill-card-head");
    head.append(
      el("h3", "skill-card-title", skill.title),
      el("span", "skill-cat-dot")
    );

    card.append(
      head,
      el("p", "skill-card-desc", skill.description),
      createTagList(skill.tags)
    );
    grid.appendChild(card);
  });
}

function renderExperience(locale) {
  const list = document.getElementById("experience-list");
  list.replaceChildren();

  locale.experience.forEach((job) => {
    const item = el("article", "timeline-item spotlight-card");
    const header = el("div", "timeline-header");
    const titleWrap = el("div", "timeline-title-wrap");
    const textWrap = el("div");
    textWrap.append(
      el("h3", "timeline-role", job.role),
      el("div", "timeline-org", `${job.company} • ${job.location}`)
    );

    titleWrap.append(
      el("span", "company-monogram", getCompanyInitials(job.company)),
      textWrap
    );

    header.append(titleWrap, el("span", "timeline-period", job.period));

    const bullets = el("ul", "bullet-list");
    job.bullets.forEach((line) => {
      bullets.appendChild(el("li", "", line));
    });

    item.append(header, bullets);
    list.appendChild(item);
  });
}

function renderProjects(locale) {
  const wrapper = document.getElementById("projects-list");
  wrapper.replaceChildren();

  locale.projects.forEach((group) => {
    const groupHeader = el("div", "project-group-header");
    groupHeader.append(
      el("h3", "project-group-title", group.title),
      el("span", "project-group-meta", `${group.organization} • ${group.period}`)
    );
    wrapper.appendChild(groupHeader);

    const grid = el("div", "projects-grid");
    group.items.forEach((proj, idx) => {
      const card = el("article", "project-card spotlight-card");
      const labNum = String(idx + 1).padStart(2, "0");

      const topRow = el("div", "project-card-top");
      const iconBox = el("span", "project-icon-box");
      iconBox.appendChild(createIcon(proj.icon || "terminal"));
      topRow.append(iconBox, el("span", "project-lab-badge", `LAB ${labNum}`));

      card.append(
        topRow,
        el("h4", "project-card-title", proj.label),
        el("p", "project-card-detail", proj.detail),
        createTagList(proj.tags)
      );
      grid.appendChild(card);
    });
    wrapper.appendChild(grid);
  });
}

function renderEducation(locale) {
  const list = document.getElementById("education-list");
  list.replaceChildren();

  locale.education.forEach((edu) => {
    const item = el("article", "edu-item spotlight-card");
    item.append(
      el("h3", "edu-degree", edu.degree),
      el("p", "edu-meta", edu.institution),
      el("span", "edu-period", edu.period)
    );
    list.appendChild(item);
  });
}

function renderAdditional(locale) {
  const list = document.getElementById("additional-list");
  list.replaceChildren();

  locale.additional.forEach((entry) => {
    const li = el("li");
    li.append(createIcon("check", "check-icon"), el("span", "", entry));
    list.appendChild(li);
  });
}

function renderAll() {
  const locale = CV_DATA.locales[state.lang];
  applyTheme();
  renderStaticLabels(locale);
  renderSpecPanel(locale);
  renderContactBar(locale);
  renderHighlights(locale);
  renderSkillFilters(locale);
  renderSkills(locale);
  renderExperience(locale);
  renderProjects(locale);
  renderEducation(locale);
  renderAdditional(locale);
}

async function copyEmail(locale) {
  const email = CV_DATA.profile.email;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    showToast(`${locale.actions.emailCopied} (${email})`);
  } catch {
    showToast(email);
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function revealVisibleSections() {
  const thresholdY = window.innerHeight * 0.94;
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((node) => {
    if (node.getBoundingClientRect().top <= thresholdY) {
      node.classList.add("is-visible");
    }
  });
}

function handleScrollEffects() {
  const bar = document.getElementById("scroll-progress");
  if (bar) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    bar.style.width = `${(ratio * 100).toFixed(1)}%`;
  }

  const backTopBtn = document.getElementById("back-to-top");
  if (backTopBtn) {
    backTopBtn.classList.toggle("is-visible", window.scrollY > 360);
  }

  revealVisibleSections();
}

function setupSpotlightTracking() {
  const main = document.getElementById("main-content");
  if (!main) return;

  main.addEventListener(
    "pointermove",
    (event) => {
      const card = event.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x.toFixed(1)}%`);
      card.style.setProperty("--my", `${y.toFixed(1)}%`);
    },
    { passive: true }
  );
}

function setupObservers() {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((node) => revealObs.observe(node));

    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { threshold: 0.25, rootMargin: "-70px 0px -55% 0px" }
    );
    ["summary", "skills", "experience", "projects", "education"].forEach((id) => {
      const target = document.getElementById(id);
      if (target) sectionObs.observe(target);
    });
  } else {
    reveals.forEach((node) => node.classList.add("is-visible"));
  }
}

function bindEvents() {
  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "fr" : "en";
    safeStorageSet(STORAGE_KEYS.lang, state.lang);
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    safeStorageSet(STORAGE_KEYS.theme, state.theme);
    applyTheme();
  });

  document.getElementById("print-btn").addEventListener("click", () => {
    if (state.skillFilter !== "all") {
      state.skillFilter = "all";
      const locale = CV_DATA.locales[state.lang];
      renderSkillFilters(locale);
      renderSkills(locale);
    }
    window.print();
  });

  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", handleScrollEffects, { passive: true });
}

bindEvents();
renderAll();
setupObservers();
setupSpotlightTracking();
handleScrollEffects();
