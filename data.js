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
    {"title": "A Multistart Heuristic for 3D Bin Packing and Routing Problem in Warehouse Automation", "year": 2026, "type": "conference", "topics": ["log", "meta"], "venue": "Decision Science Summit & 4th DSA International Summer Conference (DSA ISC 2026), UPM, Madrid", "authors": "Guerrero-Portolés A., López-Sánchez A., Cancio-Donlebún D., García-Sánchez Á.", "url": ""},
    {"title": "MILP model for a generalized multi-depot vehicle routing problem with multiple pickup and delivery requests", "year": 2023, "type": "conference", "topics": ["log", "mp"], "venue": "17th ICIEIM – XXVII Congreso de Ingeniería de Organización (CIO2023), Barcelona", "authors": "Sierra-Sanz M., Casanova-Cedenilla M., García-Sánchez Á., Lazarbal H., López D.", "url": ""},
    {"title": "Particle Swarm Optimization for multi-reservoir hydropower optimization", "year": 2023, "type": "conference", "topics": ["energy", "meta"], "venue": "17th ICIEIM – XXVII Congreso de Ingeniería de Organización (CIO2023), Barcelona", "authors": "Castro-Freibott R., García-Sánchez Á., González-Santander G., Pita-Romero L., García-Castellano C., Ortega-Mier M.", "url": ""},
    {"title": "Scheduling Multimode Time-Constrained Problems with Labor Skills", "year": 2015, "type": "conference", "topics": ["sched", "mp"], "venue": "Madrid", "authors": "Borreguero T., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Optimization methods for the operation room management under uncertainty: Stochastic programming vs. Decomposition approach", "year": 2014, "type": "journal", "topics": ["health", "mp", "sched"], "venue": "Journal of Applied Operational Research 6(3), 145–157", "authors": "Pulido R., Aguirre A.M., Ibáñez-Herrero N., Ortega-Mier M., García-Sánchez Á., Méndez C.A.", "url": ""},
    {"title": "Are companies taking advantage of joint decision in the production planning?", "year": 2014, "type": "conference", "topics": ["sched"], "venue": "21st EurOMA Conference, Palermo", "authors": "Pulido R., Brun A., García-Sánchez Á.", "url": ""},
    {"title": "A collaborative Multi Ant Colony Optimization system for a Car Assembly Line", "year": 2013, "type": "conference", "topics": ["meta", "sched"], "venue": "XXXIV Congreso Nacional de Estadística e Investigación Operativa (SEIO), Castellón", "authors": "Pulido R., García-Sánchez Á., Diego J.", "url": ""},
    {"title": "Parallel CUDA Architecture for Solving the VRP with ACO", "year": 2012, "type": "chapter", "topics": ["log", "meta"], "venue": "Industrial Engineering: Innovative Networks (Springer), 385–393", "authors": "Diego F.J., Gómez E.M., Ortega-Mier M., García-Sánchez Á.", "url": "https://doi.org/10.1007/978-1-4471-2321-7_43"},
    {"title": "Using NVIDIA GPUs for solving LP problems", "year": 2012, "type": "conference", "topics": ["mp"], "venue": "CYTED-HAROSA International Workshop, Barcelona", "authors": "Herrero-Giner D., Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Solving the VRP with parallel ACO in a CUDA architecture", "year": 2011, "type": "conference", "topics": ["log", "meta"], "venue": "CYTED-HAROSA 2011 International Workshop, Barcelona", "authors": "Diego J., Gómez E.M., Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Benders Decomposition Methods for solving a Stochastic Model to design Multi-layer Reverse Logistic Systems", "year": 2011, "type": "conference", "topics": ["log", "mp"], "venue": "Workshop on Locational Analysis and Related Problems 2011, Las Palmas de Gran Canaria", "authors": "Ortega-Mier M., García-Sánchez Á., Cosme-Rosario J., Ramos A.", "url": ""},
    {"title": "Modular based simulation approach for analysing and operating railway systems", "year": 2010, "type": "conference", "topics": ["sim", "log"], "venue": "IN3-HAROSA Workshop, Universitat Oberta de Catalunya, Barcelona", "authors": "García-Sánchez Á.", "url": ""},
    {"title": "Entorno modular de simulación para gestión de la operación de sistemas ferroviarios", "year": 2010, "type": "conference", "topics": ["sim", "log"], "venue": "3.ª Jornada sobre Modelos de Optimización aplicados a la Planificación Robusta de los Servicios de Transporte (MORE 2010), UPM, Madrid", "authors": "García-Sánchez Á., Ortega-Mier M., García M., Peschiera F.", "url": ""},
    {"title": "Estudio de diferentes políticas ante incidencias en redes de transporte rápidas mediante simulación de eventos discretos", "year": 2010, "type": "conference", "topics": ["sim", "log"], "venue": "IX Congreso de Ingeniería del Transporte, Madrid", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Modelo de programación lineal para la gestión del material rodante en sistemas ferroviarios", "year": 2010, "type": "conference", "topics": ["mp", "log"], "venue": "IX Congreso de Ingeniería del Transporte, Madrid", "authors": "García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Modelo de simulación de eventos discretos para la evaluación de políticas ferroviarias frente a incidencias", "year": 2009, "type": "conference", "topics": ["sim", "log"], "venue": "2.ª Jornada sobre Modelos de Optimización aplicados a la Planificación Robusta de los Servicios de Transporte, Universidad de Sevilla", "authors": "Arranz R., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Scatter Search for a multiperiod reverse logistic system", "year": 2008, "type": "conference", "topics": ["log", "meta"], "venue": "17th Meeting of the EURO Working Group on Locational Analysis (EWGLA XVII), Elche", "authors": "Fonseca M.C., García-Sánchez Á., Ortega-Mier M., Saldanha-da-Gama F.", "url": ""},
    {"title": "Simulation Optimization for Pipeline Scheduling", "year": 2007, "type": "conference", "topics": ["sim", "sched", "meta"], "venue": "22nd European Conference on Operational Research (EURO XXII), Prague", "authors": "García-Sánchez Á., Arreche L.M., Ortega-Mier M.", "url": ""},
    {"title": "Using genetic algorithms to solve the deterministic and stochastic MIP problem of designing a waste recovery network", "year": 2007, "type": "conference", "topics": ["log", "meta"], "venue": "22nd European Conference on Operational Research (EURO XXII), Prague", "authors": "Ortega-Mier M., Delgado J., García-Sánchez Á.", "url": ""},
    {"title": "Book of abstracts of the International Conference on Industrial Engineering and Industrial Management – XI Congreso de Ingeniería de Organización", "year": 2007, "type": "book", "topics": [], "venue": "Dpto. de Ingeniería de Organización, ETSII-UPM (ed.). ISBN 978-84-611-8245-9", "authors": "", "url": ""},
    {"title": "The multi-period, multi-capacity facility location problem (MPMCFLP): background, different approaches and challenges", "year": 2006, "type": "conference", "topics": ["log", "mp"], "venue": "ECCO XIX – CO2006 Joint Meeting, Universidade do Porto", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "El sistema de producción (cap. 16)", "year": 2000, "type": "chapter", "topics": [], "venue": "Manual de creación y gestión de empresas de inserción social, Universidad de Oviedo, 309–329", "authors": "Mataix-Aldeanueva C., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "decision-logic-audit: A reproducible toolkit for auditing sequential portfolio policies", "year": 2027, "type": "journal", "topics": ["rl", "fin"], "venue": "Software Impacts 31, 100901", "authors": "Espiga-Fernández F., Ordieres-Meré J., García-Sánchez Á.", "url": "https://doi.org/10.1016/j.simpa.2026.100901"},
    {"title": "Joint optimization of order batching, batch assignment-sequencing, and picker routing problem under time-window due dates", "year": 2026, "type": "journal", "topics": ["log", "mp", "meta"], "venue": "Expert Systems with Applications 328, 132871", "authors": "Jahed A., García-Sánchez Á., Dolgui A.", "url": "https://doi.org/10.1016/j.eswa.2026.132871", "jcr": true},
    {"title": "A diagnostic framework for auditing decision logic in transformer-based portfolio allocation", "year": 2026, "type": "journal", "topics": ["rl", "fin"], "venue": "Expert Systems with Applications 333, 134157", "authors": "Espiga-Fernández F., Ordieres-Meré J., García-Sánchez Á.", "url": "https://doi.org/10.1016/j.eswa.2026.134157", "jcr": true},
    {"title": "On the Use of Biased-Randomized Transformers as Data-Driven Heuristics for Agile Optimization", "year": 2026, "type": "journal", "topics": ["meta", "rl"], "venue": "Information 17(5), 504", "authors": "Juan A.A., Guerrero A., Escoto M., Panadero J., García-Sánchez Á., Resende M.G.", "url": "", "jcr": true},
    {"title": "gymfolio: A Reinforcement learning environment for Portfolio Optimization in Python", "year": 2025, "type": "journal", "topics": ["rl", "fin"], "venue": "SoftwareX 30, 102106", "authors": "Espiga-Fernández F., García-Sánchez Á., Ordieres-Meré J.", "url": "https://doi.org/10.1016/j.softx.2025.102106", "jcr": true},
    {"title": "Deep Reinforcement Learning for Intraday Multireservoir Hydropower Management", "year": 2025, "type": "journal", "topics": ["rl", "energy"], "venue": "Mathematics 13(1), 151", "authors": "Castro-Freibott R., García-Sánchez Á., Espiga-Fernández F., González-Santander de la Cruz G.", "url": "https://doi.org/10.3390/math13010151", "jcr": true},
    {"title": "MILP and PSO approaches for solving a hydropower reservoirs intraday economic optimization problem", "year": 2025, "type": "journal", "topics": ["energy", "mp", "meta"], "venue": "Central European Journal of Operations Research 33(4), 1343–1366", "authors": "Castro-Freibott R., García-Castellano Gerbolés C., García-Sánchez Á., Ortega-Mier M.", "url": "https://doi.org/10.1007/s10100-024-00934-z", "jcr": true},
    {"title": "Optimizing Maintenance of Energy Supply Systems in City Logistics with Heuristics and Reinforcement Learning", "year": 2024, "type": "journal", "topics": ["rl", "log", "energy", "meta"], "venue": "Mathematics 12(19), 3140", "authors": "Guerrero A., Juan A.A., García-Sánchez Á., Pita-Romero L.", "url": "https://doi.org/10.3390/math12193140", "jcr": true},
    {"title": "A Systematic Approach to Portfolio Optimization: A Comparative Study of Reinforcement Learning Agents, Market Signals, and Investment Horizons", "year": 2024, "type": "journal", "topics": ["rl", "fin"], "venue": "Algorithms 17(12), 570", "authors": "Espiga-Fernández F., García-Sánchez Á., Ordieres-Meré J.", "url": "https://doi.org/10.3390/a17120570", "jcr": true},
    {"title": "Large neighborhood search for an aeronautical assembly line time-constrained scheduling problem with multiple modes and a resource leveling objective", "year": 2024, "type": "journal", "topics": ["sched", "meta"], "venue": "Annals of Operations Research 338(1), 13–40", "authors": "Borreguero-Sanchidrián T., Portoleau T., Artigues C., García-Sánchez Á., Ortega-Mier M., Lopez P.", "url": "", "jcr": true},
    {"title": "Gestión del búfer de capacidad en la aplicación de la metodología drum-buffer-rope en entornos de fabricación contra pedido", "year": 2023, "type": "journal", "topics": ["sched", "sim"], "venue": "DYNA 98(1)", "authors": "Orue-Irasuegi A., Lizarralde-Aiastui A., García-Sánchez Á., Apaolaza-Pérez de Eulate U.", "url": "", "jcr": true},
    {"title": "Universidad Politécnica de Madrid Uses Integer Programming for Scheduling Weekly Assessment Activities", "year": 2019, "type": "journal", "topics": ["mp", "teach", "sched"], "venue": "INFORMS Journal on Applied Analytics 49(2), 104–116", "authors": "García-Sánchez Á., Hernández A., Caro E., Jiménez G.", "url": "", "jcr": true},
    {"title": "Flexible job shop scheduling with operators in aeronautical manufacturing: A case study", "year": 2017, "type": "journal", "topics": ["sched", "mp"], "venue": "IEEE Access 6, 224–233", "authors": "Borreguero-Sanchidrián T., Pulido R., García-Sánchez Á., Ortega-Mier M.", "url": "", "jcr": true},
    {"title": "Problema de planificación estratégica de personal para cubrir una demanda de carga de trabajo temporal variable", "year": 2015, "type": "journal", "topics": ["mp"], "venue": "DYNA 90(2), 195–202", "authors": "Martín D., Ortega-Mier M., García-Sánchez Á., Goti-Elordi A.", "url": "", "jcr": true},
    {"title": "Red Eléctrica de España Uses Integer Programming for Annual Salary Revisions", "year": 2014, "type": "journal", "topics": ["mp"], "venue": "Interfaces 44(4), 384–392", "authors": "Mahou Á., García-Sánchez Á., Ortega-Mier M., Romero A.M.", "url": "", "jcr": true},
    {"title": "Do Classes in Cooperative Classrooms Have a Positive Influence on Creativity and Teamwork Skills for Engineering Students?", "year": 2014, "type": "journal", "topics": ["teach"], "venue": "International Journal of Engineering Education 30(6B), 1729–1740", "authors": "Martínez R., González Fernández C., Campoy Cervera P., García-Sánchez Á., Ortega-Mier M.Á.", "url": "", "jcr": true},
    {"title": "Optimizing the production scheduling of a single machine to minimize total energy consumption costs", "year": 2014, "type": "journal", "topics": ["sched", "energy", "mp"], "venue": "Journal of Cleaner Production 67, 197–207", "authors": "Shrouf F., Ordieres-Meré J., García-Sánchez Á., Ortega-Mier M.", "url": "http://www.sciencedirect.com/science/article/pii/S0959652613008780", "jcr": true},
    {"title": "Managing daily surgery schedules in a teaching hospital: a mixed-integer optimization approach", "year": 2014, "type": "journal", "topics": ["health", "sched", "mp"], "venue": "BMC Health Services Research 14(1), 464", "authors": "Pulido R., Aguirre A.M., Ortega-Mier M., García-Sánchez Á., Méndez C.A.", "url": "", "jcr": true},
    {"title": "Use a simulation tool for multicommodity pipeline scheduling", "year": 2013, "type": "journal", "topics": ["sched", "sim", "meta"], "venue": "Hydrocarbon Processing 92(8)", "authors": "García-Sánchez Á., Ortega-Mier M., Goti A.", "url": "", "jcr": true},
    {"title": "Mejora del tráfico ferroviario mediante programación lineal entera: gestión de sistemas ferroviarios densos", "year": 2011, "type": "journal", "topics": ["mp"], "venue": "DYNA 86(5), 585–593", "authors": "García-Sánchez Á., Ortega-Mier M., Ibáñez-Herrero N., Goti-Elordi A.", "url": "", "jcr": true},
    {"title": "Optimize reordering of critical raw materials and parts", "year": 2011, "type": "journal", "topics": ["log"], "venue": "Hydrocarbon Processing 90(5), 79–81", "authors": "Goti A., Zabaleta N., García A., Ortega M., Uradnicek J.", "url": "", "jcr": true},
    {"title": "A stochastic bi-objective location model for strategic reverse logistics", "year": 2010, "type": "journal", "topics": ["log", "mp"], "venue": "TOP 18(1), 158–184", "authors": "Fonseca M.C., García-Sánchez Á., Ortega-Mier M., Saldanha-da-Gama F.", "url": "http://www.springerlink.com/content/8k437r6265836pk4/", "jcr": true},
    {"title": "Optimización del punto de pedido: solución realista a un problema extensamente estudiado, pero pobremente resuelto", "year": 2010, "type": "journal", "topics": ["log"], "venue": "DYNA 85(6), 473–479", "authors": "Goti-Elordi A., García-Sánchez Á., Ortega-Mier M., Uradnicek J.", "url": "", "jcr": true},
    {"title": "Design of the patient care space inside an ICU vehicle or ambulance through an optimisation model", "year": 2010, "type": "journal", "topics": ["health", "mp"], "venue": "International Journal of Heavy Vehicle Systems 17(1), 35–51", "authors": "Sánchez F.J., García-Sánchez Á., Ortega-Mier M., López J.M.", "url": "", "jcr": true},
    {"title": "Mixed integer programming model for optimizing the layout of an ICU vehicle", "year": 2009, "type": "journal", "topics": ["health", "mp"], "venue": "BMC Health Services Research 9(1), 224", "authors": "Alejo J.S., Martín M.G., Ortega-Mier M., García-Sánchez Á.", "url": "http://www.biomedcentral.com/1472-6963/9/224", "jcr": true},
    {"title": "The impact of protective capacity in implementing drum-buffer-rope methodology in make-to-order environments: an assessment by simulation", "year": 2022, "type": "journal", "topics": ["sched", "sim"], "venue": "DYNA Management 10(1)", "authors": "Orue-Irasuegi A., Lizarralde-Aiastui A., García-Sánchez Á., Apaolaza-Pérez de Eulate U.", "url": "https://doi.org/10.6036/MN10619"},
    {"title": "Scheduling in the Aeronautical Industry Using a Mixed Integer Linear Problem Formulation", "year": 2015, "type": "journal", "topics": ["sched", "mp"], "venue": "Procedia Engineering 132, 982–989", "authors": "Borreguero T., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "MILP for the Inventory and Routing for Replenishment Problem in the Car Assembly Line", "year": 2014, "type": "journal", "topics": ["log", "mp"], "venue": "International Journal of Production Management", "authors": "Pulido R., García-Sánchez Á., Ortega-Mier M., Brun A.", "url": ""},
    {"title": "Optimization methods for the operating room management under uncertainty: stochastic programming vs. decomposition approach", "year": 2014, "type": "journal", "topics": ["health", "mp"], "venue": "Journal of Applied Operational Research 6(3), 145–157", "authors": "Pulido R., Aguirre A.M., Ibáñez-Herrero N., Ortega-Mier M., García-Sánchez Á., Méndez C.A.", "url": "http://www.tadbir.ca/jaor/archive/v6/n3/jaorv6n3p135.pdf"},
    {"title": "An extended Rolling Stock problem with empty trains timetabling through a heuristic approach", "year": 2013, "type": "journal", "topics": ["mp", "meta"], "venue": "OR Insight", "authors": "Ibáñez-Herrero N., García-Sánchez Á., Ortega-Mier M., Diego-Martín F.J.", "url": "https://doi.org/10.1057/ori.2013.4"},
    {"title": "Applying MILP/Heuristic Algorithms to Automated Job-Shop Scheduling Problems in Aircraft-Part Manufacturing", "year": 2013, "type": "journal", "topics": ["sched", "mp", "meta"], "venue": "Iberoamerican Journal of Industrial Engineering 5(10), 26–41", "authors": "Aguirre A.M., Méndez C.A., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "General Framework for automated manufacturing systems: multiple hoists scheduling solution", "year": 2013, "type": "journal", "topics": ["sched", "mp"], "venue": "Chemical Engineering Transactions 32, 1381–1386", "authors": "Aguirre A.M., Méndez C.A., García-Sánchez Á., Ortega-Mier M., Castro P.", "url": ""},
    {"title": "Discrete-Event Simulation Models for Assessing Incidents in Railway Systems", "year": 2011, "type": "journal", "topics": ["sim"], "venue": "International Journal of Information Systems and Supply Chain Management 4(2), 187–204", "authors": "García-Sánchez Á., Ortega-Mier M., Arranz R.", "url": ""},
    {"title": "A conceptual model for integrating strategic supply management into the supply chain", "year": 2010, "type": "journal", "topics": ["log"], "venue": "International Journal of Manufacturing Technology and Management 19(1/2), 102–123", "authors": "Ponce Cueto E., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Modelos de optimización en la planificación operativa y multimodal de infraestructuras de transporte metropolitano frente a emergencias", "year": 2009, "type": "journal", "topics": ["log", "mp"], "venue": "Estudios de Construcción y Transportes 110, 85–98", "authors": "Marín Á., Ortega M., García Á., González A., Puerto M.J., Codina E., Salmerón J.", "url": ""},
    {"title": "Uso de algoritmos genéticos para resolver el modelo determinista y estocástico para el diseño de una red de recogida de residuos", "year": 2008, "type": "journal", "topics": ["log", "meta"], "venue": "Dirección y Organización 35", "authors": "Ortega-Mier M., Delgado Hipólito J., García-Sánchez Á.", "url": ""},
    {"title": "Recuperación de tóner y tinta de impresoras", "year": 2007, "type": "journal", "topics": ["log"], "venue": "Logicel 57, 26–27", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Colección de problemas de programación lineal", "year": 2022, "type": "book", "topics": ["mp", "teach"], "venue": "UPM Press", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": "https://upmpress.upm.es/2023/02/15/coleccion-de-problemas-de-programacion-lineal/"},
    {"title": "Manual de usuario de Aulas Cooperativas", "year": 2011, "type": "book", "topics": ["teach"], "venue": "ISBN 978-84-695-0353-9", "authors": "Martínez R., Martínez M.Á., Campoy P., González C., García Á., Ortega M., Pinto G., Ortiz I., Báez F., Eiris G.", "url": ""},
    {"title": "Primeros pasos con WITNESS", "year": 2010, "type": "book", "topics": ["sim", "teach"], "venue": "Sección de Publicaciones ETSII-UPM", "authors": "García-Sánchez Á.", "url": ""},
    {"title": "AIMMS, tutorial para principiantes", "year": 2008, "type": "book", "topics": ["mp", "teach"], "venue": "Dpto. de Ingeniería de Organización, ETSII-UPM", "authors": "García-Sánchez Á.", "url": ""},
    {"title": "Proceedings of the International Conference on Industrial Engineering and Industrial Management – XI Congreso de Ingeniería de Organización", "year": 2007, "type": "book", "topics": [], "venue": "Dpto. de Ingeniería de Organización, ETSII-UPM (ed.)", "authors": "", "url": ""},
    {"title": "Predictive Analytics Models and Machine Learning", "year": 2026, "type": "chapter", "topics": ["rl"], "venue": "Springer Handbook of Data Engineering, 159–170", "authors": "González Suárez A., González-Santander de la Cruz G., García-Sánchez Á.", "url": "https://doi.org/10.1007/978-3-031-92372-2"},
    {"title": "Particle Swarm Optimization for the Optimal Power Flow in Distribution Networks", "year": 2025, "type": "chapter", "topics": ["energy", "meta"], "venue": "Data Science, Challenges and Applications in Industrial Operations (CIO 2025), LNDECT 276", "authors": "Mardones Suárez L., García-Sánchez Á., Hernández-Bayo A., Badesa-Bernardo L.", "url": "https://doi.org/10.1007/978-3-032-10126-6_41"},
    {"title": "Solving Combinatorial Optimization Problems with Decision Transformers", "year": 2025, "type": "chapter", "topics": ["rl", "meta"], "venue": "Decision Science Alliance International Summer Conference, 417–426", "authors": "Guerrero A., García-Sánchez Á., Men Y., Juan A.A.", "url": ""},
    {"title": "Mathematical Programming for an Integrated Order Batching, Assignment, Sequencing, and Routing Problem Considering Time-Window Due Dates and Heterogeneous Vehicles", "year": 2025, "type": "chapter", "topics": ["log", "mp"], "venue": "ICIEIM, 634–640", "authors": "Jahed A., García-Sánchez Á.", "url": ""},
    {"title": "Intraday Multireservoir Hydropower Optimization with Alternative Deep Reinforcement Learning Configurations", "year": 2024, "type": "chapter", "topics": ["rl", "energy"], "venue": "Decision Science Alliance International Summer Conference, LNCS, 376–392", "authors": "Castro-Freibott R., García-Sánchez Á., Espiga-Fernández F., González-Santander de la Cruz G.", "url": "https://doi.org/10.1007/978-3-031-78238-1_34"},
    {"title": "Comparison of Different Production Systems Approaches of a Manufacturing Line in the Aeronautical Sector", "year": 2024, "type": "chapter", "topics": ["sched", "sim"], "venue": "International Scientific-Technical Conference MANUFACTURING, 251–264", "authors": "Vilanova Diego C.D., Ortega-Mier M., Borreguero T., García-Sánchez Á., García-Castellano Gerbolés C.", "url": ""},
    {"title": "Particle Swarm Optimization for Multireservoir Hydropower Optimization", "year": 2023, "type": "chapter", "topics": ["energy", "meta"], "venue": "ICIEIM – Congreso de Ingeniería de Organización, 288–293", "authors": "Castro-Freibott R., García-Sánchez Á., González-Santander G., Pita-Romero L., García-Castellano Gerbolés C., Ortega-Mier M.", "url": "https://doi.org/10.1007/978-3-031-57996-7_50"},
    {"title": "MILP Model for a Generalized Capacitated Vehicle Routing Problem with Multiple Depots and Multiple Pickup and Delivery Requests", "year": 2023, "type": "chapter", "topics": ["log", "mp"], "venue": "ICIEIM – Congreso de Ingeniería de Organización, 306–311", "authors": "Sierra M., Casanova M., García-Sánchez Á., Larzabal H., López D.", "url": ""},
    {"title": "Two Solution Approaches for an Enriched Multi-depot Vehicle Routing Problem", "year": 2023, "type": "chapter", "topics": ["log", "mp", "meta"], "venue": "IoT and Data Science in Engineering Management (ICIEIM–CIO 2022), 208–212", "authors": "Granados-Romero T., García-Sánchez Á., Larzábal H., Nait-Abdallah R.", "url": ""},
    {"title": "Optimal Telecommunications Network Expansion Using Mixed Linear Integer Programming", "year": 2022, "type": "chapter", "topics": ["mp"], "venue": "Ensuring Sustainability, 171–180", "authors": "Fernández-Bravo E., García-Sánchez Á., Ortega-Mier M., Borreguero T.", "url": ""},
    {"title": "A MILP Event Based Formulation for a Real-World Multimode RCSP with Generalized Temporal Constraints", "year": 2014, "type": "chapter", "topics": ["sched", "mp"], "venue": "Managing Complexity: Challenges for Industrial Engineering and Operations Management", "authors": "Borreguero T., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Discrete-Event Simulation Models for Assessing Incidents in Railway Systems", "year": 2012, "type": "chapter", "topics": ["sim"], "venue": "Management Innovations for Intelligent Supply Chains, 83–96", "authors": "García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Parallel CUDA Architecture for Solving the VRP with ACO", "year": 2012, "type": "chapter", "topics": ["log", "meta"], "venue": "Industrial Engineering: Innovative Networks, 385–393", "authors": "Diego F.J., Gómez E.M., Ortega-Mier M., García-Sánchez Á.", "url": "https://doi.org/10.1007/978-1-4471-2321-7_43"},
    {"title": "Condition Based Maintenance Optimization of Multi-Equipment Manufacturing Systems by Combining Discrete Event Simulation and Multiobjective Evolutionary Algorithms", "year": 2010, "type": "chapter", "topics": ["sim", "meta"], "venue": "Discrete Event Simulations (InTech)", "authors": "Goti Elordi A., García-Sánchez Á.", "url": ""},
    {"title": "Scatter Search for locating a treatment plant and the necessary transfer centers in a reverse network", "year": 2009, "type": "chapter", "topics": ["log", "meta"], "venue": "Metaheuristics in the Service Industry, LNEMS 624, 63–81", "authors": "Ortega-Mier M., Delgado Hipólito J., García-Sánchez Á.", "url": ""},
    {"title": "Combining Simulation and Tabu Search for Pipeline Scheduling", "year": 2008, "type": "chapter", "topics": ["sched", "sim", "meta"], "venue": "Metaheuristics for Scheduling in Industrial and Manufacturing Applications, 301–325", "authors": "García-Sánchez Á., Arreche Bedia L.M., Ortega-Mier M.", "url": ""},
    {"title": "El sistema de producción (cap. 16)", "year": 2000, "type": "chapter", "topics": [], "venue": "Manual de creación y gestión de empresas de inserción social, 309–329", "authors": "Mataix Aldeanueva C., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Multi-reservoir Hydropower Optimization with Alternative Deep Reinforcement Learning Algorithms", "year": 2024, "type": "conference", "topics": ["rl", "energy"], "venue": "ICIEIM – CIO 2024, Madrid", "authors": "Castro-Freibott R., García-Sánchez Á., Espiga-Fernández F., González-Santander G.", "url": ""},
    {"title": "Reinforcement Learning methods for Portfolio Optimization", "year": 2023, "type": "conference", "topics": ["rl", "fin"], "venue": "ICIEIM – CIO 2023, Barcelona", "authors": "Espiga-Fernández F., García-Sánchez Á., Ordieres-Meré J.", "url": ""},
    {"title": "Improving the check-in processes of an airline company in an airport terminal", "year": 2021, "type": "conference", "topics": ["sim"], "venue": "Winter Simulation Conference, Phoenix", "authors": "Sotomayor J., García-Hernández A., García-Sánchez Á.", "url": ""},
    {"title": "The relationship between protective capacity and protective inventory in the implementation of the third step of the theory of constraints in make-to-stock environments", "year": 2021, "type": "conference", "topics": ["sched", "sim"], "venue": "ICIEIM – CIO 2021", "authors": "Orue A., Lizarralde A., Apaolaza U., García-Sánchez Á.", "url": ""},
    {"title": "Mixed Integer Programming model for telecommunications network planning", "year": 2020, "type": "conference", "topics": ["mp"], "venue": "ICIEIM – CIO 2020", "authors": "Fernández-Bravo E., García-Sánchez Á., Ortega-Mier M., Borreguero-Sanchidrián T.", "url": ""},
    {"title": "A double capacitated-VRP problem with time windows", "year": 2020, "type": "conference", "topics": ["log", "mp"], "venue": "ICIEIM – CIO 2020", "authors": "Fernández-Bravo E., Larzabal H., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Combining Monte Carlo Simulation with Heuristics to Solve a Rich and Real-life Multi-depot Vehicle Routing Problem", "year": 2016, "type": "conference", "topics": ["log", "sim", "meta"], "venue": "Winter Simulation Conference, Arlington", "authors": "Alemany G., García-Sánchez Á., de Armas J., Juan A.A., García-Meizoso R., Ortega-Mier M.", "url": ""},
    {"title": "Multimode Time-Constrained Scheduling Problems with Generalized Temporal Constraints and Labor Skills", "year": 2015, "type": "conference", "topics": ["sched"], "venue": "MISTA 2015, Praga", "authors": "Borreguero-Sanchidrián T., Artigues C., García-Sánchez Á., Ortega-Mier M., Lopez P.", "url": ""},
    {"title": "The role of complexity and flexibility of the instance in the joint solution approach", "year": 2015, "type": "conference", "topics": ["log", "sched"], "venue": "ICIEIM – IIE 2015, Aveiro", "authors": "Pulido R., García-Sánchez Á., Brun A.", "url": ""},
    {"title": "Are companies taking advantage of joint decisions in production planning?", "year": 2014, "type": "conference", "topics": ["log", "sched"], "venue": "21st EurOMA Conference, Palermo", "authors": "Pulido R., Brun A., García-Sánchez Á.", "url": ""},
    {"title": "A column generation approach for a comprehensive crew scheduling problem", "year": 2013, "type": "conference", "topics": ["mp"], "venue": "International Workshop on Locational Analysis and Related Problems", "authors": "Ibáñez-Herrero N., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "A MILP Model for the Scheduling of Non-continuous Serial Multi-product Multi-stage Batch Processes with Non-identical Machines", "year": 2013, "type": "conference", "topics": ["sched", "mp"], "venue": "ICIEIM – CIO 2013, Valladolid", "authors": "Latorre F., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "The Inventory Routing Problem for the Mixed Car Model Assembly Line", "year": 2013, "type": "conference", "topics": ["log", "mp"], "venue": "ICIEIM – CIO 2013, Valladolid", "authors": "Pulido R., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "A Multi Ant Colony Optimization algorithm for a Mixed Car Assembly Line", "year": 2013, "type": "conference", "topics": ["log", "meta"], "venue": "MAEB 2013, Madrid", "authors": "Pulido R., García-Sánchez Á., Diego F.J., Andrés-Romano C.", "url": ""},
    {"title": "ACO algorithms for solving a new Fleet Assignment Problem", "year": 2011, "type": "conference", "topics": ["meta"], "venue": "International Joint Conference on Artificial Intelligence, Barcelona", "authors": "Diego Martín J., Rubio Sanz I., Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Simulador de eventos discretos para la evaluación de políticas ferroviarias frente a incidencias", "year": 2010, "type": "conference", "topics": ["sim"], "venue": "ICIEIM – CIO 2010, San Sebastián", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "A Mixed Integer Programming Model for Managing Rolling Stock in Railway Systems", "year": 2009, "type": "conference", "topics": ["mp"], "venue": "ICIEIM – CIO 2009, Barcelona", "authors": "García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Tri-objective Stochastic Model for Designing Multi-layer Reverse Logistic Systems", "year": 2009, "type": "conference", "topics": ["log", "mp"], "venue": "ICIEIM – CIO 2009, Barcelona", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Búsqueda local en colonias de hormigas basada en programación lineal entera", "year": 2009, "type": "conference", "topics": ["meta", "mp"], "venue": "MAEB 2009, Málaga", "authors": "Diego Martín F.J., García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Características de la secuenciación de los automóviles en las plantas de los fabricantes localizados en España", "year": 2008, "type": "conference", "topics": ["sched"], "venue": "ICIEIM – CIO 2008, Burgos", "authors": "García-Sánchez Á., Ortega-Mier M., Ponce Cueto E.", "url": ""},
    {"title": "Locating a treatment plant and the necessary transfer centers in a reverse logistic network using Scatter Search", "year": 2008, "type": "conference", "topics": ["log", "meta"], "venue": "8th EU/ME Workshop (EURO Working Group on Metaheuristics), Stuttgart", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Utilización de los algoritmos genéticos para la optimización robusta de la localización de instalaciones de recuperación de residuos", "year": 2008, "type": "conference", "topics": ["log", "meta"], "venue": "I Congreso de Logística y Gestión de la Cadena de Suministro, Zaragoza", "authors": "Ortega-Mier M., Delgado J., García-Sánchez Á.", "url": ""},
    {"title": "Multi-commodity Pipeline Scheduling. A Tabu Search Approach", "year": 2007, "type": "conference", "topics": ["sched", "meta"], "venue": "International Conference on Artificial Intelligence, Las Vegas", "authors": "García-Sánchez Á., Arreche L.M., Ortega-Mier M.", "url": ""},
    {"title": "Uso de algoritmos genéticos para resolver el modelo determinista y estocástico para el diseño de una red de recogida de residuos", "year": 2007, "type": "conference", "topics": ["log", "meta"], "venue": "ICIEIM – CIO 2007, Madrid", "authors": "Ortega-Mier M., Delgado Hipólito J., García-Sánchez Á.", "url": ""},
    {"title": "A Support Decision Tool for pipeline scheduling", "year": 2006, "type": "conference", "topics": ["sched"], "venue": "ICPR-Americas 2006, Curitiba", "authors": "García-Sánchez Á., Arreche Bedia L.M., Ortega-Mier M.", "url": ""},
    {"title": "Capacity Assessment Via Simulation for a Spanish Dry Port", "year": 2006, "type": "conference", "topics": ["log", "sim"], "venue": "Harbour, Maritime & Multimodal Logistics Modelling and Simulation, Barcelona", "authors": "García-Sánchez Á., García Gutiérrez I., Pérez Juan L.", "url": ""},
    {"title": "Modelado y análisis de un puerto seco mediante simulación", "year": 2006, "type": "conference", "topics": ["log", "sim"], "venue": "X Congreso de Ingeniería de Organización, Valencia", "authors": "García-Sánchez Á., García Gutiérrez I., Pérez Juan L.", "url": ""},
    {"title": "A Simulation Tool for Pipeline Scheduling", "year": 2005, "type": "conference", "topics": ["sched", "sim"], "venue": "Adaptive Modelling and Simulation 2005, Barcelona", "authors": "García-Sánchez Á., Guillén García J., Ortega-Mier M.", "url": ""},
    {"title": "Diseño modular en Witness para la programación de oleoductos", "year": 2005, "type": "conference", "topics": ["sched", "sim"], "venue": "IX Congreso de Ingeniería de Organización, Gijón", "authors": "García-Sánchez Á., Guillén García J., Ortega-Mier M.", "url": ""},
    {"title": "Programación de oleoductos: presentación del problema y revisión de enfoques", "year": 2005, "type": "conference", "topics": ["sched"], "venue": "IX Congreso de Ingeniería de Organización, Gijón", "authors": "García-Sánchez Á., Ortega-Mier M.", "url": ""},
    {"title": "Revisión bibliográfica del problema multiperiodo de localización de instalaciones con capacidades distintas", "year": 2005, "type": "conference", "topics": ["log"], "venue": "IX Congreso de Ingeniería de Organización, Gijón", "authors": "Ortega-Mier M., García-Sánchez Á.", "url": ""},
    {"title": "Herramienta informática para aplicación de técnicas metaheurísticas a la programación de la producción en sistemas job-shop", "year": 2002, "type": "conference", "topics": ["sched", "meta"], "venue": "II Conferencia de Ingeniería de Organización, Vigo", "authors": "García-Sánchez Á., Arreche Bedia L.M.", "url": ""}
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

  /* Tesis doctorales defendidas (fuente: CV, direccion_tesis.tex) */
  phdDone: [
    { name: "Tamara Borreguero Sanchidrián", year: 2020,
      title: "Scheduling with limited resources along the aeronautical supply chain: From parts manufacturing plants to final assembly lines",
      prog: { es: "Programa de Doctorado en Ingeniería de Organización (UPM)", en: "PhD Programme in Industrial Engineering and Management (UPM)" } },
    { name: "Raúl Pulido Martínez", year: 2015,
      title: "Analyzing the Complexity of the Model-Based Decision-Making Processes within the Industrial Management Context",
      prog: { es: "European Doctorate in Industrial Management (UPM y Politecnico di Milano)", en: "European Doctorate in Industrial Management (UPM and Politecnico di Milano)" } },
    { name: "Francisco Javier Diego Martín", year: 2015,
      title: "Arquitectura de supercomputación en la nube para la resolución de problemas de optimización combinatoria",
      prog: { es: "Programa de Doctorado en Ingeniería de Organización (UPM)", en: "PhD Programme in Industrial Engineering and Management (UPM)" } }
  ],

  /* Becas de colaboración dirigidas (fuente: CV, tutorias_academicas.tex) */
  grants: [
    { name: "Paola Henríquez", year: "2025/26", body: { es: "Beca de colaboración UPM", en: "UPM collaboration grant" } },
    { name: "Laura Mardones Suárez", year: "2024/25", body: { es: "Beca de colaboración del Ministerio de Educación", en: "Spanish Ministry of Education collaboration grant" } },
    { name: "Eloísa Denia", year: "2024/25", body: { es: "Beca de colaboración UPM", en: "UPM collaboration grant" } },
    { name: "Laura Mardones Suárez", year: "2023/24", body: { es: "Beca de colaboración UPM", en: "UPM collaboration grant" } },
    { name: "Rodrigo Castro Freibott", year: "2022/23", body: { es: "Beca de colaboración UPM", en: "UPM collaboration grant" } }
  ],

  /* Asignaturas impartidas (fuente: docencia_resumen_ag.xlsx y CV). current: true = las de este curso.
     level: g grado, m máster, d doctorado, i ingeniería (planes anteriores, UPM), o otras universidades */
  courses: [
    {"name": {"es": "Métodos Cuantitativos de Ingeniería de Organización I", "en": "Quantitative Methods in Industrial Organisation I"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2012–2026", "current": true, "level": "g"},
    {"name": {"es": "Métodos Cuantitativos de Ingeniería de Organización II", "en": "Quantitative Methods in Industrial Organisation II"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2013–2026", "current": true, "level": "g"},
    {"name": {"es": "Organización de Sistemas Productivos", "en": "Production Systems Organisation"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2022–2026", "current": true, "level": "g"},
    {"name": {"es": "Métodos de Ayuda a la Decisión I", "en": "Decision Support Methods I"}, "degree": {"es": "Grado en Ingeniería de Organización", "en": "BSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2016–2026", "current": true, "level": "g"},
    {"name": {"es": "Técnicas de Soporte a la Decisión", "en": "Decision Support Techniques"}, "degree": {"es": "Grado en Ingeniería de Datos y Sistemas", "en": "BSc in Data and Systems Engineering"}, "uni": "UPM", "years": "2022–2026", "current": true, "level": "g"},
    {"name": {"es": "Redes de Suministro", "en": "Supply Networks"}, "degree": {"es": "Máster en Ingeniería Industrial", "en": "MSc in Industrial Engineering"}, "uni": "UPM", "years": "2021–2025", "current": false, "level": "m"},
    {"name": {"es": "Métodos de Ayuda a la Decisión II", "en": "Decision Support Methods II"}, "degree": {"es": "Grado en Ingeniería de Organización", "en": "BSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2017–2018", "current": false, "level": "g"},
    {"name": {"es": "Logística Industrial", "en": "Industrial Logistics"}, "degree": {"es": "Grado y Máster en Ingeniería de Organización", "en": "BSc and MSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2015–2017", "current": false, "level": "g"},
    {"name": {"es": "Organización de la Producción", "en": "Production Management"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2013–2017", "current": false, "level": "g"},
    {"name": {"es": "Habilidades de Comunicación Empresarial y Profesional", "en": "Business and Professional Communication Skills"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2013–2018", "current": false, "level": "g"},
    {"name": {"es": "Herramientas para el Tratamiento de Datos y Gestión de la Información", "en": "Data Processing and Information Management Tools"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2013–2014", "current": false, "level": "g"},
    {"name": {"es": "Negociación", "en": "Negotiation"}, "degree": {"es": "Grado en Ingeniería en Tecnologías Industriales", "en": "BSc in Industrial Technology Engineering"}, "uni": "UPM", "years": "2013–2014", "current": false, "level": "g"},
    {"name": {"es": "Simulación de Sistemas Logísticos", "en": "Simulation of Logistics Systems"}, "degree": {"es": "Máster en Ingeniería de Organización", "en": "MSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2012–2018", "current": false, "level": "m"},
    {"name": {"es": "Técnicas y Modelos Cuantitativos de Ingeniería de Organización", "en": "Quantitative Techniques and Models in Industrial Organisation"}, "degree": {"es": "Máster en Ingeniería de Organización", "en": "MSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2010–2012", "current": false, "level": "m"},
    {"name": {"es": "Técnicas y Herramientas Cuantitativas en Ingeniería de Organización", "en": "Quantitative Techniques and Tools in Industrial Organisation"}, "degree": {"es": "Máster en Ingeniería de Organización", "en": "MSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "", "current": false, "level": "m"},
    {"name": {"es": "Modelos Cuantitativos Globales de Sistemas Logísticos", "en": "Global Quantitative Models of Logistics Systems"}, "degree": {"es": "Máster en Ingeniería de Organización", "en": "MSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2005–2010", "current": false, "level": "m"},
    {"name": {"es": "Técnicas de Simulación de Sistemas Logísticos", "en": "Simulation Techniques for Logistics Systems"}, "degree": {"es": "Máster en Ingeniería de Organización", "en": "MSc in Industrial Organisation Engineering"}, "uni": "UPM", "years": "2005–2006", "current": false, "level": "m"},
    {"name": {"es": "Métodos Avanzados en Optimización en Producción y Logística", "en": "Advanced Optimisation Methods in Production and Logistics"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "2010–2014", "current": false, "level": "d"},
    {"name": {"es": "Advanced Simulation Methods", "en": "Advanced Simulation Methods"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "2012–2014", "current": false, "level": "d"},
    {"name": {"es": "Metaheuristics", "en": "Metaheuristics"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "2012–2013", "current": false, "level": "d"},
    {"name": {"es": "Scheduling", "en": "Scheduling"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "2012–2013", "current": false, "level": "d"},
    {"name": {"es": "Técnicas y Herramientas Instrumentales en Investigación", "en": "Research Tools and Techniques"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "2012–2013", "current": false, "level": "d"},
    {"name": {"es": "Discrete Event Simulation", "en": "Discrete Event Simulation"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "", "current": false, "level": "d"},
    {"name": {"es": "Decomposition Methods", "en": "Decomposition Methods"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "", "current": false, "level": "d"},
    {"name": {"es": "Multicriteria and Multiobjective Programming", "en": "Multicriteria and Multiobjective Programming"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "", "current": false, "level": "d"},
    {"name": {"es": "Stochastic Programming", "en": "Stochastic Programming"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "", "current": false, "level": "d"},
    {"name": {"es": "Integer and Combinatorial Programming", "en": "Integer and Combinatorial Programming"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "", "current": false, "level": "d"},
    {"name": {"es": "Prácticas en Empresa", "en": "Industry Placement"}, "degree": {"es": "Doctorado en Ingeniería de Organización", "en": "PhD in Industrial Engineering and Management"}, "uni": "UPM", "years": "", "current": false, "level": "d"},
    {"name": {"es": "Métodos Matemáticos de la Especialidad", "en": "Mathematical Methods (specialisation)"}, "degree": {"es": "Ingeniero Industrial (plan 2000)", "en": "Industrial Engineering, 5-year degree (2000 plan)"}, "uni": "UPM", "years": "2005–2013", "current": false, "level": "i"},
    {"name": {"es": "Simulación para el Diseño y Operación de Sistemas Logísticos", "en": "Simulation for the Design and Operation of Logistics Systems"}, "degree": {"es": "Ingeniero Industrial (plan 2000)", "en": "Industrial Engineering, 5-year degree (2000 plan)"}, "uni": "UPM", "years": "2005–2014", "current": false, "level": "i"},
    {"name": {"es": "Métodos Cuantitativos de Organización Industrial", "en": "Quantitative Methods in Industrial Organisation"}, "degree": {"es": "Ingeniero Industrial (planes 1976 y 2000)", "en": "Industrial Engineering, 5-year degree (1976 and 2000 plans)"}, "uni": "UPM", "years": "2002–2008", "current": false, "level": "i"},
    {"name": {"es": "Optimización y Simulación Numérica", "en": "Optimisation and Numerical Simulation"}, "degree": {"es": "Ingeniero Industrial (plan 1994)", "en": "Industrial Engineering, 5-year degree (1994 plan)"}, "uni": "Universidad Carlos III de Madrid", "years": "2003–2005", "current": false, "level": "o"},
    {"name": {"es": "Diseño de Sistemas Productivos y Logísticos", "en": "Design of Production and Logistics Systems"}, "degree": {"es": "Ingeniero Industrial (plan 1994)", "en": "Industrial Engineering, 5-year degree (1994 plan)"}, "uni": "Universidad Carlos III de Madrid", "years": "2003–2005", "current": false, "level": "o"},
    {"name": {"es": "Métodos Cuantitativos de Organización Industrial II", "en": "Quantitative Methods in Industrial Organisation II"}, "degree": {"es": "Ingeniero Industrial (plan 1994)", "en": "Industrial Engineering, 5-year degree (1994 plan)"}, "uni": "Universidad Carlos III de Madrid", "years": "2003–2005", "current": false, "level": "o"},
    {"name": {"es": "Gestión de Equipos Industriales", "en": "Industrial Equipment Management"}, "degree": {"es": "Ingeniero Técnico Industrial", "en": "Industrial Technical Engineering"}, "uni": "Universidad Carlos III de Madrid", "years": "2003–2004", "current": false, "level": "o"},
    {"name": {"es": "Simulação de Sistemas", "en": "Systems Simulation"}, "degree": {"es": "Engenharia de Produção", "en": "Production Engineering"}, "uni": "Universidade Federal de São Carlos (Brasil)", "years": "2007", "current": false, "level": "o"}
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

  /* Cifras de la portada. Fuente: CV (repositorio cv-ags) y docencia_resumen_ag.xlsx.
     Actualízalas aquí cuando cambien; "+" se añade a mano si la cifra es un mínimo. */
  stats: {
    hours: 2800,            // horas de clase impartidas, mínimo (UPM y UC3M, 2002-2026); se muestra como "2.800+"
    degrees: "9",           // titulaciones distintas: grado, máster, doctorado y planes anteriores
    courses: "37",          // asignaturas distintas
    materials: "300+",      // apuntes, transparencias, casos y ejercicios propios (estimación desde recursos_io)
    videos: "500+",         // vídeos en YouTube
    thesesDone: "3",        // tesis defendidas (las en curso salen de "students")
    competitive: "19",      // proyectos competitivos (CV + SHINE)
    companyFounded: 2011,   // fundación de Baobab AI (años calculados automáticamente)
    contracts: "28",        // contratos de transferencia (art. 83 y similares)
    ipr: "1",               // registros de propiedad intelectual
    software: "2"           // herramientas de software publicadas
  },

  downloads: [
    { name: { es: "Código: gymfolio", en: "Code: gymfolio" }, kind: "GitHub", url: "https://github.com/franespiga/gymfolio",
      tags: ["Software", "Aprendizaje por refuerzo", "Finanzas"] },
    { name: { es: "CV normalizado (CVN – FECYT)", en: "Spanish standard CV (CVN – FECYT)" }, kind: "PDF", url: "https://cvn.fecyt.es/0000-0001-5774-1430",
      tags: ["CV"] },
    { name: { es: "Apuntes: Fundamentos de simulación de eventos discretos", en: "Lecture notes: Fundamentals of discrete-event simulation (Spanish)" }, kind: "PDF", url: "descargas/simulacion_eventos_discretos_ag_es.pdf",
      tags: ["Simulación", "Docencia", "Apuntes"] },
    { name: { es: "Apuntes: Fundamentals of discrete-event simulation (inglés)", en: "Lecture notes: Fundamentals of discrete-event simulation" }, kind: "PDF", url: "descargas/discrete_event_simulation_ag_en.pdf",
      tags: ["Simulación", "Docencia", "Apuntes"] },
    { name: { es: "Libro: Simulación discreta con Witness (Izquierdo, García y Ortega, 2008)", en: "Book: Discrete simulation with Witness (Izquierdo, García & Ortega, 2008, Spanish)" }, kind: "PDF", url: "descargas/simulacion_discreta_witness_izquierdo_garcia_ortega_2008.pdf",
      tags: ["Simulación", "Docencia", "Apuntes"] },
    { name: { es: "Transparencias: Programación lineal. Introducción", en: "Slides: Introduction to linear programming (Spanish)" }, kind: "PDF", url: "descargas/programacion_lineal_introduccion_ag.pdf",
      tags: ["Programación lineal", "Docencia", "Transparencias"] },
    { name: { es: "Transparencias: Programación lineal entera. Introducción", en: "Slides: Introduction to integer linear programming (Spanish)" }, kind: "PDF", url: "descargas/programacion_lineal_entera_introduccion_ag.pdf",
      tags: ["Programación lineal", "Docencia", "Transparencias"] },
    { name: { es: "Transparencias: Linear Programming with Python (inglés)", en: "Slides: Linear Programming with Python" }, kind: "PDF", url: "descargas/linear_programming_python_ag.pdf",
      tags: ["Programación lineal", "Python", "Docencia", "Transparencias"] }
  ],

  /* Apuntes interactivos de Programación Lineal: se copian solos desde el repo
     apuntes-pl (carpeta html/) a la carpeta apuntes/ mediante una GitHub Action.
     La lista se lee de apuntes/manifest.json. Aquí solo se ponen las etiquetas. */
  apuntes: {
    manifest: "apuntes/manifest.json",
    tags: ["Programación lineal", "Docencia", "Interactivo"],
    extraTags: {
      "simplex_tablas.html": ["Simplex"],
      "teorema_fundamental.html": ["Teorema fundamental", "2D"],
      "teorema_fundamental_3d.html": ["Teorema fundamental", "3D"]
    }
  }
};
