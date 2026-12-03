// UI Component Renderers
window.Portfolio = window.Portfolio || {};

(function () {
  const ICONS = {
    mobile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
    web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
    quality: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`
  };

  function renderProjects(lang, activeFilter) {
    const container = document.getElementById("projectsGrid");
    if (!container) return;

    const dict = window.Portfolio.i18n[lang];
    const projects = window.Portfolio.data.projects;

    container.innerHTML = projects
      .map(project => {
        const isHidden = activeFilter !== "all" && project.category !== activeFilter;
        const tagsHtml = project.tags
          .map(tag => `<span class="tag${tag.highlight ? " highlight" : ""}">${tag.label}</span>`)
          .join("");

        return `
          <article class="project-card${isHidden ? " hidden" : ""}" data-category="${project.category}">
            <div>
              <div class="proj-top">
                <span class="client-badge">${dict.client_prefix}: ${project.client}</span>
                <span class="proj-type">${project.type[lang]}</span>
              </div>
              <h3 class="proj-title">${project.name}</h3>
              <p class="proj-desc">${project.description[lang]}</p>
            </div>
            <div class="proj-tags">${tagsHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderSkills(lang) {
    const container = document.getElementById("skillsGrid");
    if (!container) return;

    const skills = window.Portfolio.data.skills;
    container.innerHTML = skills
      .map(group => {
        const tagsHtml = group.items
          .map(item => `<span class="tag${item.highlight ? " highlight" : ""}">${item.label}</span>`)
          .join("");

        return `
          <div class="skill-card">
            <h3>
              <span class="skill-icon">${ICONS[group.icon] || ""}</span>
              <span>${group.title[lang]}</span>
            </h3>
            <div class="skill-tags">${tagsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderExperience(lang) {
    const container = document.getElementById("experienceTimeline");
    if (!container) return;

    const experiences = window.Portfolio.data.experiences;
    container.innerHTML = experiences
      .map(exp => {
        const bulletsHtml = exp.bullets[lang].map(item => `<li>${item}</li>`).join("");
        return `
          <article class="timeline-card">
            <div class="timeline-top">
              <div class="timeline-role">${exp.role}</div>
              <span class="timeline-date">${exp.period[lang]}</span>
            </div>
            <div class="timeline-company">${exp.company}</div>
            <ul class="timeline-list">${bulletsHtml}</ul>
          </article>
        `;
      })
      .join("");
  }

  function renderEducation(lang) {
    const container = document.getElementById("educationStack");
    if (!container) return;

    const dict = window.Portfolio.i18n[lang];
    const eduHtml = window.Portfolio.data.education
      .map(
        edu => `
          <div class="edu-card">
            <h3>${edu.school}</h3>
            <p>${edu.degree[lang]}</p>
            <span>${edu.period}</span>
          </div>
        `
      )
      .join("");

    const langCardHtml = `
      <div class="edu-card">
        <h3>${dict.lang_title}</h3>
        <p>${dict.lang_list}</p>
      </div>
    `;

    container.innerHTML = eduHtml + langCardHtml;
  }

  function renderContacts() {
    const container = document.getElementById("contactGrid");
    if (!container) return;

    const contacts = window.Portfolio.data.contacts;
    container.innerHTML = contacts
      .map(contact => {
        const attrs = contact.external ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `
          <a class="contact-card" href="${contact.href}"${attrs}>
            <div class="contact-card-icon">${ICONS[contact.icon] || ""}</div>
            <div class="contact-card-label">${contact.label}</div>
            <div class="contact-card-val">${contact.value}</div>
          </a>
        `;
      })
      .join("");
  }

  window.Portfolio.render = {
    renderProjects,
    renderSkills,
    renderExperience,
    renderEducation,
    renderContacts
  };
})();
