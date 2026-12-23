/* Shared pieces used on every page except the landing page:
   header with navigation, footer ornament, and image fallbacks. */

const NAV_ITEMS = [
  { id: "about", label: "About Me", href: "about.html" },
  { id: "resume", label: "Resume", href: "resume.html", menu: [
    { label: "Skills & Tools", href: "resume.html#skills" },
    { label: "My Experience", href: "resume.html#experience" },
    { label: "My Education", href: "resume.html#education" },
    { label: "Download Resume", href: SITE.resumePdf, download: true },
  ] },
  { id: "projects", label: "Projects", href: "projects.html" },
];

const pad = (n) => String(n).padStart(2, "0");
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A missing image becomes a labelled box naming the file that is needed. */
document.addEventListener("error", (event) => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.missing) return;
  img.dataset.missing = "true";
  const box = document.createElement("span");
  box.className = `${img.className} missing-asset`;
  box.textContent = `Missing image: ${img.getAttribute("src")}`;
  img.replaceWith(box);
}, true);

function renderHeader() {
  const current = document.body.dataset.page;
  const items = NAV_ITEMS.map(({ id, label, href, menu }) => {
    const active = id === current;
    const link = `<a class="nav-link" href="${href}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
    if (!menu) return `<li class="nav-item${active ? " is-active" : ""}">${link}</li>`;
    return `<li class="nav-item has-menu${active ? " is-active" : ""}">${link}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-${id}" aria-label="Show ${label} sections">
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button>
      <ul class="dropdown" id="menu-${id}">${menu.map((m) => `<li><a href="${m.href}"${m.download ? " download" : ""}>${m.label}</a></li>`).join("")}</ul></li>`;
  }).join("");

  document.querySelector("[data-header]").innerHTML = `
    <a class="logo" href="index.html"><img src="${SITE.logo}" alt="Tien Nguyen, back to landing page" width="480" height="416"></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav id="site-nav" aria-label="Main"><ul class="nav-list">${items}</ul></nav>`;

  const header = document.querySelector("[data-header]");
  const navToggle = header.querySelector(".nav-toggle");
  const menuItem = header.querySelector(".has-menu");
  const menuToggle = header.querySelector(".menu-toggle");
  const setNav = (open) => { header.classList.toggle("nav-open", open); navToggle.setAttribute("aria-expanded", open); };
  const setMenu = (open) => { menuItem.classList.toggle("is-open", open); menuToggle.setAttribute("aria-expanded", open); };

  navToggle.addEventListener("click", () => setNav(!header.classList.contains("nav-open")));
  menuToggle.addEventListener("click", () => setMenu(!menuItem.classList.contains("is-open")));
  header.querySelectorAll(".dropdown a").forEach((a) => a.addEventListener("click", () => { setMenu(false); setNav(false); a.blur(); }));
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) { setMenu(false); setNav(false); } });
  menuItem.addEventListener("focusout", (e) => { if (!menuItem.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (menuItem.classList.contains("is-open")) { setMenu(false); menuToggle.focus(); }
    else if (header.classList.contains("nav-open")) { setNav(false); navToggle.focus(); }
  });

  const onScroll = () => header.classList.toggle("is-compact", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function renderFooter() {
  document.querySelector("[data-footer]").innerHTML =
    `<div class="ornament" aria-hidden="true"><img src="assets/decor/footer-ornament.webp" alt="" width="280" height="160"></div>`;
}

renderHeader();
renderFooter();
