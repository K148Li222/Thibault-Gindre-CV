(function () {
  const STORAGE_LANG = "tg_cv_lang_v7";
  const STORAGE_THEME = "tg_cv_theme_v7";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarsePointer = () =>
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  const state = {
    lang: localStorage.getItem(STORAGE_LANG) || "en",
    theme: localStorage.getItem(STORAGE_THEME) || "dark",
    cadModel: "dlr_car",
    cadParam1: 48,
    cadParam2: 52,
    cadWireframe: false,
    expFilter: "all",
    projectFilter: "all",
    skillFilter: "all",
    skillSearch: "",
    openProjects: new Set([0, 3])
  };

  if (!window.CV_DATA[state.lang]) state.lang = "en";

  const $ = (id) => document.getElementById(id);

  let ambient3D = null;
  let cad3D = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ========================================================================
     Sliding Pill Segmented Control Thumb
     ======================================================================== */
  function positionThumb(container) {
    if (!container) return;
    const thumb = container.querySelector(".aui-segmented-thumb");
    const active = container.querySelector(".aui-seg-btn.active");
    if (!thumb || !active) return;

    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    const x = aRect.left - cRect.left;
    const y = aRect.top - cRect.top;

    thumb.style.width = `${aRect.width}px`;
    thumb.style.height = `${aRect.height}px`;
    thumb.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
  }

  function refreshAllThumbs() {
    document.querySelectorAll(".aui-segmented").forEach(positionThumb);
  }

  /* ========================================================================
     Card Mouse Spotlight & Global Background Pointer Glow
     ======================================================================== */
  function bindSpotlights() {
    document.querySelectorAll("[data-spotlight]").forEach((el) => {
      if (el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initGlobalPointerGlow() {
    const glow = $("cursorGlow");
    if (!glow || isCoarsePointer()) return;
    let visible = false;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!visible) {
          glow.classList.add("visible");
          visible = true;
        }
        glow.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
      },
      { passive: true }
    );
  }

  /* ========================================================================
     Spring-Damped 3D Physical Card Tilt Engine ([data-tilt3d])
     ======================================================================== */
  function bindTilt3D() {
    if (isCoarsePointer() || prefersReducedMotion()) return;
    document.querySelectorAll("[data-tilt3d]").forEach((el) => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = "1";
      const maxDeg = Number(el.dataset.tiltMax) || 5.5;
      let curRx = 0;
      let curRy = 0;
      let tgtRx = 0;
      let tgtRy = 0;
      let raf = null;

      const tick = () => {
        curRx += (tgtRx - curRx) * 0.16;
        curRy += (tgtRy - curRy) * 0.16;
        el.style.setProperty("--rx", `${curRx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${curRy.toFixed(2)}deg`);
        if (Math.abs(tgtRx - curRx) > 0.03 || Math.abs(tgtRy - curRy) > 0.03) {
          raf = requestAnimationFrame(tick);
        } else {
          el.style.setProperty("--rx", `${tgtRx.toFixed(2)}deg`);
          el.style.setProperty("--ry", `${tgtRy.toFixed(2)}deg`);
          raf = null;
        }
      };

      const wake = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };

      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        tgtRx = -ny * maxDeg * 2;
        tgtRy = nx * maxDeg * 2;
        wake();
      });

      el.addEventListener("pointerleave", () => {
        tgtRx = 0;
        tgtRy = 0;
        wake();
      });
    });
  }

  /* ========================================================================
     Magnetic Tactile CTA Buttons ([data-magnetic])
     ======================================================================== */
  function bindMagneticButtons() {
    if (isCoarsePointer() || prefersReducedMotion()) return;
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      if (btn.dataset.magBound) return;
      btn.dataset.magBound = "1";
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.setProperty("--mx", `${Math.max(-5, Math.min(5, dx)).toFixed(1)}px`);
        btn.style.setProperty("--my", `${Math.max(-4, Math.min(4, dy)).toFixed(1)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
  }

  /* ========================================================================
     Animated Numeric Counter Roll-Up on KPI Metrics
     ======================================================================== */
  function animateMetricCounters() {
    if (prefersReducedMotion()) return;
    document.querySelectorAll(".metric-value[data-raw]").forEach((el) => {
      const raw = el.dataset.raw;
      const matches = [...raw.matchAll(/\d+(?:[.,\s]\d+)*/g)];
      if (!matches.length) return;

      const parsed = matches.map((m) => {
        const str = m[0];
        const sep = str.includes(",") ? "," : str.includes(".") ? "." : str.includes(" ") ? " " : "";
        const num = parseInt(str.replace(/[.,\s]/g, ""), 10);
        return { str, sep, num, index: m.index, len: str.length };
      });

      const start = performance.now();
      const duration = 760;

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        let out = "";
        let cursor = 0;
        parsed.forEach((p) => {
          out += raw.slice(cursor, p.index);
          const val = Math.round(p.num * ease);
          let formatted = String(val);
          if (p.sep && val >= 1000) {
            formatted = formatted.replace(/\B(?=(\d{3})+(?!\d))/g, p.sep);
          }
          out += formatted;
          cursor = p.index + p.len;
        });
        out += raw.slice(cursor);
        el.textContent = out;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
    });
  }

  /* ========================================================================
     Scroll Reveal + Progress Hairline + Laser Timeline + Nav Spy
     ======================================================================== */
  let revealObserver = null;

  function initScrollReveal() {
    if (revealObserver) revealObserver.disconnect();
    const targets = document.querySelectorAll(".aui-reveal");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      targets.forEach((t) => t.classList.add("in-view"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            entry.target.querySelectorAll(".lang-fill[data-pct]").forEach((bar) => {
              bar.style.width = `${bar.dataset.pct}%`;
            });
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min((idx % 4) * 50, 170)}ms`;
      revealObserver.observe(el);
    });
  }

  function initScrollTracking() {
    const bar = $("scrollProgressBar");
    const laser = $("timelineLaserFill");
    const expSection = $("experience");

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (bar) bar.style.width = `${pct}%`;

      if (laser && expSection) {
        const rect = expSection.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0.12, (vh * 0.68 - rect.top) / Math.max(200, rect.height)));
        laser.style.height = `${(progress * 100).toFixed(1)}%`;
      }

      // Active navigation link spy
      const links = document.querySelectorAll("#navLinks a");
      let activeHref = "";
      links.forEach((a) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target && target.getBoundingClientRect().top <= 160) {
          activeHref = a.getAttribute("href");
        }
      });
      links.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === activeHref);
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ========================================================================
     Circular Clip-Path Ripple Theme Transition (Dark <-> Light)
     ======================================================================== */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_THEME, state.theme);
    if (ambient3D) ambient3D.refreshTheme();
    if (cad3D) cad3D.refreshTheme();
  }

  function toggleThemeWithRipple(e) {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    if (!document.startViewTransition || prefersReducedMotion()) {
      applyTheme(nextTheme);
      return;
    }

    const btn = $("themeToggle");
    const rect = btn ? btn.getBoundingClientRect() : null;
    const x = e && typeof e.clientX === "number" && e.clientX > 0 ? e.clientX : rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = e && typeof e.clientY === "number" && e.clientY > 0 ? e.clientY : rect ? rect.top + rect.height / 2 : 32;
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      applyTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 560,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(() => {});
  }

  /* ========================================================================
     3D Perspective Cascade Language Switch (EN / FR / DE)
     ======================================================================== */
  function switchLanguageWith3D(newLang) {
    if (newLang === state.lang || !window.CV_DATA[newLang]) return;
    state.lang = newLang;
    localStorage.setItem(STORAGE_LANG, state.lang);

    const main = $("top");
    if (!main || prefersReducedMotion()) {
      renderAll();
      return;
    }
    main.classList.add("lang-transition-out");
    setTimeout(() => {
      renderAll();
      requestAnimationFrame(() => {
        main.classList.remove("lang-transition-out");
      });
    }, 170);
  }

  /* ========================================================================
     Segmented Control Helper
     ======================================================================== */
  function renderSegmented(containerId, items, activeId, onSelect) {
    const container = $(containerId);
    if (!container) return;
    container.innerHTML =
      `<span class="aui-segmented-thumb" aria-hidden="true"></span>` +
      items
        .map(
          (item) =>
            `<button class="aui-seg-btn ${item.id === activeId ? "active" : ""}" data-id="${escapeHtml(item.id)}" type="button" role="tab" aria-selected="${item.id === activeId}">${escapeHtml(item.label)}</button>`
        )
        .join("");

    container.querySelectorAll(".aui-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        onSelect(btn.dataset.id);
      });
    });

    requestAnimationFrame(() => positionThumb(container));
  }

  /* ========================================================================
     Interactive 3D Parametric CAD Studio Renderer
     ======================================================================== */
  function renderCadStudio(d) {
    const cs = d.cadStudio;
    if (!cs) return;

    $("cadKicker").textContent = cs.kicker;
    $("cadTitle").textContent = cs.title;
    $("cadSubtitle").textContent = cs.subtitle;
    $("cadSweepBtn").textContent = cs.sweepBtn;
    $("cadWireframeBtn").textContent = cs.wireframeBtn;
    $("cadResetBtn").textContent = cs.resetViewBtn;
    $("cadDragHint").textContent = cs.dragHint;

    const tabs = cs.models.map((m) => ({ id: m.id, label: m.tabLabel }));
    renderSegmented("cadModelTabs", tabs, state.cadModel, (id) => {
      state.cadModel = id;
      if (cad3D) cad3D.setModel(id);
      renderCadStudio(window.CV_DATA[state.lang]);
    });

    const active = cs.models.find((m) => m.id === state.cadModel) || cs.models[0];
    $("cadModelBadge").textContent = active.badge;
    $("cadStatusPill").querySelector(".cad-status-text").textContent = active.status;
    $("cadCaption").textContent = active.caption;
    $("cadParam1Label").textContent = active.param1Label;
    $("cadParam2Label").textContent = active.param2Label;
    $("cadParam1").value = state.cadParam1;
    $("cadParam2").value = state.cadParam2;
    $("cadParam1Val").textContent = `${state.cadParam1}%`;
    $("cadParam2Val").textContent = `${state.cadParam2}%`;
    $("cadWireframeBtn").classList.toggle("active", state.cadWireframe);

    $("cadHudMetrics").innerHTML = active.hudLabels
      .map(
        (h) => `
      <span class="cad-hud-chip">
        <span class="cad-hud-chip-key">${escapeHtml(h.key)}:</span>
        <span class="cad-hud-chip-val">${escapeHtml(h.val)}</span>
      </span>`
      )
      .join("");
  }

  /* ========================================================================
     Section Renderers with 3D Tilt & Staggered Morph Entrance
     ======================================================================== */
  function renderExperiences(d, animateDeck = false) {
    renderSegmented("expFilters", d.expFilters, state.expFilter, (id) => {
      state.expFilter = id;
      renderExperiences(window.CV_DATA[state.lang], true);
    });

    const filtered = d.experiences.filter(
      (e) => state.expFilter === "all" || e.categories.includes(state.expFilter)
    );

    $("experienceList").innerHTML = filtered
      .map(
        (e, i) => `
      <div class="exp-card-wrap">
        <span class="exp-node-dot no-print" aria-hidden="true"></span>
        <article class="aui-card aui-card-hover ${animateDeck ? "aui-card-enter" : "aui-reveal in-view"}" style="--stagger-i:${i}" data-spotlight data-tilt3d data-tilt-max="3.2">
          <div class="exp-card-top">
            <div>
              <div class="exp-org-row">
                <h3 class="exp-role">${escapeHtml(e.role)}</h3>
                <span class="exp-sector">${escapeHtml(e.sector)}</span>
              </div>
              <p class="exp-org">${escapeHtml(e.company)}</p>
            </div>
            <div class="exp-meta">
              <span class="date-chip">${escapeHtml(e.period)}</span>
              <span class="loc-text">${escapeHtml(e.location)}</span>
            </div>
          </div>
          <ul class="bullet-list">
            ${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${e.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>
      </div>`
      )
      .join("");

    bindSpotlights();
    bindTilt3D();
  }

  function renderEducation(d) {
    $("educationList").innerHTML = d.education
      .map(
        (ed) => `
      <article class="aui-card aui-card-hover aui-reveal ${ed.compact ? "edu-card-full edu-card-compact" : ""}" data-spotlight data-tilt3d data-tilt-max="${ed.compact ? 2.5 : 4.5}">
        <div class="edu-head">
          <div>
            <h3 class="edu-school">${escapeHtml(ed.school)}</h3>
            <p class="edu-degree">${escapeHtml(ed.degree)}</p>
          </div>
          <div class="exp-meta">
            <span class="date-chip">${escapeHtml(ed.period)}</span>
            <span class="loc-text">${escapeHtml(ed.location)}</span>
          </div>
        </div>
        <p class="edu-summary">${escapeHtml(ed.summary)}</p>
        ${
          ed.courses.length
            ? `<div class="course-chips">${ed.courses.map((c) => `<span class="course-chip">${escapeHtml(c)}</span>`).join("")}</div>`
            : ""
        }
      </article>`
      )
      .join("");
  }

  function renderProjects(d, animateDeck = false) {
    renderSegmented("projectFilters", d.projectFilters, state.projectFilter, (id) => {
      state.projectFilter = id;
      renderProjects(window.CV_DATA[state.lang], true);
    });

    const indexed = d.projects
      .map((p, idx) => ({ ...p, _idx: idx }))
      .filter((p) => state.projectFilter === "all" || p.category === state.projectFilter);

    $("projectsList").innerHTML = indexed
      .map((p, i) => {
        const isOpen = state.openProjects.has(p._idx);
        return `
      <article class="aui-card aui-card-hover project-card ${isOpen ? "open" : ""} ${animateDeck ? "aui-card-enter" : ""}" style="--stagger-i:${i}" data-spotlight data-tilt3d data-tilt-max="4" data-pidx="${p._idx}">
        <button class="project-trigger" type="button" aria-expanded="${isOpen}">
          <div>
            <div class="project-kicker-row">
              <span class="project-cat-badge">${escapeHtml(p.categoryLabel)}</span>
              <span class="project-date">${escapeHtml(p.period)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-sub">${escapeHtml(p.subtitle)}</p>
          </div>
          <span class="accordion-chevron" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </span>
        </button>
        <div class="accordion-body">
          <div class="accordion-inner">
            <div class="accordion-content">
              <ul class="bullet-list">
                ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
              <div class="tag-row">
                ${p.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </article>`;
      })
      .join("");

    document.querySelectorAll(".project-card").forEach((card) => {
      const btn = card.querySelector(".project-trigger");
      const pidx = Number(card.dataset.pidx);
      btn.addEventListener("click", () => {
        const nowOpen = card.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(nowOpen));
        if (nowOpen) state.openProjects.add(pidx);
        else state.openProjects.delete(pidx);
      });
    });

    bindSpotlights();
    bindTilt3D();
  }

  function renderLeadershipAndAwards(d) {
    $("awardsList").innerHTML = d.awards
      .map(
        (a) => `
      <article class="aui-card aui-card-hover mini-card aui-reveal" data-spotlight data-tilt3d data-tilt-max="5">
        <div class="mini-card-head">
          <div>
            <h4 class="mini-title">${escapeHtml(a.title)}</h4>
            <span class="project-date">${escapeHtml(a.period)}</span>
          </div>
          <span class="rank-pill">${escapeHtml(a.rank)}</span>
        </div>
        <ul class="bullet-list">
          ${a.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");

    $("leadershipList").innerHTML = d.leadership
      .map(
        (l) => `
      <article class="aui-card aui-card-hover mini-card aui-reveal" data-spotlight data-tilt3d data-tilt-max="5">
        <div class="mini-card-head">
          <div>
            <h4 class="mini-title">${escapeHtml(l.org)}</h4>
            <p class="mini-sub">${escapeHtml(l.role)}</p>
          </div>
          <span class="date-chip">${escapeHtml(l.period)}</span>
        </div>
        <ul class="bullet-list">
          ${l.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderSkills(d, animateDeck = false) {
    renderSegmented("skillFilters", d.skillFilters, state.skillFilter, (id) => {
      state.skillFilter = id;
      renderSkills(window.CV_DATA[state.lang], true);
    });

    const q = state.skillSearch.trim().toLowerCase();
    const groups = d.skillGroups
      .filter((g) => state.skillFilter === "all" || g.id === state.skillFilter)
      .map((g) => ({
        ...g,
        items: g.items.filter((it) => !q || it.name.toLowerCase().includes(q) || g.title.toLowerCase().includes(q))
      }))
      .filter((g) => g.items.length > 0);

    $("skillsGrid").innerHTML = groups.length
      ? groups
          .map(
            (g, i) => `
        <article class="aui-card aui-card-hover ${animateDeck ? "aui-card-enter" : ""}" style="--stagger-i:${i}" data-spotlight data-tilt3d data-tilt-max="4.5">
          <div class="skill-group-head">
            <h3 class="skill-group-title">${escapeHtml(g.title)}</h3>
            <span class="skill-count">${g.items.length}</span>
          </div>
          <div class="skill-pills">
            ${g.items
              .map(
                (it) =>
                  `<span class="skill-pill ${it.core ? "skill-pill-core" : ""}"><span class="skill-dot"></span>${escapeHtml(it.name)}</span>`
              )
              .join("")}
          </div>
        </article>`
          )
          .join("")
      : `<div class="aui-card"><p class="section-sub">No matching skill found for "${escapeHtml(state.skillSearch)}".</p></div>`;

    bindSpotlights();
    bindTilt3D();
  }

  function renderLanguagesAndCredentials(d) {
    $("languagesList").innerHTML = d.languages
      .map(
        (l) => `
      <div class="lang-row">
        <div class="lang-row-head">
          <span class="lang-name">${escapeHtml(l.name)}</span>
          <span class="lang-level">${escapeHtml(l.level)}</span>
        </div>
        <div class="lang-track">
          <div class="lang-fill" data-pct="${l.pct}" style="width:${l.pct}%"></div>
        </div>
      </div>`
      )
      .join("");

    $("certificationsList").innerHTML = d.certifications
      .map(
        (c) => `
      <li class="cert-item">
        <span class="cert-check" aria-hidden="true">&#10003;</span>
        <span>${escapeHtml(c)}</span>
      </li>`
      )
      .join("");

    $("interestsList").innerHTML = `
      <div>
        <span class="interest-group-label">${escapeHtml(d.interests.domainsLabel)}</span>
        <div class="tag-row">
          ${d.interests.domains.map((i) => `<span class="tag-chip">${escapeHtml(i)}</span>`).join("")}
        </div>
      </div>
      <div>
        <span class="interest-group-label">${escapeHtml(d.interests.sportsLabel)}</span>
        <div class="tag-row">
          ${d.interests.sports.map((i) => `<span class="tag-chip">${escapeHtml(i)}</span>`).join("")}
        </div>
      </div>`;
  }

  function renderAll() {
    const d = window.CV_DATA[state.lang];
    document.documentElement.lang = state.lang;

    $("brandSub").textContent = d.brandSub;
    $("navLinks").innerHTML = d.nav
      .map((n) => `<a href="${n.href}">${escapeHtml(n.label)}</a>`)
      .join("");

    // Language switcher state
    document.querySelectorAll("#langSegmented .aui-seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    requestAnimationFrame(() => positionThumb($("langSegmented")));

    // Hero
    $("badgeAvailability").querySelector(".pill-text").textContent = d.hero.availability;
    $("badgePermit").textContent = d.hero.permit;
    $("heroTitle").textContent = d.hero.title;
    $("heroLocation").textContent = d.hero.location;
    $("heroSummary").textContent = d.hero.summary;

    const dlBtn = $("downloadPdfBtn");
    dlBtn.href = d.hero.pdfFile;
    dlBtn.querySelector(".btn-label").textContent = d.hero.pdfLabel;

    const dlFullBtn = $("downloadFullPdfBtn");
    dlFullBtn.href = d.hero.fullPdfFile;
    dlFullBtn.querySelector(".btn-label").textContent = d.hero.fullPdfLabel;

    $("emailBtn").textContent = d.hero.emailLabel;
    $("linkedinBtn").textContent = d.hero.linkedinLabel;
    $("printBtn").textContent = d.hero.printLabel;

    // 3D KPI Metrics bar
    $("quickFacts").innerHTML = d.quickFacts
      .map(
        (q) => `
      <div class="metric-tile" data-tilt3d data-tilt-max="8">
        <span class="metric-value" data-raw="${escapeHtml(q.value)}">${escapeHtml(q.value)}</span>
        <span class="metric-label">${escapeHtml(q.label)}</span>
      </div>`
      )
      .join("");

    // 3D CAD Studio localized HUD & controls
    renderCadStudio(d);

    // Section titles
    $("experienceTitle").textContent = d.sections.experienceTitle;
    $("experienceSubtitle").textContent = d.sections.experienceSubtitle;
    $("educationTitle").textContent = d.sections.educationTitle;
    $("educationSubtitle").textContent = d.sections.educationSubtitle;
    $("projectsTitle").textContent = d.sections.projectsTitle;
    $("projectsSubtitle").textContent = d.sections.projectsSubtitle;
    $("leadershipTitle").textContent = d.sections.leadershipTitle;
    $("leadershipSubtitle").textContent = d.sections.leadershipSubtitle;
    $("awardsHeading").textContent = d.sections.awardsHeading;
    $("volunteeringHeading").textContent = d.sections.volunteeringHeading;
    $("skillsTitle").textContent = d.sections.skillsTitle;
    $("skillsSubtitle").textContent = d.sections.skillsSubtitle;
    $("skillSearch").placeholder = d.sections.skillSearchPlaceholder;
    $("languagesTitle").textContent = d.sections.languagesTitle;
    $("langCardTitle").textContent = d.sections.langCardTitle;
    $("certCardTitle").textContent = d.sections.certCardTitle;
    $("interestsCardTitle").textContent = d.sections.interestsCardTitle;

    // Render all sections
    renderExperiences(d, false);
    renderEducation(d);
    renderProjects(d, false);
    renderLeadershipAndAwards(d);
    renderSkills(d, false);
    renderLanguagesAndCredentials(d);

    // Contact CTA
    $("contactCard").innerHTML = `
      <div>
        <h2>${escapeHtml(d.contact.title)}</h2>
        <p>${escapeHtml(d.contact.body)}</p>
      </div>
      <div class="contact-cta-actions no-print">
        <a class="aui-btn aui-btn-primary aui-shimmer" data-magnetic href="mailto:gindre92@gmail.com">${escapeHtml(d.contact.primaryBtn)}</a>
        <a class="aui-btn aui-btn-outline" data-magnetic href="https://www.linkedin.com/in/thibault-gindre/" target="_blank" rel="noopener noreferrer">${escapeHtml(d.contact.secondaryBtn)}</a>
        <a class="aui-btn aui-btn-secondary" data-magnetic href="${escapeHtml(d.hero.pdfFile)}" download>${escapeHtml(d.contact.cvBtn)}</a>
      </div>`;

    bindSpotlights();
    bindTilt3D();
    bindMagneticButtons();
    initScrollReveal();
    animateMetricCounters();
    requestAnimationFrame(refreshAllThumbs);
  }

  function initCadControls() {
    if (window.TG_ENGINE_3D) {
      ambient3D = window.TG_ENGINE_3D.initAmbientBackground3D("bgCanvas3d");
      cad3D = window.TG_ENGINE_3D.initCADViewport("cadViewport", {
        onParamsSync: (p1, p2) => {
          state.cadParam1 = p1;
          state.cadParam2 = p2;
          const r1 = $("cadParam1");
          const r2 = $("cadParam2");
          if (r1) r1.value = p1;
          if (r2) r2.value = p2;
          const v1 = $("cadParam1Val");
          const v2 = $("cadParam2Val");
          if (v1) v1.textContent = `${p1}%`;
          if (v2) v2.textContent = `${p2}%`;
        }
      });
    }

    const r1 = $("cadParam1");
    const r2 = $("cadParam2");
    if (r1) {
      r1.addEventListener("input", () => {
        state.cadParam1 = Number(r1.value);
        $("cadParam1Val").textContent = `${state.cadParam1}%`;
        if (cad3D) cad3D.setParams(state.cadParam1, state.cadParam2);
      });
    }
    if (r2) {
      r2.addEventListener("input", () => {
        state.cadParam2 = Number(r2.value);
        $("cadParam2Val").textContent = `${state.cadParam2}%`;
        if (cad3D) cad3D.setParams(state.cadParam1, state.cadParam2);
      });
    }

    const sweepBtn = $("cadSweepBtn");
    if (sweepBtn) {
      sweepBtn.addEventListener("click", () => {
        if (cad3D) cad3D.triggerSweep();
      });
    }

    const wireBtn = $("cadWireframeBtn");
    if (wireBtn) {
      wireBtn.addEventListener("click", () => {
        if (cad3D) {
          state.cadWireframe = cad3D.toggleWireframe();
          wireBtn.classList.toggle("active", state.cadWireframe);
        }
      });
    }

    const resetBtn = $("cadResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.cadWireframe = false;
        if (wireBtn) wireBtn.classList.remove("active");
        if (cad3D) cad3D.resetView();
      });
    }
  }

  function initEvents() {
    document.querySelectorAll("#langSegmented .aui-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchLanguageWith3D(btn.dataset.lang);
      });
    });

    $("themeToggle").addEventListener("click", (e) => {
      toggleThemeWithRipple(e);
    });

    $("printBtn").addEventListener("click", () => window.print());

    $("skillSearch").addEventListener("input", (e) => {
      state.skillSearch = e.target.value;
      renderSkills(window.CV_DATA[state.lang], false);
    });

    window.addEventListener("resize", () => requestAnimationFrame(refreshAllThumbs));
  }

  applyTheme(state.theme);
  initEvents();
  initGlobalPointerGlow();
  initCadControls();
  renderAll();
  initScrollTracking();
})();
