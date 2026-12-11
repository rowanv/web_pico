// Lightweight bilingual renderer for picopower
(function () {
  const params = new URLSearchParams(window.location.search);
  const saved = localStorage.getItem("picopower_lang");
  const browserLang = (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en";
  let currentLang = params.get("lang") || saved || browserLang;
  if (!SITE_COPY[currentLang]) currentLang = "en";

  function applyLanguage(lang) {
    const t = SITE_COPY[lang];
    if (!t) return;
    currentLang = lang;
    localStorage.setItem("picopower_lang", lang);
    document.documentElement.lang = lang;
    document.title = t.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta_description);

    // Simple text nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = t;
      for (const key of path) val = val ? val[key] : undefined;
      if (typeof val === "string") el.textContent = val;
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const path = el.getAttribute("data-i18n-placeholder").split(".");
      let val = t;
      for (const key of path) val = val ? val[key] : undefined;
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    // Metrics
    const metricsContainer = document.getElementById("metrics-grid");
    if (metricsContainer) {
      metricsContainer.innerHTML = t.why.metrics
        .map(
          (m) => `
          <article class="metric-item">
            <div class="metric-value">${m.value}</div>
            <p class="metric-text">${m.text}</p>
          </article>`
        )
        .join("");
    }

    // Verticals
    const verticalsContainer = document.getElementById("verticals-grid");
    if (verticalsContainer) {
      verticalsContainer.innerHTML = t.optimize.verticals
        .map(
          (v) => `
          <article class="card-block">
            <span class="card-tag">${v.tag}</span>
            <h3>${v.title}</h3>
            <p>${v.text}</p>
          </article>`
        )
        .join("");
    }

    // Steps
    const stepsContainer = document.getElementById("steps-grid");
    if (stepsContainer) {
      stepsContainer.innerHTML = t.how.steps
        .map(
          (s) => `
          <article class="step-item">
            <span class="step-num">${s.num}</span>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </article>`
        )
        .join("");
    }

    // Tags
    const tagsContainer = document.getElementById("credibility-tags");
    if (tagsContainer) {
      tagsContainer.innerHTML = t.credibility.tags
        .map((tag) => `<span class="pill-tag">${tag}</span>`)
        .join("");
    }

    // Toggle active buttons
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
    });
  }

  window.setLanguage = applyLanguage;
  document.addEventListener("DOMContentLoaded", () => applyLanguage(currentLang));
})();
