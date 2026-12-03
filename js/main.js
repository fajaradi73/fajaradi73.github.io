// Main App Controller — State, Theme Toggle, Language Toggle & Project Filters
(function () {
  const { i18n, render } = window.Portfolio;

  const state = {
    lang: localStorage.getItem("portfolio_lang") || "en",
    theme: localStorage.getItem("portfolio_theme") || "light",
    filter: "all"
  };

  const langBtn = document.getElementById("langToggle");
  const themeBtn = document.getElementById("themeToggle");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function applyStaticTranslations(lang) {
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  function renderAll() {
    document.documentElement.lang = state.lang;
    langBtn.textContent = state.lang === "en" ? "ID" : "EN";

    applyStaticTranslations(state.lang);
    render.renderProjects(state.lang, state.filter);
    render.renderSkills(state.lang);
    render.renderExperience(state.lang);
    render.renderEducation(state.lang);
    render.renderContacts();
  }

  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem("portfolio_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "light" ? "Dark" : "Light";
  }

  // Event Listeners
  langBtn.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "id" : "en";
    localStorage.setItem("portfolio_lang", state.lang);
    renderAll();
  });

  themeBtn.addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.getAttribute("data-filter");
      render.renderProjects(state.lang, state.filter);
    });
  });

  // Initial Boot
  applyTheme(state.theme);
  renderAll();
})();
