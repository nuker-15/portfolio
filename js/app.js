/* ==========================================================================
   Portfolio — vanilla JS single-page app (no build step, no dependencies)
   - Hash router: #/  #/game-projects  #/other-projects  #/resume  #/contact
   - Renders pages from window.PORTFOLIO_DATA (see js/data.js)
   - Accessible project dialog: focus trap, Esc / overlay click to close
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA is missing — did js/data.js load?");
    return;
  }

  /* ------------------------------ icons ------------------------------ */

  const ICONS = {
    close:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6Z"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm.9 2L12 13l8.1-6H3.9zM3 8.9V17h18V8.9l-8.4 6.2a1 1 0 0 1-1.2 0L3 8.9z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
    itch:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.2 6h9.6a5.2 5.2 0 0 1 5 6.6l-1.2 4.2a2.8 2.8 0 0 1-5 1l-1.2-1.4H9.6l-1.2 1.4a2.8 2.8 0 0 1-5-1L2.2 12.6A5.2 5.2 0 0 1 7.2 6zm-1 3.2v1.6H4.6v1.6h1.6v1.6h1.6v-1.6H9.4v-1.6H7.8V9.2H6.2zm9.2.6a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2.8a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  };

  /* ------------------------------ elements ------------------------------ */

  const mainEl = document.getElementById("main");
  const modalRoot = document.getElementById("modal-root");
  const navLinks = Array.from(document.querySelectorAll(".nav-bar a[data-route]"));

  /* ------------------------------ state ------------------------------ */

  let currentPath = null;
  let navToken = 0;
  let leaveTimer = null;
  let modalOpen = false;
  let modalSeq = 0;
  let lastFocused = null;

  /* ------------------------------ helpers ------------------------------ */

  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

  const yearsOfExperience = () => Math.max(0, new Date().getFullYear() - Number(DATA.owner.careerStart || new Date().getFullYear()));

  // Returns the two dialog screenshot paths for a project. Use an explicit
  // `shots` array when a project has real images; otherwise fall back to
  // "<image basename>-shot1.<ext>" / "-shot2.<ext>" using the cover's extension.
  function projectShots(project) {
    if (Array.isArray(project.shots) && project.shots.length) return project.shots;
    const image = String(project.image || "");
    const ext = (image.match(/\.[a-z0-9]+$/i) || [""])[0] || ".svg";
    const base = ext === image ? image : image.slice(0, -ext.length);
    return [`${base}-shot1${ext}`, `${base}-shot2${ext}`];
  }

  // Replaces {{years}} and (for projects) {{shot1}} / {{shot2}} placeholders.
  function fill(html, project) {
    let out = String(html == null ? "" : html).replace(/\{\{years\}\}/g, String(yearsOfExperience()));
    if (project) {
      const shots = projectShots(project);
      out = out
        .replace(/\{\{shot1\}\}/g, esc(shots[0] || ""))
        .replace(/\{\{shot2\}\}/g, esc(shots[1] || ""));
    }
    return out;
  }

  const allProjects = () => [...DATA.games.projects, ...DATA.other.projects];

  /* ------------------------------ page templates ------------------------------ */

  function pageAbout() {
    const o = DATA.owner;
    return `
      <section class="about">
        <h1>Hello!</h1>
        <div class="about-layout">
          <div class="paragraph prose">${fill(DATA.aboutHtml)}</div>
          <div class="photo about-photo">
            <img src="${esc(o.avatar)}" alt="Pixel-art portrait of ${esc(o.name)}" width="250" height="250">
          </div>
        </div>
      </section>`;
  }

  function cardHtml(project, index) {
    const classes = ["project-item", project.wide ? "wide" : "", project.high ? "high" : ""].filter(Boolean).join(" ");
    const position = project.imagePosition ? `;background-position:${esc(project.imagePosition)}` : "";
    return `
      <button class="${classes}" type="button" data-project="${esc(project.id)}" style="--i:${index}" aria-label="Open details for ${esc(project.name)}">
        <span class="project-item-image" style="background-image:url('${esc(project.image)}')${position}"></span>
        <span class="title-bar" style="background-color:${esc(project.accent)}dd"><span class="title-text">${esc(project.name)}</span></span>
      </button>`;
  }

  function pageProjects(sectionKey) {
    const section = DATA[sectionKey];
    const cards = section.projects.map(cardHtml).join("");
    const footnote = section.footnoteHtml ? `<div class="page-footnote">${fill(section.footnoteHtml)}</div>` : "";
    const note = section.placeholderNote
      ? `<div class="placeholder-note" role="note">${esc(section.placeholderNote)}</div>`
      : "";
    return `
      <section class="page-projects">
        <h1>${esc(section.title)}</h1>
        <div class="page-intro">${fill(section.intro)}</div>
        ${note}
        <div class="projects-list">${cards}</div>
        ${footnote}
      </section>`;
  }

  function pageResume() {
    const r = DATA.resume;
    const experience = r.experience
      .map(
        (job) => `
        <div class="resume-entry">
          <h3>${esc(job.role)}${job.company ? `<span class="company-name"> · ${esc(job.company)}</span>` : ""}</h3>
          <h4>${esc(job.period)}</h4>
          ${job.bullets.map((b) => `<div>${fill(b)}</div>`).join("")}
          ${job.stack ? `<div class="tech-stack">${esc(job.stack)}</div>` : ""}
        </div>`
      )
      .join("");

    const skills = r.skills
      .map(
        (group) => `
        <div class="skill-set">
          <h3>${esc(group.title)}</h3>
          <div class="skills">${group.items.map((item) => `<span class="skill">${esc(item)}</span>`).join("")}</div>
        </div>`
      )
      .join("");

    const education = r.education
      .map(
        (item) => `
        <div class="resume-entry">
          <h3>${esc(item.school)}</h3>
          <h4>${esc(item.degree)}</h4>
          <div>${esc(item.note)}</div>
        </div>`
      )
      .join("");

    const languages = r.languages
      .map(
        (item) => `
        <div class="resume-entry">
          <h3>${esc(item.name)}</h3>
          <div>${esc(item.note)}</div>
        </div>`
      )
      .join("");

    const interests = r.interests
      .map(
        (item) => `
        <div class="resume-entry">
          <h3>${esc(item.title)}</h3>
          <div>${esc(item.text)}</div>
        </div>`
      )
      .join("");

    // Optional sections disappear when their arrays are empty.
    const languagesSection = languages ? `<h2>Languages</h2>${languages}` : "";
    const interestsSection = interests ? `<h2>Besides…</h2>${interests}` : "";

    return `
      <section class="resume">
        <h1>Resume</h1>
        <div class="about-layout">
          <div class="paragraph prose resume-intro">
            ${fill(r.introHtml)}
            <div class="resume-actions">
              <button class="download-link" type="button" data-action="print" title="Opens your browser's print dialog — choose &quot;Save as PDF&quot;.">
                ${ICONS.download}<span>Print / Save as PDF</span>
              </button>
            </div>
          </div>
          <div class="photo resume-photo">
            <img src="${esc(DATA.owner.avatar)}" alt="Pixel-art portrait of ${esc(DATA.owner.name)}" width="300" height="300">
          </div>
        </div>
        <div class="full-content">
          <h2>Work experience</h2>
          ${experience}
          <h2>Skills</h2>
          <div class="skills-grid">${skills}</div>
          <h2>Education</h2>
          ${education}
          ${languagesSection}
          ${interestsSection}
        </div>
      </section>`;
  }

  function pageContact() {
    const c = DATA.contact;
    const items = c.links
      .map(
        (link) => `
        <li>
          <a href="${esc(link.href)}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>
            <span class="contact-icon" aria-hidden="true">${ICONS[link.icon] || ""}</span>
            <span><span class="contact-label">${esc(link.label)}</span> — <span class="contact-value">${esc(link.value)}</span></span>
          </a>
        </li>`
      )
      .join("");
    return `
      <section class="contact">
        <h1>Contact</h1>
        <p class="prose contact-intro">${fill(c.intro)}</p>
        <ul class="contact-list">${items}</ul>
      </section>`;
  }

  function pageNotFound() {
    return `
      <section class="not-found">
        <h1 class="http-404">404</h1>
        <p>This page went wandering. <a class="text-link" href="#/">Head back home</a>.</p>
      </section>`;
  }

  function routeHtml(path) {
    switch (path) {
      case "/":
        return pageAbout();
      case "/game-projects":
        return pageProjects("games");
      case "/other-projects":
        return pageProjects("other");
      case "/resume":
        return pageResume();
      case "/contact":
        return pageContact();
      default:
        return pageNotFound();
    }
  }

  function titleFor(path) {
    const name = DATA.owner.name;
    switch (path) {
      case "/":
        return `${name} — ${DATA.owner.role}`;
      case "/game-projects":
        return `${DATA.games.title} — ${name}`;
      case "/other-projects":
        return `${DATA.other.title} — ${name}`;
      case "/resume":
        return `Resume — ${name}`;
      case "/contact":
        return `Contact — ${name}`;
      default:
        return `Page not found — ${name}`;
    }
  }

  /* ------------------------------ routing ------------------------------ */

  function parsePath() {
    let hash = "";
    try {
      hash = decodeURIComponent(location.hash.replace(/^#/, ""));
    } catch (err) {
      hash = location.hash.replace(/^#/, "");
    }
    hash = hash.split("?")[0];
    if (!hash || hash === "/") return "/";
    if (!hash.startsWith("/")) hash = "/" + hash;
    return hash.replace(/\/+$/, "") || "/";
  }

  function setActiveNav(path) {
    navLinks.forEach((link) => {
      const active = link.dataset.route === path;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function showRoute(initial) {
    const path = parsePath();
    if (path === currentPath) return;

    const hadPrevious = currentPath !== null;
    currentPath = path;

    closeModal(true);
    setActiveNav(path);
    document.title = titleFor(path);

    const token = ++navToken;
    window.clearTimeout(leaveTimer);

    const mount = () => {
      if (token !== navToken) return;
      const view = document.createElement("div");
      view.className = "view" + (hadPrevious ? " is-entering" : "");
      view.innerHTML = routeHtml(path);
      mainEl.replaceChildren(view);
      window.scrollTo(0, 0);
      if (hadPrevious) {
        // Double rAF so the entering state paints once before transitioning in.
        requestAnimationFrame(() => requestAnimationFrame(() => view.classList.remove("is-entering")));
      }
    };

    const oldView = mainEl.querySelector(".view");
    if (hadPrevious && !initial && oldView) {
      oldView.classList.add("is-leaving");
      leaveTimer = window.setTimeout(mount, 140);
    } else {
      mount();
    }
  }

  /* ------------------------------ dialog ------------------------------ */

  function lockScroll(lock) {
    if (lock) {
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = scrollbar > 0 ? `${scrollbar}px` : "";
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
      document.body.style.paddingRight = "";
    }
  }

  function openProject(id) {
    const project = allProjects().find((p) => p.id === id);
    if (!project) return;
    const section = DATA.games.projects.includes(project) ? DATA.games : DATA.other;
    const placeholderNote = section.placeholderNote
      ? `<div class="notice yellow dialog-placeholder">${esc(section.placeholderNote)}</div>`
      : "";

    const previousFocus = document.activeElement;
    lastFocused = previousFocus;

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" style="background-color:${esc(project.accent)}">
        <h2 class="dialog-title" id="dialog-title">${esc(project.name)}</h2>
        <button class="dialog-close" type="button" data-modal-close aria-label="Close dialog">${ICONS.close}</button>
        <div class="dialog-content">
          ${project.meta ? `<div class="dialog-meta">${esc(project.meta)}</div>` : ""}
          ${placeholderNote}
          ${fill(project.html, project)}
          <div class="dialog-bottom">
            <button class="dialog-close-button" type="button" data-modal-close>Close</button>
          </div>
        </div>
      </div>`;

    modalRoot.replaceChildren(overlay);
    lockScroll(true);
    modalOpen = true;
    modalSeq += 1;

    overlay.scrollTop = 0;
    const closeButton = overlay.querySelector(".dialog-close");
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function closeModal(immediate = false) {
    if (!modalOpen) {
      if (immediate) modalRoot.replaceChildren();
      return;
    }
    modalOpen = false;
    const token = ++modalSeq;
    lockScroll(false);

    const overlay = modalRoot.querySelector(".modal-overlay");
    const finish = () => {
      if (token !== modalSeq) return;
      modalRoot.replaceChildren();
      if (lastFocused && document.contains(lastFocused)) {
        lastFocused.focus({ preventScroll: true });
      }
      lastFocused = null;
    };

    if (immediate || !overlay) {
      finish();
      return;
    }
    overlay.classList.add("is-closing");
    window.setTimeout(finish, 170);
  }

  function trapFocus(event) {
    const dialog = modalRoot.querySelector(".dialog");
    if (!dialog) return;
    const focusable = Array.from(
      dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.hasAttribute("disabled") && el.getClientRects().length > 0);

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !dialog.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------ chrome & events ------------------------------ */

  function buildChrome() {
    const o = DATA.owner;
    const left = document.getElementById("footer-left");
    const right = document.getElementById("footer-right");
    if (left) {
      left.innerHTML = o.repoUrl
        ? `<a href="${esc(o.repoUrl)}" target="_blank" rel="noopener noreferrer">Portfolio</a> by ${esc(o.name)}`
        : `Portfolio by ${esc(o.name)}`;
    }
    if (right) {
      right.innerHTML = `Reach me at <a href="mailto:${esc(o.email)}">${esc(o.email)}</a> or <a href="#/contact">through here</a>`;
    }
  }

  function bindEvents() {
    window.addEventListener("hashchange", () => showRoute(false));

    mainEl.addEventListener("click", (event) => {
      const card = event.target.closest("[data-project]");
      if (card) {
        openProject(card.dataset.project);
        return;
      }
      const printButton = event.target.closest('[data-action="print"]');
      if (printButton) window.print();
    });

    modalRoot.addEventListener("click", (event) => {
      if (event.target.closest("[data-modal-close]")) {
        closeModal();
        return;
      }
      if (event.target.classList && event.target.classList.contains("modal-overlay")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!modalOpen) return;
      if (event.key === "Escape" || event.key === "Esc") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "Tab") {
        trapFocus(event);
      }
    });
  }

  function init() {
    buildChrome();
    bindEvents();
    showRoute(true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
