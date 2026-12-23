/* Case study template, filled from CASE_STUDIES in js/data.js. */
(function caseStudy() {
  const root = document.querySelector("[data-case]");
  const c = CASE_STUDIES[root.dataset.case];
  const blossom = c.theme === "blossom";
  const branch = (name) => (blossom ? `<img class="blossom blossom-${name}" src="assets/decor/blossom-${name}.webp" alt="">` : "");
  const heading = (n, text) => `<header class="case-heading"><span>${pad(n)}</span><h2>${text}</h2></header>`;
  const fact = (icon, label, text) => `<li><img src="assets/icons/overview/${icon}.webp" alt=""><p><strong>${label}:</strong> ${text}</p></li>`;

  root.innerHTML = `
    <a class="back-link" href="projects.html"><span aria-hidden="true">←</span> Back to Projects</a>
    <p class="lined-title case-kicker">Case Study</p>
    <h1 class="case-title">${c.title}</h1>
    <p class="case-url"><a href="${c.url}" target="_blank" rel="noopener">Link: ${c.urlText}<span class="visually-hidden"> (opens in a new tab)</span></a></p>

    <section class="panel case-hero theme-${c.theme}">
      ${branch("left")}${branch("right")}
      <div class="case-picture"><img src="${c.image}" alt="${c.imageAlt}"></div>
      <p>${c.intro}</p>
    </section>

    <div class="panel case-details">
      ${branch("card")}
      <div class="case-column column-left">
      <section>${heading(1, "Overview")}
        <ul class="facts">${fact("role", "Role", c.overview.role)}${fact("timeline", "Timeline", c.overview.timeline)}${fact("type", "Project Type", c.overview.type)}${fact("tools", "Tools", c.overview.tools)}</ul>
      </section>
      <section>${heading(3, "Key Features")}
        <ul class="features">${c.features.map((f) => `<li><img src="${f.icon}" alt=""><div><h3>${f.title}</h3><p>${f.text}</p></div></li>`).join("")}</ul>
      </section>
      </div>
      <div class="case-column column-right">
      <section>${heading(2, "Problem & Goal")}
        <div class="note note-problem"><h3>Problem Statement:</h3><p>${c.problem}</p></div>
        <div class="note note-goal"><h3>Goal:</h3><p>${c.goal}</p></div>
      </section>
      <section>${heading(4, "Time Frame / Process")}
        <ol class="process">${c.process.map((s, i) => `<li><span class="process-icon"><img src="${s.icon}" alt=""></span><div><h3>${pad(i + 1)}. ${s.title}</h3><p>${s.text}</p></div></li>`).join("")}</ol>
      </section>
      </div>
    </div>`;
})();
