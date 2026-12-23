/* Projects page: one card per item in PROJECTS (js/data.js). */
document.querySelector("[data-projects]").innerHTML = PROJECTS.map((p, i) => `
  <li class="project-card">
    <img src="${p.image}" alt="${p.imageAlt}">
    <div class="project-text">
      <p>Project ${pad(i + 1)}</p><h2>${p.title}</h2>
      <p class="project-summary">${p.text}</p>
      <a class="case-link" href="${p.link}" aria-label="View Case Study: ${p.title}">View Case Study <span aria-hidden="true">→</span></a>
    </div>
  </li>`).join("");
