/* Resume page: skills, Tool Box carousel, experience timeline, education, certifications. */

/* ---------- Download button ---------- */
document.querySelector("[data-resume-link]").href = SITE.resumePdf;

/* ---------- Skills ---------- */
document.querySelector("[data-skills]").innerHTML = SKILLS.map((s, i) => `
  <li class="skill-card">
    <span class="skill-icon"><img src="${s.icon}" alt=""></span>
    <div><h4>${pad(i + 1)} | ${s.title}</h4><ul>${s.items.map((t) => `<li>${t}</li>`).join("")}</ul></div>
  </li>`).join("");

/* ---------- Tool Box carousel ---------- */
(function toolbox() {
  const root = document.querySelector("[data-toolbox]");
  const track = root.querySelector(".tool-track");
  const [prev, next] = root.querySelectorAll(".tool-arrow");
  const perPage = () => (innerWidth <= 560 ? 2 : innerWidth <= 900 ? 3 : 5);
  let size = 0, pages = 0;

  const page = () => Math.round(track.scrollLeft / track.clientWidth);
  const update = () => {
    prev.disabled = page() <= 0;
    next.disabled = page() >= pages - 1;
  };
  const go = (step) => {
    const target = Math.max(0, Math.min(pages - 1, page() + step));
    track.scrollTo({ left: target * track.clientWidth, behavior: reducedMotion() ? "auto" : "smooth" });
  };
  const build = () => {
    if (perPage() === size) return update();
    size = perPage();
    pages = Math.ceil(TOOLS.length / size);
    track.style.setProperty("--per-page", size);
    track.innerHTML = Array.from({ length: pages }, (_, p) => `
      <ul class="tool-page" aria-label="Tools, group ${p + 1} of ${pages}">${TOOLS.slice(p * size, (p + 1) * size)
        .map((t) => `<li class="tool"><img src="${t.logo}" alt=""><span>${t.name}</span></li>`).join("")}</ul>`).join("");
    track.scrollLeft = 0;
    update();
  };

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  });
  addEventListener("resize", build);
  build();
})();

/* ---------- Experience timeline ---------- */
(function experience() {
  const list = document.querySelector("[data-timeline]");
  const panel = document.querySelector("[data-experience]");

  list.innerHTML = EXPERIENCE.map((job, i) => `
    <button class="job" type="button" role="tab" id="job-${i}" aria-controls="job-panel">
      <span class="job-logo ${job.logoShape}"><img src="${job.logo}" alt=""></span>
      <span class="job-text"><strong>${job.organization}</strong><span class="job-title">${job.title}</span><span>${job.dates}</span></span>
    </button>`).join("");
  const tabs = [...list.children];

  const details = (job) => `
    <header class="xp-head">
      <span class="xp-logo ${job.logoShape}"><img src="${job.logo}" alt="${job.organization} logo"></span>
      <div><h3>${job.title}</h3><p>${job.organizationFull} | ${job.dates} | ${job.location}</p></div>
    </header>
    <div class="xp-overview">
      <img class="xp-image${job.imageFrame === false ? " no-frame" : ""}" src="${job.image}" alt="${job.imageAlt}" style="--w:${job.imageWidth / 10}rem">
      <h4>Overview</h4>${job.overview.map((p) => `<p>${p}</p>`).join("")}
    </div>
    <h4>Key Impact</h4>
    <ul class="xp-impact">${job.impact.map(([t, d]) => `<li><strong>${t}:</strong> ${d}</li>`).join("")}</ul>
    <ul class="xp-metrics">${job.metrics.map((m) => `
      <li><img src="${m.icon}" alt=""><b>${m.value}</b><strong>${m.label}</strong><span>${m.note}</span></li>`).join("")}</ul>`;

  function select(index, fromUser) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", i === index);
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `job-${index}`);
    panel.innerHTML = details(EXPERIENCE[index]);
    if (!fromUser) return;
    if (!reducedMotion()) panel.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 250, easing: "ease-out" });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      select(i, true);
      // On phones the details sit below the timeline, so bring them into view.
      if (innerWidth <= 900) panel.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    });
    tab.addEventListener("keydown", (e) => {
      const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const n = (to + tabs.length) % tabs.length;
      select(n, true);
      tabs[n].focus();
    });
  });
  select(0);
})();

/* ---------- Education ---------- */
document.querySelector("[data-studies]").innerHTML = STUDIES.map((s, i) => `
  <li class="study"><span class="study-number">${pad(i + 1)}</span>
    <div><p>${s.kicker}</p><h4>${s.title}</h4><p>${s.text}</p></div></li>`).join("");

/* ---------- Certifications ---------- */
document.querySelector("[data-certifications]").innerHTML = CERTIFICATIONS.map((c) => `
  <li class="cert panel"><img src="${c.image}" alt="${c.title} certificate awarded to Tien Nguyen" width="1300" height="1005">
    <div><p class="cert-date">${c.date}</p><h4>${c.title}</h4><p><em>${c.issuer}</em></p><p>${c.text}</p></div></li>`).join("");

/* ---------- Arriving from another page's Resume menu ----------
   The sections are drawn by this script, so scroll once they exist and
   the fonts have loaded (font changes would shift the target). */
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  const scroll = () => target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  if (target) addEventListener("load", () => document.fonts.ready.then(() => setTimeout(scroll, 150)));
}
