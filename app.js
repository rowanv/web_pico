// Bilingual renderer prioritizing visitor browser language settings
// + anti-scraping dynamic email assembly
(function () {
  function detectBrowserLanguage() {
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];

    for (const raw of langs) {
      const code = String(raw || "").toLowerCase().trim();
      if (code.startsWith("es")) return "es";
      if (code.startsWith("en")) return "en";
    }
    return "en";
  }

  // Reconstructs email only in memory on user action so bots scraping HTML never see '@' or 'mailto:'
  function getEmailAddress() {
    const user = ["h", "e", "l", "l", "o"].join("");
    const domain = ["pico", "power", ".", "co"].join("");
    return user + String.fromCharCode(64) + domain;
  }

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let currentLang = (urlLang && SITE_COPY[urlLang]) ? urlLang : detectBrowserLanguage();

  function lookup(obj, pathStr) {
    const parts = pathStr.split(".");
    let val = obj;
    for (const k of parts) val = val ? val[k] : undefined;
    return val;
  }

  function applyLanguage(lang) {
    const t = SITE_COPY[lang];
    if (!t) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t.page_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta_description);

    // Plain text bindings
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = lookup(t, el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });

    // Controlled inline-HTML bindings (e.g. bold 3x to 7x callout)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = lookup(t, el.getAttribute("data-i18n-html"));
      if (typeof val === "string") el.innerHTML = val;
    });

    // Placeholder bindings
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = lookup(t, el.getAttribute("data-i18n-placeholder"));
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    // Hero micro-pills
    const pillsEl = document.getElementById("hero-pills");
    if (pillsEl) {
      pillsEl.innerHTML = t.hero.pills
        .map((p) => `<span class="hero-pill">${p}</span>`)
        .join("");
    }

    // Section 01: Before vs Today contrast strip
    const contrastEl = document.getElementById("contrast-grid");
    if (contrastEl) {
      contrastEl.innerHTML = t.why.contrast
        .map(
          (c, idx) => `
          <div class="contrast-card ${idx === 1 ? "contrast-highlight" : ""}">
            <span class="contrast-badge">${c.badge}</span>
            <h3>${c.title}</h3>
            <p>${c.text}</p>
          </div>`
        )
        .join("");
    }

    // Section 01: Metrics
    const metricsEl = document.getElementById("metrics-grid");
    if (metricsEl) {
      metricsEl.innerHTML = t.why.metrics
        .map(
          (m) => `
          <article class="metric-item">
            <div class="metric-top">
              <span class="metric-value">${m.value}</span>
              <span class="metric-label">${m.label}</span>
            </div>
            <p class="metric-text">${m.text}</p>
          </article>`
        )
        .join("");
    }

    // Section 02: Verticals with structured bullets
    const verticalsEl = document.getElementById("verticals-grid");
    if (verticalsEl) {
      verticalsEl.innerHTML = t.optimize.verticals
        .map(
          (v) => `
          <article class="card-block">
            <span class="card-tag">${v.tag}</span>
            <h3>${v.title}</h3>
            <p class="card-summary">${v.summary}</p>
            <ul class="card-bullets">
              ${v.bullets
                .map((b) => `<li><strong>${b.lead}</strong> ${b.body}</li>`)
                .join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    // Section 03: 96-Hour Reality Check Timeline
    const timelineEl = document.getElementById("timeline-grid");
    if (timelineEl) {
      timelineEl.innerHTML = t.now.timeline
        .map(
          (item) => `
          <div class="timeline-card timeline-${item.tone}">
            <span class="timeline-badge">${item.badge}</span>
            <div class="timeline-price">${item.price}</div>
            <p class="timeline-sub">${item.sub}</p>
          </div>`
        )
        .join("");
    }

    // Section 03: 4 Sourced Market Forces
    const forcesEl = document.getElementById("forces-grid");
    if (forcesEl) {
      forcesEl.innerHTML = t.now.forces
        .map(
          (f) => `
          <article class="force-item">
            <h4>${f.title}</h4>
            <p class="force-text">${f.text}</p>
            <span class="force-source">${f.source}</span>
          </article>`
        )
        .join("");
    }

    // Section 04: Steps
    const stepsEl = document.getElementById("steps-grid");
    if (stepsEl) {
      stepsEl.innerHTML = t.how.steps
        .map(
          (s) => `
          <article class="step-item">
            <div class="step-header">
              <span class="step-num">${s.num}</span>
              <span class="step-tag">${s.tag}</span>
            </div>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </article>`
        )
        .join("");
    }

    // Section 05: Real-World Numbers
    const casesEl = document.getElementById("numbers-grid");
    if (casesEl) {
      casesEl.innerHTML = t.numbers.cases
        .map(
          (c) => `
          <article class="case-card">
            <div class="case-top">
              <div>
                <span class="card-tag">${c.tag}</span>
                <h3>${c.title}</h3>
              </div>
              <div class="case-savings">
                <span class="savings-val">${c.savings_value}</span>
                <span class="savings-badge">${c.savings_badge}</span>
              </div>
            </div>
            <dl class="case-rows">
              ${c.rows
                .map(
                  (r) => `
                  <div class="case-row">
                    <dt>${r.label}</dt>
                    <dd>${r.value}</dd>
                  </div>`
                )
                .join("")}
            </dl>
          </article>`
        )
        .join("");
    }

    // Section 06: Team Pedigree Strip
    const pedigreeEl = document.getElementById("pedigree-row");
    if (pedigreeEl) {
      pedigreeEl.innerHTML = t.credibility.pedigree
        .map((org) => `<span class="pedigree-chip">${org}</span>`)
        .join("");
    }

    // Section 06: Credibility tags
    const tagsEl = document.getElementById("credibility-tags");
    if (tagsEl) {
      tagsEl.innerHTML = t.credibility.tags
        .map((tag) => `<span class="pill-tag">${tag}</span>`)
        .join("");
    }

    // Language buttons state
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
    });
  }

  window.setLanguage = applyLanguage;

  window.openEmailClient = function () {
    window.location.href = "mai" + "lto:" + getEmailAddress();
  };

  window.copyEmail = function () {
    const email = getEmailAddress();
    const btn = document.getElementById("copy-email-btn");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        if (btn) {
          btn.textContent = SITE_COPY[currentLang].contact.copied_btn;
          setTimeout(() => {
            btn.textContent = SITE_COPY[currentLang].contact.copy_btn;
          }, 1800);
        }
      });
    }
  };

  document.addEventListener("DOMContentLoaded", () => applyLanguage(currentLang));
})();
