(function () {
  const DATA = window.CV_DATA;
  const params = new URLSearchParams(window.location.search);
  const initialLang = ["en", "fr", "de"].includes(params.get("lang"))
    ? params.get("lang")
    : localStorage.getItem("tg_cv_lang") || "en";

  const state = {
    lang: initialLang,
    expFilter: "all",
    skillCategory: "all",
    skillQuery: "",
    expandedProjects: new Set(["jungunternehmer"])
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderNav(t) {
    const navLinks = document.getElementById("navLinks");
    navLinks.innerHTML = "";
    const items = [
      ["#profile", t.nav.summary],
      ["#experience", t.nav.experience],
      ["#education", t.nav.education],
      ["#projects", t.nav.projects],
      ["#skills", t.nav.skills],
      ["#contact", t.nav.contact]
    ];
    items.forEach(([href, label]) => {
      const a = el("a", "", label);
      a.href = href;
      navLinks.appendChild(a);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function renderHero(t) {
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;
    document.getElementById("heroName").textContent = DATA.meta.name;
    document.getElementById("badgeAvailability").textContent = t.hero.badgeAvailability;
    document.getElementById("badgePermit").textContent = t.hero.badgePermit;
    document.getElementById("heroTitle").textContent =
      t.hero.titlesByFilter[state.expFilter] || t.hero.titlesByFilter.all;
    document.getElementById("heroLocation").textContent = t.hero.location;
    document.getElementById("heroSummary").textContent = t.hero.summary;

    const dl = document.getElementById("downloadPdfBtn");
    dl.textContent = t.hero.downloadPdf;
    dl.href = DATA.meta.pdfs[state.lang];
    dl.setAttribute("download", `CV_Thibault_GINDRE_${state.lang.toUpperCase()}.pdf`);

    document.getElementById("emailBtn").textContent = t.hero.contactBtn;
    document.getElementById("printBtn").textContent = t.hero.printBtn;

    const qf = document.getElementById("quickFacts");
    qf.innerHTML = "";
    t.hero.quickFacts.forEach((f) => {
      const box = el("div", "fact-box");
      box.appendChild(el("div", "fact-label", f.label));
      box.appendChild(el("div", "fact-value", f.value));
      qf.appendChild(box);
    });
  }

  function renderExperiences(t) {
    document.getElementById("experienceTitle").textContent = t.sections.experienceTitle;
    document.getElementById("experienceSubtitle").textContent = t.sections.experienceSubtitle;

    const filterBox = document.getElementById("expFilters");
    filterBox.innerHTML = "";
    t.filters.forEach((f) => {
      const btn = el("button", `pill ${state.expFilter === f.id ? "active" : ""}`, f.label);
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.expFilter = f.id;
        renderHero(t);
        renderExperiences(t);
      });
      filterBox.appendChild(btn);
    });

    const list = document.getElementById("experienceList");
    list.innerHTML = "";
    const visible = t.experiences.filter(
      (exp) => state.expFilter === "all" || exp.categories.includes(state.expFilter)
    );

    visible.forEach((exp) => {
      const card = el("article", "exp-card");
      const top = el("div", "exp-top");
      const left = el("div");
      left.appendChild(el("div", "exp-role", exp.role));
      left.appendChild(el("div", "exp-org", exp.org));
      top.appendChild(left);
      top.appendChild(el("div", "exp-meta", `${exp.period} | ${exp.location}`));
      card.appendChild(top);

      card.appendChild(el("p", "exp-summary", exp.summary));
      const ul = el("ul", "exp-bullets");
      exp.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
      card.appendChild(ul);

      const tags = el("div", "tag-row");
      exp.tags.forEach((tag) => tags.appendChild(el("span", "tag", tag)));
      card.appendChild(tags);

      list.appendChild(card);
    });
  }

  function renderEducation(t) {
    document.getElementById("educationTitle").textContent = t.sections.educationTitle;
    document.getElementById("educationSubtitle").textContent = t.sections.educationSubtitle;

    const grid = document.getElementById("educationList");
    grid.innerHTML = "";
    t.education.forEach((ed) => {
      const isFoundation = ed.layout === "foundation";
      const card = el("article", `edu-card ${isFoundation ? "edu-card-foundation" : "edu-card-pillar"}`);

      const head = el("div", "edu-head");
      const headMain = el("div");
      if (ed.tag) {
        headMain.appendChild(el("span", "edu-tag", ed.tag));
      }
      headMain.appendChild(el("h3", "", ed.school));
      headMain.appendChild(el("div", "edu-degree", ed.degree));
      head.appendChild(headMain);

      const metaBox = el("div", "edu-meta-box");
      metaBox.appendChild(el("span", "edu-period", ed.period));
      metaBox.appendChild(el("span", "edu-loc", ed.location));
      head.appendChild(metaBox);
      card.appendChild(head);

      const modulesWrap = el("div", "edu-modules");
      (ed.modules || []).forEach((mod) => {
        const group = el("div", "edu-module-group");
        group.appendChild(el("div", "edu-module-title", mod.title));
        const chips = el("div", "edu-chips");
        (mod.items || []).forEach((item) => {
          chips.appendChild(el("span", "edu-chip", item));
        });
        group.appendChild(chips);
        modulesWrap.appendChild(group);
      });
      card.appendChild(modulesWrap);

      grid.appendChild(card);
    });
  }

  function renderProjects(t) {
    document.getElementById("projectsTitle").textContent = t.sections.projectsTitle;
    document.getElementById("projectsSubtitle").textContent = t.sections.projectsSubtitle;

    const grid = document.getElementById("projectsList");
    grid.innerHTML = "";
    t.projects.forEach((proj) => {
      const isExpanded = state.expandedProjects.has(proj.id);
      const card = el("article", `project-card ${isExpanded ? "expanded" : ""}`);

      const content = el("div");
      const top = el("div", "project-top");
      top.appendChild(el("span", "project-badge", proj.badge));
      top.appendChild(el("span", "project-period", proj.period));
      content.appendChild(top);

      content.appendChild(el("h3", "", proj.title));
      content.appendChild(el("div", "project-org", proj.org));
      content.appendChild(el("p", "project-summary", proj.summary));

      const details = el("div", "project-details");
      const blocks = [
        [t.projectLabels.context, proj.context],
        [t.projectLabels.architecture, proj.architecture],
        [t.projectLabels.outcome, proj.outcome]
      ];
      blocks.forEach(([label, text]) => {
        const b = el("div", "detail-block");
        b.appendChild(el("div", "detail-label", label));
        b.appendChild(el("p", "", text));
        details.appendChild(b);
      });

      const toolBlock = el("div", "detail-block");
      toolBlock.appendChild(el("div", "detail-label", t.projectLabels.tools));
      const tagRow = el("div", "tag-row");
      proj.tools.forEach((tool) => tagRow.appendChild(el("span", "tag", tool)));
      toolBlock.appendChild(tagRow);
      details.appendChild(toolBlock);

      content.appendChild(details);
      card.appendChild(content);

      const btn = el(
        "button",
        "toggle-project-btn no-print",
        isExpanded ? t.projectLabels.collapse : t.projectLabels.expand
      );
      btn.type = "button";
      btn.addEventListener("click", () => {
        if (state.expandedProjects.has(proj.id)) {
          state.expandedProjects.delete(proj.id);
        } else {
          state.expandedProjects.add(proj.id);
        }
        renderProjects(t);
      });
      card.appendChild(btn);

      grid.appendChild(card);
    });
  }

  function renderSkills(t) {
    document.getElementById("skillsTitle").textContent = t.sections.skillsTitle;
    document.getElementById("skillsSubtitle").textContent = t.sections.skillsSubtitle;

    const search = document.getElementById("skillSearch");
    search.placeholder = t.skillSearchPlaceholder;

    const filterBox = document.getElementById("skillFilters");
    filterBox.innerHTML = "";
    t.skillCategories.forEach((cat) => {
      const btn = el("button", `pill ${state.skillCategory === cat.id ? "active" : ""}`, cat.label);
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.skillCategory = cat.id;
        renderSkills(t);
      });
      filterBox.appendChild(btn);
    });

    const grid = document.getElementById("skillsGrid");
    grid.innerHTML = "";
    const q = state.skillQuery.trim().toLowerCase();
    const filtered = t.skills.filter((s) => {
      const catOk = state.skillCategory === "all" || s.category === state.skillCategory;
      const qOk = !q || s.name.toLowerCase().includes(q) || s.proof.toLowerCase().includes(q);
      return catOk && qOk;
    });

    filtered.forEach((s) => {
      const item = el("div", "skill-item");
      item.appendChild(el("div", "skill-name", s.name));
      item.appendChild(el("div", "skill-proof", s.proof));
      grid.appendChild(item);
    });
  }

  function renderLanguagesAndCerts(t) {
    document.getElementById("languagesTitle").textContent = t.sections.languagesTitle;

    const langBox = document.getElementById("languagesList");
    langBox.innerHTML = "";
    t.languages.forEach((lg) => {
      const row = el("div", "lang-bar-row");
      const head = el("div", "lang-bar-head");
      head.appendChild(el("span", "lang-bar-name", lg.name));
      head.appendChild(el("span", "lang-bar-level", lg.level));
      row.appendChild(head);
      const track = el("div", "bar-track");
      const fill = el("div", "bar-fill");
      fill.style.width = `${lg.pct}%`;
      track.appendChild(fill);
      row.appendChild(track);
      langBox.appendChild(row);
    });

    const certBox = document.getElementById("certificationsList");
    certBox.innerHTML = "";
    t.certifications.forEach((c) => certBox.appendChild(el("li", "", c)));
  }

  function renderContact(t) {
    document.getElementById("contactTitle").textContent = t.sections.contactTitle;
    document.getElementById("contactSubtitle").textContent = t.sections.contactSubtitle;

    const card = document.getElementById("contactCard");
    card.innerHTML = "";
    card.appendChild(el("h3", "", t.contactCard.readyTitle));
    card.appendChild(el("p", "", t.contactCard.readyText));

    const metaGrid = el("div", "contact-meta-grid");

    const col1 = el("div");
    col1.appendChild(el("div", "contact-meta-label", "Direct Contact"));
    const v1 = el("div", "contact-meta-value");
    const mailA = el("a", "", DATA.meta.email);
    mailA.href = `mailto:${DATA.meta.email}`;
    v1.appendChild(mailA);
    v1.appendChild(document.createTextNode(` | ${DATA.meta.phone}`));
    col1.appendChild(v1);

    const col2 = el("div");
    col2.appendChild(el("div", "contact-meta-label", t.contactCard.addressLabel));
    col2.appendChild(el("div", "contact-meta-value", t.contactCard.addressValue));

    const col3 = el("div");
    col3.appendChild(el("div", "contact-meta-label", t.contactCard.salaryLabel));
    col3.appendChild(el("div", "contact-meta-value", t.contactCard.salaryValue));

    metaGrid.appendChild(col1);
    metaGrid.appendChild(col2);
    metaGrid.appendChild(col3);
    card.appendChild(metaGrid);
  }

  function renderAll() {
    const t = DATA.locales[state.lang] || DATA.locales.en;
    renderNav(t);
    renderHero(t);
    renderExperiences(t);
    renderEducation(t);
    renderProjects(t);
    renderSkills(t);
    renderLanguagesAndCerts(t);
    renderContact(t);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("tg_cv_lang", state.lang);
      renderAll();
    });
  });

  document.getElementById("skillSearch").addEventListener("input", (e) => {
    state.skillQuery = e.target.value;
    renderSkills(DATA.locales[state.lang]);
  });

  document.getElementById("printBtn").addEventListener("click", () => {
    window.print();
  });

  renderAll();
})();
