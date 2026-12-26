(function () {
  const S = window.SITE;
  let lang = "es";
  try { lang = localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2); } catch (e) {}
  if (lang !== "en") lang = "es";

  // Textos fijos de la página. "es" es el texto que ya está en index.html.
  const EN = {
    kicker: "Universidad Politécnica de Madrid · Baobab AI",
    role: "Associate Professor (Profesor Titular) · Principal Investigator of the IOL group (Industrial Organisation and Logistics) · Co-founder of Baobab AI",
    tagline: "I teach, research and apply optimisation, simulation and artificial intelligence in industry to make better decisions in operations, logistics, energy and supply chains.",
    t_home: "Home", t_pubs: "Publications", t_proj: "Projects", t_team: "Team", t_teach: "Teaching", t_talks: "Talks", t_dl: "Downloads",
    about: "I am an industrial engineer with a PhD from UPM. My work moves between three worlds that feed each other: the classroom, research and industry. What I learn solving real problems with Baobab AI comes back to my courses and research projects, and vice versa.",
    h_research: "Topics I work on",
    f1k: "Teaching", f1t: "Teaching how to decide with models",
    f1: "More than twenty years teaching optimisation, simulation, production management and supply chains at UPM and Universidad Carlos III, from bachelor's to PhD level.",
    f1a: "hours of lectures taught since 2002",
    f1b: "bachelor's, master's and PhD programmes (<span data-stat=\"courses\"></span> different courses)",
    f1c: "own teaching materials: lecture notes, slides, case studies and solved exercises",
    f1d: "teaching videos on YouTube",
    f1l1: "Courses and videos →", f1l2: "Downloads →",
    f2k: "Research", f2t: "Optimisation and AI for complex decisions",
    f2: "Principal Investigator of the IOL group (Industrial Organisation and Logistics). Optimisation, reinforcement learning and simulation applied to energy, logistics and industry.",
    f2a: "publications (ESWA, SoftwareX, CEJOR…)",
    f2b: "PhD theses supervised (<span data-stat=\"thesesDone\"></span> defended, <span id=\"n-phd\"></span> ongoing)",
    f2c: "competitive European and national projects (RFCS, Spanish R&amp;D Plan, CYTED…)",
    f2l1: "Publications →", f2l2: "Projects →", f2l3: "Team →",
    f3k: "Industry", f3t: "From university to real operations",
    f3: "Founder of Baobab AI, a UPM spin-off specialising in <em>Decision AI</em>, and lead of technology-transfer projects with companies and institutions.",
    f3a: "years since I founded the company (2011)",
    f3b: "technology-transfer contracts with Airbus, ISDEFE, ITENE, BP Solar, Baobab AI and others",
    f3c: "software registered in the Spanish Intellectual Property Registry and exclusively licensed to a company",
    f3d: "published software tools (gymfolio, decision-logic-audit, MODESIMFERR)",
    f3l2: "Projects →",
    h_latest: "Latest",
    r1t: "Optimisation", r1: "MILP and metaheuristics for real-world <em>scheduling</em>, routing and logistics.",
    r2t: "Reinforcement learning", r2: "Sequential decisions in hydropower, portfolios and maintenance.",
    r3t: "Simulation", r3: "Discrete-event simulation and simulation-based optimisation.",
    r4t: "Energy and supply chain", r4: "Planning under uncertainty.",
    h_glance: "At a glance",
    g1: "recent publications in ESWA, SoftwareX, CEJOR, Mathematics…",
    g2: "teaching videos on YouTube: Simio, AIMMS, simulation, linear programming",
    g3: "recent research and technology-transfer projects, including SHINE (RFCS) and DIGEST (AEI)",
    pubs_more: "Full list on <a href=\"https://orcid.org/0000-0001-5774-1430\">ORCID</a>, the <a href=\"https://portalinvestigacion.consorciomadrono.es/authors/18760\">Madroño research portal</a> and my <a href=\"https://cvn.fecyt.es/0000-0001-5774-1430\">CVN</a>.",
    proj_more: "Full list of projects in my <a href=\"https://cvn.fecyt.es/0000-0001-5774-1430\">CVN (PDF)</a>.",
    h_phd: "Ongoing PhD theses",
    join: "<strong>Want to work with me?</strong> If you are interested in a BSc/MSc thesis or a PhD in optimisation, simulation or AI for decision-making, email me at <a href=\"mailto:alvaro.garcia@upm.es\">alvaro.garcia@upm.es</a> with your CV and a short research idea.",
    h_courses: "Current courses (UPM)",
    h_past: "Courses taught previously",
    h_phd_done: "Defended PhD theses",
    h_grants: "Supervised collaboration grants",
    c1: "<em>Production Systems Organisation</em> — BSc in Industrial Technology Engineering, 3rd year",
    c2: "<em>Decision Support Methods I</em> — BSc in Industrial Organisation Engineering",
    h_book: "Book",
    h_yt: "YouTube channel",
    yt: "500+ videos on <a href=\"https://www.youtube.com/@alvaroonyoutube\">@alvaroonyoutube</a>. Most-watched playlists:",
    baobab: "I am a co-founder of <a href=\"https://baobabsoluciones.es/\">Baobab AI</a>, a UPM spin-off developing optimisation and AI solutions for decision-making in logistics, energy, industry and services.",
    b1: "Baobab AI website", b2: "Supply Chain Summit 2025 report (Spanish)",
    upd: "Last updated:"
  };
  const ES = {};
  document.querySelectorAll("[data-i18n]").forEach(el => { ES[el.dataset.i18n] = el.innerHTML; });

  const L = {
    es: { all: "Todas", allm: "Todos", type: "Tipo", topic: "Tema", year: "Periodo", before: "Antes de 2010", kind: "Ámbito", tags: "Etiquetas", tagsShow: "Ver etiquetas", tagsHide: "Ocultar etiquetas", none: "No hay resultados con estos filtros.",
          types: { journal: "Revista", conference: "Congreso", chapter: "Capítulo", book: "Libro" },
          topics: { rl: "Aprendizaje por refuerzo", energy: "Energía", log: "Logística", fin: "Finanzas", meta: "Metaheurísticas", mp: "Programación matemática", teach: "Docencia", sim: "Simulación", sched: "Programación de la producción", health: "Sanidad" },
          kinds: { research: "Investigación", transfer: "Transferencia (Baobab AI)" }, status: { ongoing: "En curso", finished: "Finalizado" },
          talk: { talk: "Ponencia", guest: "Docencia invitada", webinar: "Webinar", podcast: "Podcast", press: "Prensa" },
          open: "Abrir", role: "Papel", more: "Ver" },
    en: { all: "All", allm: "All", type: "Type", topic: "Topic", year: "Period", before: "Before 2010", kind: "Scope", tags: "Tags", tagsShow: "Show tags", tagsHide: "Hide tags", none: "No results for these filters.",
          types: { journal: "Journal", conference: "Conference", chapter: "Chapter", book: "Book" },
          topics: { rl: "Reinforcement learning", energy: "Energy", log: "Logistics", fin: "Finance", meta: "Metaheuristics", mp: "Mathematical programming", teach: "Teaching", sim: "Simulation", sched: "Scheduling", health: "Healthcare" },
          kinds: { research: "Research", transfer: "Technology transfer (Baobab AI)" }, status: { ongoing: "Ongoing", finished: "Finished" },
          talk: { talk: "Talk", guest: "Guest lecture", webinar: "Webinar", podcast: "Podcast", press: "Press" },
          open: "Open", role: "Role", more: "View" }
  };
  const t = v => (v && typeof v === "object") ? (v[lang] || v.es) : (v || "");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = id => document.getElementById(id);

  // ---- Filters
  const state = { pub: { type: "", topics: [], year: "", q: "", open: false }, proj: { kind: "" } };
  function chips(groups, target, onPick) {
    target.innerHTML = groups.map(g => `<div class="grp"><span class="lbl">${g.label}</span>` +
      [["", g.allLabel]].concat(g.options).map(([v, lab]) =>
        `<button class="chip${(Array.isArray(g.current) ? (v ? g.current.includes(v) : !g.current.length) : g.current === v) ? " on" : ""}${(g.dim || []).includes(v) ? " dim" : ""}" data-g="${g.key}" data-v="${v}">${esc(lab)}</button>`).join("") + `</div>`).join("");
    target.querySelectorAll(".chip").forEach(b => b.onclick = () => onPick(b.dataset.g, b.dataset.v));
  }

  // Plegado de filtros: cerrados solo se ven los activos y un botón para desplegar
  function fold(target, open, total, onToggle) {
    const l = L[lang];
    if (!open) target.querySelectorAll(".grp").forEach(g => {
      let any = false;
      g.querySelectorAll(".chip").forEach(b => { const keep = b.classList.contains("on") && b.dataset.v; b.hidden = !keep; any = any || keep; });
      if (!any && target.querySelectorAll(".grp").length > 1) g.hidden = true;
    });
    const tog = document.createElement("button");
    tog.className = "chip toggle";
    tog.textContent = open ? l.tagsHide + " ▴" : `${l.tagsShow} (${total}) ▾`;
    tog.onclick = onToggle;
    const grps = target.querySelectorAll(".grp");
    if (grps.length > 1) { const row = document.createElement("div"); row.className = "grp"; row.appendChild(tog); target.appendChild(row); }
    else grps[0].appendChild(tog);
  }

  function renderPubs() {
    const l = L[lang], st = state.pub;
    const PER = [["2025", 2025, 9999, "2025–"], ["2020", 2020, 2024, "2020–2024"], ["2015", 2015, 2019, "2015–2019"], ["2010", 2010, 2014, "2010–2014"], ["old", 0, 2009, l.before]];
    const inPer = (p, k) => { const r = PER.find(x => x[0] === k); return !r || (p.year >= r[1] && p.year <= r[2]); };
    const usedTypes = [...new Set(S.publications.map(p => p.type))];
    const usedTopics = [...new Set(S.publications.flatMap(p => p.topics))];
    const q = norm(st.q.trim());
    const text = p => norm([p.title, p.authors, p.venue, p.year, L.es.types[p.type], L.en.types[p.type]]
      .concat(p.topics.flatMap(k => [L.es.topics[k], L.en.topics[k]])).join(" "));
    // Publicaciones que cumplen búsqueda, tipo y periodo (los temas se aplican después, todos a la vez)
    const byOthers = S.publications.filter(p => (!q || text(p).includes(q)) && (!st.type || p.type === st.type) && (!st.year || inPer(p, st.year)));
    const dimTopics = usedTopics.filter(k => !st.topics.includes(k) && !byOthers.some(p => st.topics.concat(k).every(x => p.topics.includes(x))));
    chips([
      { key: "type", label: l.type, allLabel: l.all, current: st.type, options: usedTypes.map(k => [k, l.types[k]]) },
      { key: "topics", label: l.topic, allLabel: l.allm, current: st.topics, dim: dimTopics, options: usedTopics.map(k => [k, l.topics[k]]) },
      { key: "year", label: l.year, allLabel: l.allm, current: st.year, options: PER.map(x => [x[0], x[3]]) }
    ], $("pub-filters"), (g, v) => {
      if (g === "topics") st.topics = !v ? [] : st.topics.includes(v) ? st.topics.filter(x => x !== v) : st.topics.concat(v);
      else st[g] = v;
      renderPubs();
    });
    fold($("pub-filters"), st.open, usedTypes.length + usedTopics.length + PER.length, () => { st.open = !st.open; renderPubs(); });
    const list = byOthers.filter(p => st.topics.every(k => p.topics.includes(k)))
      .sort((a, b) => b.year - a.year || (b.jcr ? 1 : 0) - (a.jcr ? 1 : 0));
    $("pub-list").innerHTML = list.length ? list.map(p => `<li><div class="yr">${p.year}</div><div>
        ${p.url ? `<a class="t" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : `<span class="t">${esc(p.title)}</span>`}
        <div class="meta">${[p.authors, p.venue].filter(Boolean).map(esc).join(" · ")}</div>
        <span class="tag type">${l.types[p.type]}</span>${p.jcr ? `<span class="tag jcr">JCR</span>` : ""}${p.topics.map(k => `<span class="tag">${l.topics[k]}</span>`).join("")}
      </div></li>`).join("") : `<li class="empty">${l.none}</li>`;
    $("n-pubs").textContent = S.publications.length;
    const setN = (id, v) => { const e = $(id); if (e) e.textContent = v; };
    setN("n-phd", S.students.length);
    const ST = S.stats || {};
    const calc = { companyYears: ST.companyFounded ? new Date().getFullYear() - ST.companyFounded : "",
                   theses: (+ST.thesesDone || 0) + S.students.length,
                   hours: ST.hours ? String(ST.hours).replace(/\B(?=(\d{3})+$)/g, lang === "en" ? "," : ".") + "+" : "" };
    document.querySelectorAll("[data-stat]").forEach(e => { const k = e.dataset.stat; e.textContent = calc[k] != null ? calc[k] : (ST[k] != null ? ST[k] : ""); });
  }

  function renderProjects() {
    const l = L[lang], st = state.proj;
    chips([{ key: "kind", label: l.kind, allLabel: l.allm, current: st.kind,
             options: ["research", "transfer"].map(k => [k, l.kinds[k]]) }],
      $("proj-filters"), (g, v) => { st[g] = v; renderProjects(); });
    const list = S.projects.filter(p => !st.kind || p.kind === st.kind);
    $("proj-list").innerHTML = list.map(p => `<div class="card proj">
      <span class="badge ${p.kind}">${l.kinds[p.kind]}</span><span class="badge ${p.status}">${l.status[p.status]}</span>
      <h3>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(t(p.title))}</a>` : esc(t(p.title))}</h3>
      <div class="funder">${esc(t(p.funder))} · ${p.start}${p.end ? "–" + p.end : ""}</div>
      <p>${esc(t(p.summary))}</p>
      <p class="role"><strong>${l.role}:</strong> ${esc(t(p.role))}</p></div>`).join("");
    { const e = $("n-proj"); if (e) e.textContent = S.projects.length; }
    $("sw-list").innerHTML = S.software.map(s => `<div class="card sw"><h3>${esc(s.name)}</h3><p>${esc(t(s.desc))}</p>${s.author ? `<p class="by">${lang === "en" ? "Developed by" : "Desarrollado por"} <a href="${esc(s.author.url)}" target="_blank" rel="noopener">${esc(s.author.name)}</a> (LinkedIn ↗)</p>` : ""}
      <div class="links">${s.links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div></div>`).join("");
  }

  function renderRest() {
    const l = L[lang];
    $("students").innerHTML = S.students.map(s => `<div class="person"><div class="avatar">${s.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
      <div><strong>${esc(s.name)}</strong><p>${esc(t(s.text))}</p></div></div>`).join("");
    $("phd-done").innerHTML = (S.phdDone || []).map(s => `<div class="person"><div class="avatar done">${s.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
      <div><strong>${esc(s.name)} <span class="yr-badge">${s.year}</span></strong><p><em>${esc(s.title)}</em>. ${esc(t(s.prog))}.</p></div></div>`).join("");
    $("grants").innerHTML = (S.grants || []).map(g => `<li><strong>${esc(g.name)}</strong> · ${esc(t(g.body))} <span class="when">${esc(g.year)}</span></li>`).join("");
    const crs = S.courses || [];
    const cLi = c => `<li><em>${esc(t(c.name))}</em><div class="meta">${esc(t(c.degree))}${c.uni !== "UPM" ? " · " + esc(c.uni) : ""}${c.years ? " · " + c.years : ""}</div></li>`;
    $("courses-now").innerHTML = crs.filter(c => c.current).map(cLi).join("");
    const LV = lang === "en"
      ? [["g", "Bachelor's degrees (UPM)"], ["m", "Master's degrees (UPM)"], ["d", "PhD programme (UPM)"], ["i", "Industrial Engineering, pre-Bologna plans (UPM)"], ["o", "Other universities"]]
      : [["g", "Grado (UPM)"], ["m", "Máster (UPM)"], ["d", "Doctorado (UPM)"], ["i", "Ingeniero Industrial, planes anteriores (UPM)"], ["o", "Otras universidades"]];
    $("courses-past").innerHTML = LV.map(([k, lab]) => { const xs = crs.filter(c => !c.current && c.level === k); return xs.length ? `<div class="cgrp"><h3>${lab}</h3><ul class="courses">${xs.map(cLi).join("")}</ul></div>` : ""; }).join("");
    $("playlists").innerHTML = S.playlists.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("");
    const fmt = d => d ? new Date(d + "T12:00:00").toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
    const icons = { talk: "◆", guest: "✦", webinar: "▶", podcast: "◉", press: "✎" };
    const talks = S.talks.slice().sort((a, b) => (b.date || "0").localeCompare(a.date || "0"));
    $("talks").innerHTML = talks.map(x => `<div class="card talk">
      <div class="im" style="${x.img ? `background-image:url('${esc(x.img)}')` : ""}">${x.img ? "" : icons[x.type] || "◆"}</div>
      <div class="bd"><span class="tag type">${l.talk[x.type] || x.type}</span>
      <h3>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(t(x.title))}</a>` : esc(t(x.title))}</h3>
      <div class="when">${[fmt(x.date), t(x.place)].filter(Boolean).map(esc).join(" · ")}</div></div></div>`).join("");
    renderDownloads();
    const lat = $("latest");
    if (lat) {
      const tk = talks[0], pb = S.publications.slice().sort((a, b) => b.year - a.year)[0], pj = S.projects.slice().sort((a, b) => b.start - a.start)[0];
      const it = (lab, txt, href) => `<li><span class="tag type">${lab}</span> <a href="${href}">${esc(txt)}</a></li>`;
      lat.innerHTML = [tk && it(lang === "en" ? "Talk" : "Charla", t(tk.title), "#charlas"),
        pb && it(lang === "en" ? "Paper" : "Publicación", pb.title + " (" + pb.year + ")", "#publicaciones"),
        pj && it(lang === "en" ? "Project" : "Proyecto", t(pj.title), "#proyectos")].filter(Boolean).join("");
    }
    $("updated").textContent = t(S.updated);
  }

  // ---- Descargas: buscador + etiquetas (+ apuntes sincronizados desde apuntes-pl)
  const dlState = { q: "", tags: [], open: false };   // varias etiquetas a la vez: se muestran los recursos que tienen todas
  let dlItems = S.downloads.slice();
  if (S.apuntes) fetch(S.apuntes.manifest, { cache: "no-cache" }).then(r => r.ok ? r.json() : []).then(list => {
    const A = S.apuntes, base = A.manifest.replace(/[^/]*$/, "");
    dlItems = list.map(a => ({ name: a.title, kind: "HTML", url: base + a.name,
      tags: A.tags.concat(A.extraTags[a.name] || []) })).concat(S.downloads);
    renderDownloads();
  }).catch(() => {});
  const norm = x => String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function renderDownloads() {
    const l = L[lang];
    const tags = [...new Set(dlItems.flatMap(d => d.tags || []))].sort((a, b) => a.localeCompare(b, "es"));
    const q = norm(dlState.q.trim());
    const hasAll = (d, sel) => sel.every(x => (d.tags || []).includes(x));
    const byText = dlItems.filter(d => !q || norm([t(d.name), d.kind].concat(d.tags || []).join(" ")).includes(q));
    const list = byText.filter(d => hasAll(d, dlState.tags));
    // Etiquetas que, añadidas a la selección actual, no dejarían ningún resultado: se muestran atenuadas
    const dim = tags.filter(x => !dlState.tags.includes(x) && !byText.some(d => hasAll(d, dlState.tags.concat(x))));
    chips([{ key: "tag", label: l.tags, allLabel: l.allm, current: dlState.tags, dim, options: tags.map(x => [x, x]) }],
      $("dl-filters"), (g, v) => {
        dlState.tags = !v ? [] : dlState.tags.includes(v) ? dlState.tags.filter(x => x !== v) : dlState.tags.concat(v);
        renderDownloads();
      });
    fold($("dl-filters"), dlState.open, tags.length, () => { dlState.open = !dlState.open; renderDownloads(); });
    $("downloads").innerHTML = list.length ? list.map(d => `<tr><td>${esc(t(d.name))}<div>${(d.tags || []).map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div></td><td>${esc(d.kind)}</td>
      <td><a href="${esc(d.url)}" target="_blank" rel="noopener">${l.open} ↗</a></td></tr>`).join("") : `<tr><td class="empty">${l.none}</td></tr>`;
  }
  $("dl-q").addEventListener("input", e => { dlState.q = e.target.value; renderDownloads(); });
  $("pub-q").addEventListener("input", e => { state.pub.q = e.target.value; renderPubs(); });

  function applyLang() {
    document.documentElement.lang = lang;
    const dict = lang === "en" ? EN : ES;
    document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (dict[k] != null) el.innerHTML = dict[k]; });
    $("dl-q").placeholder = lang === "en" ? "Search downloads…" : "Buscar en descargas…";
    $("pub-q").placeholder = lang === "en" ? "Search publications: title, author, journal, year…" : "Buscar publicaciones: título, autor, revista, año…";
    document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    renderPubs(); renderProjects(); renderRest();
  }
  document.querySelectorAll(".lang button").forEach(b => b.onclick = () => {
    lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {} applyLang();
  });

  // ---- Tabs (hash-based, no scroll)
  const ids = [...document.querySelectorAll(".panel")].map(p => p.id);
  function show() {
    const id = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : "inicio";
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("on", p.id === id));
    document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    const tabs = $("tabs");
    if (location.hash && window.scrollY > tabs.offsetTop) window.scrollTo({ top: tabs.offsetTop, behavior: "instant" in window ? "instant" : "auto" });
  }
  window.addEventListener("hashchange", show);
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && ids.includes(a.getAttribute("href").slice(1))) {
      e.preventDefault(); history.pushState(null, "", a.getAttribute("href")); show();
      const tabs = $("tabs"); if (window.scrollY > tabs.offsetTop) window.scrollTo(0, tabs.offsetTop);
    }
  });
  window.addEventListener("popstate", show);

  applyLang(); show();
})();
