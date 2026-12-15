/*
  CONTENIDO DE LA WEB
  -------------------
  Para añadir una publicación, un proyecto o una charla, copia una entrada
  de la lista correspondiente, pégala y cambia los datos. No hace falta
  tocar index.html ni app.js.
  Los textos con {es, en} se muestran según el idioma elegido.
*/
window.SITE = {
  updated: { es: "diciembre de 2026", en: "December 2026" },

  publications: [
    { title: "Joint optimization of order batching, batch assignment-sequencing, and picker routing problem under time-window due dates",
      year: 2026, type: "journal", topics: ["log", "meta"], venue: "Expert Systems with Applications", authors: "",
      url: "https://doi.org/10.1016/j.eswa.2026.132871" },
    { title: "A diagnostic framework for auditing decision logic in transformer-based portfolio allocation",
      year: 2026, type: "journal", topics: ["rl", "fin"], venue: "Expert Systems with Applications",
      authors: "Espiga-Fernández F., Ordieres-Meré J., García-Sánchez Á.",
      url: "https://doi.org/10.1016/j.eswa.2026.134157" },
    { title: "gymfolio: A Reinforcement learning environment for Portfolio Optimization in Python",
      year: 2025, type: "journal", topics: ["rl", "fin"], venue: "SoftwareX",
      authors: "Espiga-Fernández F., García-Sánchez Á., Ordieres-Meré J.",
      url: "https://doi.org/10.1016/j.softx.2025.102106" },
    { title: "Deep Reinforcement Learning for Intraday Multireservoir Hydropower Management",
      year: 2025, type: "journal", topics: ["rl", "energy"], venue: "Mathematics",
      authors: "Castro-Freibott R., García-Sánchez Á., Espiga-Fernández F., González-Santander de la Cruz G.",
      url: "https://doi.org/10.3390/math13010151" },
    { title: "Intraday Multireservoir Hydropower Optimization with Alternative Deep Reinforcement Learning Configurations",
      year: 2025, type: "conference", topics: ["rl", "energy"], venue: "Lecture Notes in Computer Science", authors: "",
      url: "https://doi.org/10.1007/978-3-031-78238-1_34" },
    { title: "Particle Swarm Optimization for the Optimal Power Flow in Distribution Networks",
      year: 2025, type: "chapter", topics: ["energy", "meta"], venue: "", authors: "",
      url: "https://doi.org/10.1007/978-3-032-10126-6_41" },
    { title: "Optimizing Maintenance of Energy Supply Systems in City Logistics with Heuristics and Reinforcement Learning",
      year: 2024, type: "journal", topics: ["rl", "log", "energy"], venue: "Mathematics", authors: "",
      url: "https://doi.org/10.3390/math12193140" },
    { title: "A Systematic Approach to Portfolio Optimization: A Comparative Study of Reinforcement Learning Agents, Market Signals, and Investment Horizons",
      year: 2024, type: "journal", topics: ["rl", "fin"], venue: "Algorithms",
      authors: "Espiga-Fernández F., García-Sánchez Á., Ordieres-Meré J.",
      url: "https://doi.org/10.3390/a17120570" },
    { title: "MILP and PSO approaches for solving a hydropower reservoirs intraday economic optimization problem",
      year: 2024, type: "journal", topics: ["energy", "mp", "meta"], venue: "Central European Journal of Operations Research",
      authors: "Castro-Freibott R., García-Castellano Gerbolés C., García-Sánchez Á., Ortega-Mier M.",
      url: "https://doi.org/10.1007/s10100-024-00934-z" },
    { title: "Particle Swarm Optimization for Multireservoir Hydropower Optimization",
      year: 2024, type: "conference", topics: ["energy", "meta"], venue: "ICIEIM", authors: "",
      url: "https://doi.org/10.1007/978-3-031-57996-7_50" },
    { title: "Colección de problemas de programación lineal",
      year: 2022, type: "book", topics: ["mp", "teach"], venue: "UPM Press",
      authors: "Ortega Mier M., García Sánchez Á.",
      url: "https://upmpress.upm.es/2023/02/15/coleccion-de-problemas-de-programacion-lineal/" }
  ],

  projects: [
    { kind: "research", status: "ongoing", start: 2026, end: 2029,
      title: { es: "SHINE — Scaling up Hydrogen-based Industrial technology for carbon-NEutral high temperature gas electric heaters",
               en: "SHINE — Scaling up Hydrogen-based Industrial technology for carbon-NEutral high temperature gas electric heaters" },
      funder: { es: "Research Fund for Coal and Steel (RFCS) · GA 101254434", en: "Research Fund for Coal and Steel (RFCS) · GA 101254434" },
      role: { es: "Coordinación del WP7 (difusión y comunicación) en la UPM; CFD de hidrógeno, modelo de emisiones evitadas e integridad del refractario",
              en: "Coordination of WP7 (dissemination and communication) at UPM; hydrogen CFD, carbon-avoidance model and refractory integrity" },
      summary: { es: "Consorcio coordinado por RINA-CSM (Italia) con Paul Wurth Italia, Stegra, Acciaierie d'Italia y la UPM.",
                 en: "Consortium coordinated by RINA-CSM (Italy) with Paul Wurth Italia, Stegra, Acciaierie d'Italia and UPM." },
      url: "" },
    { kind: "research", status: "ongoing", start: 2023, end: 2027,
      title: { es: "DIGEST — Digitalization as Key Enabler for Asset Management (subproyecto DADIBAS)",
               en: "DIGEST — Digitalization as Key Enabler for Asset Management (DADIBAS subproject)" },
      funder: { es: "Plan Estatal de I+D+i · Agencia Estatal de Investigación · PID2022-137748OB-C31",
                en: "Spanish National R&D Plan · State Research Agency · PID2022-137748OB-C31" },
      role: { es: "Investigador del equipo UPM (IP: Joaquín Ordieres Meré y Miguel Ortega Mier)",
              en: "Researcher, UPM team (PIs: Joaquín Ordieres Meré and Miguel Ortega Mier)" },
      summary: { es: "Integra la descripción de los activos, sus modelos de operación y la gestión de datos para apoyar decisiones de mantenimiento y programación que alarguen su vida útil, con principios de Industria 5.0.",
                 en: "Integrates asset descriptions, operating models and data management to support maintenance and scheduling decisions that extend asset life, following Industry 5.0 principles." },
      url: "https://digest.etsii.upm.es/" },
    { kind: "transfer", status: "ongoing", start: 2025, end: 2026,
      title: { es: "Aprendizaje por refuerzo para la resolución de problemas combinatorios",
               en: "Reinforcement learning for combinatorial optimisation problems" },
      funder: { es: "Contrato UPM–Baobab AI (FGUPM)", en: "UPM–Baobab AI contract (FGUPM)" },
      role: { es: "Responsable UPM", en: "UPM lead" },
      summary: { es: "Modelos basados en aprendizaje por refuerzo (y LLM) para resolver problemas de optimización combinatoria.",
                 en: "Reinforcement learning (and LLM) based models to solve combinatorial optimisation problems." },
      url: "" },
    { kind: "transfer", status: "finished", start: 2023, end: 2024,
      title: { es: "IA4TES · Act. 3.9 (II): aprendizaje por refuerzo para la gestión de cuencas fluyentes",
               en: "IA4TES · Act. 3.9 (II): reinforcement learning for run-of-river basin management" },
      funder: { es: "Contrato UPM–Baobab AI (FGUPM) · proyecto IA4TES", en: "UPM–Baobab AI contract (FGUPM) · IA4TES project" },
      role: { es: "Responsable UPM", en: "UPM lead" },
      summary: { es: "Aprendizaje por refuerzo profundo para la operación intradiaria de centrales hidroeléctricas fluyentes en cuenca.",
                 en: "Deep reinforcement learning for the intraday operation of run-of-river hydropower plants in a basin." },
      url: "" },
    { kind: "transfer", status: "finished", start: 2022, end: 2024,
      title: { es: "IA4TES · Act. 3.9: incremento de eficiencia en la generación eléctrica (gestión de cuencas)",
               en: "IA4TES · Act. 3.9: efficiency in power generation (basin management)" },
      funder: { es: "Contrato UPM–Baobab AI (FGUPM) · proyecto IA4TES", en: "UPM–Baobab AI contract (FGUPM) · IA4TES project" },
      role: { es: "Responsable UPM", en: "UPM lead" },
      summary: { es: "Algoritmos de IA para mejorar la eficiencia de la generación hidroeléctrica en cuencas (Tecnologías Inteligentes Avanzadas para la Transición Energética Sostenible).",
                 en: "AI algorithms to improve the efficiency of hydropower generation in river basins (Advanced Intelligent Technologies for the Sustainable Energy Transition)." },
      url: "" }
  ],

  software: [
    { name: "gymfolio",
      desc: { es: "Entorno de aprendizaje por refuerzo para optimización de carteras en Python (GPL-3.0).",
              en: "Reinforcement learning environment for portfolio optimisation in Python (GPL-3.0)." },
      links: [ ["GitHub", "https://github.com/franespiga/gymfolio"], ["Docs", "https://franespiga.github.io/gymfolio/"],
               ["PyPI", "https://pypi.org/project/gymfolio/"], ["SoftwareX", "https://doi.org/10.1016/j.softx.2025.102106"] ] },
    { name: "MODESIMFERR",
      desc: { es: "Módulos para crear y explotar rápidamente modelos de simulación ferroviaria en Witness (vías, semáforos, estaciones…). Software registrado por la UPM, ref. M-003316/2012.",
              en: "Modules for the rapid creation and use of railway simulation models in Witness (tracks, signals, stations…). Software registered by UPM, ref. M-003316/2012." },
      links: [ ["UPM", "https://www.upm.es/recursosidi/offers-resources/software/modesimferr-modulos-para-la-creacion-y-explotacion-rapida-de-simulacion-ferroviaria-modesimferr/"] ] }
  ],

  talks: [
    { date: "2026-11-19", type: "talk", img: "",
      title: { es: "Decidir bajo incertidumbre: «Decidir mejor en entornos complejos» y «Optimización bajo incertidumbre»",
               en: "Deciding under uncertainty: “Better decisions in complex environments” and “Optimisation under uncertainty”" },
      place: { es: "Evento de energía de Baobab AI · Madrid", en: "Baobab AI energy event · Madrid" }, url: "" },
    { date: "2026-04-08", type: "guest",
      title: { es: "European Doctorate in Industrial Management", en: "European Doctorate in Industrial Management" },
      place: { es: "Programa doctoral europeo", en: "European doctoral programme" }, url: "" },
    { date: "2025-11-25", type: "talk",
      img: "auditorio.jpg",
      title: { es: "Supply Chain Summit 2025", en: "Supply Chain Summit 2025" },
      place: { es: "Espacio Downtown · Madrid", en: "Espacio Downtown · Madrid" },
      url: "https://baobabsoluciones.es/noticias/cadena-de-suministro/supply_chain_summit_2025/" },
    { date: "", type: "webinar",
      title: { es: "Synched VRPs with Gurobi: cómo sincronizar operaciones de rutas complejas", en: "Synched VRPs with Gurobi: how to synchronize complex routing operations" },
      place: { es: "Gurobi Optimization · en español", en: "Gurobi Optimization · in Spanish" },
      url: "https://www.gurobi.com/resources/webinar-events/how-to-synchronize-complex-routing-operations-synched-vrps-with-gurobi-spanish" },
    { date: "", type: "podcast",
      title: { es: "Optimization Catalyst (Gurobi)", en: "Optimization Catalyst (Gurobi)" },
      place: { es: "Invitado", en: "Guest" }, url: "https://www.gurobi.com/resources/podcasts" }
  ],

  students: [
    { name: "Francisco Espiga Fernández",
      text: { es: "Aprendizaje por refuerzo e IA explicable para la gestión de carteras. Tesis por compendio, codirigida con Joaquín Ordieres Meré (UPM). Resultado: la librería gymfolio.",
              en: "Reinforcement learning and explainable AI for portfolio management. Thesis by publication, co-supervised with Joaquín Ordieres Meré (UPM). Output: the gymfolio library." } },
    { name: "Ali Jahed",
      text: { es: "Warehouse Operation Management: Order-picking and Delivery Problem. Programa de Doctorado en Ingeniería de Organización (UPM). Director.",
              en: "Warehouse Operation Management: Order-picking and Delivery Problem. PhD Programme in Industrial Engineering and Management (UPM). Supervisor." } },
    { name: "Antoni Guerrero Portolés",
      text: { es: "Hybrid Metaheuristic and Reinforcement Learning Algorithms for Solving Combinatorial Optimization Problems. Doctorado industrial con Baobab AI (Estadística y Optimización, Universitat Politècnica de València). Codirector.",
              en: "Hybrid Metaheuristic and Reinforcement Learning Algorithms for Solving Combinatorial Optimization Problems. Industrial PhD with Baobab AI (Statistics and Optimisation, Universitat Politècnica de València). Co-supervisor." } }
  ],

  playlists: [
    ["SIMIO. Tutorial introductorio", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qnwfsKpSzHp5nS60NMNj0nD"],
    ["Aprendizaje de Simio · semana 1", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qmyEbOaIMY3JJWXAWc1W0qX"],
    ["Aprendizaje de Simio · semana 2", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qltpadsiSdpxSuUaphb4baS"],
    ["AIMMS. Tutorial for Beginners", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qlV23t7c-McVJA-rHQHjnKD"],
    ["Discrete Event Simulation. Just an intro", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qm_IP5_fBGSXCoUqxqXG5u2"],
    ["Linear Programming. Just an intro", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qneqKrWUmYx9KJlRn2zcElO"],
    ["Método del Simplex. Introducción", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qnWL-1oAQg0-_bwMbSVlFxP"],
    ["Inventory Management. EOQ", "https://www.youtube.com/playlist?list=PLZqh3oAyX6qmWrV8EphM_0Y3zAn24GN-j"]
  ],

  downloads: [
    { name: { es: "Código: gymfolio", en: "Code: gymfolio" }, kind: "GitHub", url: "https://github.com/franespiga/gymfolio" },
    { name: { es: "CV normalizado (CVN – FECYT)", en: "Spanish standard CV (CVN – FECYT)" }, kind: "PDF", url: "https://cvn.fecyt.es/0000-0001-5774-1430" }
  ]
};
