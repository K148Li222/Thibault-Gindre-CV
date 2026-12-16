// Verified Candidate Data for Thibault Gindre (EN / FR / DE)
// Strictly synchronized with CV_Thibault_Gindre_1_page.pdf, CV_Thibault_Gindre_2_pages.pdf, and candidate_facts.json.
// Zero em-dashes or en-dashes.

window.CV_DATA = {
  en: {
    brandSub: "Engineering Portfolio",
    nav: [
      { href: "#experience", label: "Experience" },
      { href: "#education", label: "Education" },
      { href: "#projects", label: "Projects" },
      { href: "#leadership", label: "Awards" },
      { href: "#skills", label: "Skills" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      availability: "Graduating March 2027 | Seeking full-time role in Switzerland",
      permit: "EU/EFTA Citizen | Swiss Permit B eligible (no quota)",
      title: "Mechanical, Systems & AI-Driven CAD Automation Engineer",
      location: "KIT (M.Sc.) & Arts et Metiers ParisTech (M.Eng.) | Relocating to Switzerland",
      summary: "Multilingual mechanical engineer, curious by nature and always pushing further. Rigorous and organized, I tackle complex problems and synthesize ideas clearly. I integrate easily into a team thanks to strong interpersonal skills. Graduating in March 2027, I am seeking a full-time role in Switzerland.",
      pdfFile: "assets/CV_Thibault_GINDRE_EN.pdf",
      pdfLabel: "Download 1-Page CV (EN)",
      fullPdfFile: "assets/CV_Thibault_GINDRE_EN_2pages.pdf",
      fullPdfLabel: "2-Page Detailed CV (EN)",
      emailLabel: "Direct Email",
      linkedinLabel: "LinkedIn",
      printLabel: "Print A4"
    },
    quickFacts: [
      { value: "~1,300 -> 100", label: "CAD parameters compressed via knowledge-based AI at DLR" },
      { value: "~50 / day", label: "Car concepts explored daily by AI agents (FreeCAD & Python)" },
      { value: "31 WVTA", label: "Vehicle approval rules checked automatically on 3D models" },
      { value: "4 Languages", label: "French C2, English C1, German C1, Italian C1" }
    ],
    cadStudio: {
      kicker: "LIVE 3D ENGINEERING VIEWPORT",
      title: "Interactive Parametric CAD & Hardware Digital Twins",
      subtitle: "Explore 3 live procedural 3D models inspired by my DLR thesis, CNES PERSEUS rocketry, and 5-axis CNC work. Drag to orbit in 3D and adjust parameters live.",
      sweepBtn: "AI Agent Sweep",
      wireframeBtn: "X-Ray / Shaded",
      resetViewBtn: "Reset 3D View",
      dragHint: "Drag to orbit 3D",
      models: [
        {
          id: "dlr_car",
          tabLabel: "01 / DLR AI Vehicle (WVTA)",
          badge: "DLR & KIT Master's Thesis",
          status: "WVTA 31/31 PASS",
          caption: "Knowledge-based parametric vehicle shell with real-time battery and H2 tank packaging refit.",
          param1Label: "Aero Roofline & Camber",
          param2Label: "Wheelbase & H2 Packaging",
          hudLabels: [
            { key: "Active Inputs", val: "100 -> ~1,300 derived" },
            { key: "H2 + Battery Fit", val: "Refitted in real time" },
            { key: "WVTA Rules", val: "31 / 31 PASS" }
          ]
        },
        {
          id: "pintle_injector",
          tabLabel: "02 / Rocket Pintle Injector",
          badge: "CNES PERSEUS & Latitude",
          status: "COAXIAL FLOW OK",
          caption: "270-degree cutaway rocket combustion chamber with coaxial pintle injector spray dynamics.",
          param1Label: "Pintle Stroke / Annular Gap",
          param2Label: "Nozzle Expansion & Swirl",
          hudLabels: [
            { key: "Architecture", val: "Coaxial Pintle (DFM)" },
            { key: "Propellant Flow", val: "Swirl + Axial Jet" },
            { key: "Campaigns", val: "PERSEUS & Test Bench" }
          ]
        },
        {
          id: "cnc_5axis",
          tabLabel: "03 / 5-Axis CNC Toolpath",
          badge: "Fusion 360 & PowerMill CAM",
          status: "COLLISION CLEAR",
          caption: "Twisted freeform helical surface with live 5-axis tool orientation vector along surface normals.",
          param1Label: "Helical Twist Pitch",
          param2Label: "Profile Fluting Depth",
          hudLabels: [
            { key: "Kinematics", val: "Simultaneous 5-Axis" },
            { key: "Surface", val: "Twisted Freeform Spline" },
            { key: "Collision Check", val: "Verified Clear" }
          ]
        }
      ]
    },
    sections: {
      experienceTitle: "Professional Experience",
      experienceSubtitle: "Applied aerospace & automotive R&D, rocket engine test benches, and industrial performance engineering.",
      educationTitle: "Education",
      educationSubtitle: "Franco-German double Master's degree in Mechanical & Industrial Engineering.",
      projectsTitle: "Engineering Projects",
      projectsSubtitle: "8 hands-on projects across Mechanical Design & Manufacturing, AI & Automation, and Robotics. Click any card to inspect details.",
      leadershipTitle: "Awards, Contests & Leadership",
      leadershipSubtitle: "Hackathon podiums, aerospace student leadership, safety operations, and long-term scouting commitment.",
      awardsHeading: "Awards & Contests",
      volunteeringHeading: "Leadership & Volunteering",
      skillsTitle: "Skills & Toolchain",
      skillsSubtitle: "CAD/PLM, mechanical design & simulation, manufacturing, software, and AI workflows.",
      skillSearchPlaceholder: "Filter CATIA, Siemens NX, Python, FreeCAD, Ollama...",
      languagesTitle: "Languages, Certifications & Interests",
      langCardTitle: "Languages (CEFR)",
      certCardTitle: "Certifications & Credentials",
      interestsCardTitle: "Interests, Sports & Arts"
    },
    expFilters: [
      { id: "all", label: "All" },
      { id: "cad_ai", label: "AI & CAD Automation" },
      { id: "testing", label: "Test Benches" },
      { id: "industrial", label: "Industrial & Data" }
    ],
    experiences: [
      {
        categories: ["cad_ai"],
        role: "Master's Thesis - AI-Driven Design Engineer",
        company: "German Aerospace Center (DLR) & KIT",
        sector: "Space industry",
        period: "Sep 2026 - Mar 2027",
        location: "Stuttgart, Germany",
        bullets: [
          "Build a knowledge-based AI system in Python and FreeCAD, compliant with 11 ISO, SAE and UN ECE standards.",
          "Cut the inputs defining a car concept from ~1,300 to ~100 parameters, letting the design rules derive the rest.",
          "Explore ~50 car shapes a day with AI agents, each with its battery and hydrogen tank packaging refitted.",
          "Catch approval issues at concept stage by checking the 3D model against 31 WVTA vehicle approval rules."
        ],
        tags: ["Python", "FreeCAD", "AI Agents", "Parametric CAD", "ISO / SAE / UN ECE", "WVTA"]
      },
      {
        categories: ["testing"],
        role: "Internship - Test Bench Engineer",
        company: "Latitude",
        sector: "Space industry",
        period: "Aug 2025 - Oct 2025",
        location: "Reims, France",
        bullets: [
          "Assembled, wired and pressure-tested fluid and pneumatic lines for rocket engine test benches.",
          "Instrumented benches with pressure, temperature and flow sensors for real-time bench monitoring.",
          "Traced bench failures to root cause on site and raised issue reports for the design team.",
          "Standardized how benches were assembled and maintained, through quality control."
        ],
        tags: ["Rocket Test Benches", "High/Low Pressure Fluids", "Pneumatics", "Sensors", "Root Cause Analysis", "Quality Control"]
      },
      {
        categories: ["industrial"],
        role: "Internship - Industrial Performance Engineer",
        company: "Latitude",
        sector: "Space industry",
        period: "Sep 2024 - Jan 2025",
        location: "Reims, France",
        bullets: [
          "Built cross-department tracking tools in Power BI, exposing bottlenecks in joint team reviews.",
          "Deployed project and production management software to plan tasks and track manufacturing progress.",
          "Automated financial reporting for investors with Power Query, cutting prep from ~2 days to ~2 hours.",
          "Analyzed payroll and turnover in a ~150-person scale-up through dashboards, flagging cost drifts."
        ],
        tags: ["Power BI", "Power Query", "Production Planning", "KPI Dashboards", "Scale-up Operations"]
      }
    ],
    education: [
      {
        school: "Karlsruhe Institute of Technology (KIT)",
        degree: "Master of Science (M.Sc.) - Mechanical Engineering",
        period: "Sep 2024 - Mar 2027",
        location: "Karlsruhe, Germany",
        summary: "Franco-German double Master's degree combining microsystems, engineering data science, safety engineering, and global production.",
        courses: [
          "Modeling, Simulation and Design",
          "Engineering Data Science",
          "Mathematical Methods",
          "Microsystem Design and Manufacturing",
          "Nanotechnology",
          "Safety Engineering",
          "Global Production",
          "Supply Chain",
          "Intralogistics",
          "Warehousing"
        ]
      },
      {
        school: "Arts et Metiers ParisTech (ENSAM)",
        degree: "Master of Engineering (M.Eng.) - Mechanical & Industrial Engineering",
        period: "Sep 2022 - Mar 2027",
        location: "Lille & Paris, France",
        summary: "Broad French engineering curriculum centered on mechanical design, FEA, manufacturing processes, automation, and industrial management.",
        courses: [
          "Product Design",
          "CAD & System Design",
          "Finite Element Analysis",
          "Solid Mechanics",
          "Materials Science",
          "Additive Manufacturing",
          "Electronics & Automation",
          "Computer Science",
          "Thermodynamics",
          "Fluid Mechanics",
          "Management"
        ]
      },
      {
        compact: true,
        school: "Lycee Marie Curie",
        degree: "CPGE Physique & Technologie (PT) - Preparatory Classes for Engineering Grandes Ecoles",
        period: "Sep 2019 - Jul 2022",
        location: "Nogent-sur-Oise (Oise), France",
        summary: "Intensive two-year foundation in mathematics, physics, industrial engineering sciences, and mechanical design.",
        courses: []
      }
    ],
    projectFilters: [
      { id: "all", label: "All (8)" },
      { id: "mechanical", label: "Mechanical & CAM" },
      { id: "ai_software", label: "AI & Automation" },
      { id: "robotics", label: "Studies & Robotics" }
    ],
    projects: [
      {
        category: "mechanical",
        categoryLabel: "Mechanical Design & Manufacturing",
        title: "Reduced-scale steam boiler build - Arts et Metiers ParisTech",
        subtitle: "CAD/CAM, machining & project treasury",
        period: "Sep 2023 - Dec 2026",
        bullets: [
          "Modeled the boiler and its steel support frame in Onshape as the class graduation piece.",
          "Managed budget and procurement, and machined hand-cast foundry parts with CATIA V5 and PowerMill."
        ],
        tags: ["Onshape", "CATIA V5", "PowerMill CAM", "Foundry", "Budget & Procurement"]
      },
      {
        category: "mechanical",
        categoryLabel: "Mechanical Design & Manufacturing",
        title: "Automated medication dispenser - KIT",
        subtitle: "Product development & electromechanical design",
        period: "Oct 2025 - Mar 2026",
        bullets: [
          "Designed and built a working prototype in 6 months, from 3D CAD assemblies to rapid prototyping.",
          "Turned user and safety requirements into electromechanical actuation, validated on a demonstrator."
        ],
        tags: ["3D CAD", "Rapid Prototyping", "Electromechanical", "Safety Requirements"]
      },
      {
        category: "mechanical",
        categoryLabel: "Mechanical Design & Manufacturing",
        title: "Twisted wooden cane - Arts et Metiers ParisTech",
        subtitle: "Freeform CAD & 5-axis machining",
        period: "Mar 2023 - Jun 2023",
        bullets: [
          "Modeled the cane's twisted shape in Fusion 360 as a gift for a professor with a disability.",
          "Programmed the 5-axis CNC toolpaths needed to machine it."
        ],
        tags: ["Fusion 360", "Freeform CAD", "5-Axis CNC", "CAM"]
      },
      {
        category: "ai_software",
        categoryLabel: "AI, Software & Automation",
        title: "Self-hosted AI lab - Personal project",
        subtitle: "AI-driven development & local models",
        period: "Sep 2025 - Dec 2026",
        bullets: [
          "Set up a private cloud running local LLMs with Ollama, keeping engineering code and data on-site.",
          "Used AI coding agents on local models to build and test Python engineering tools faster."
        ],
        tags: ["Ollama", "Local LLMs", "AI Coding Agents", "Python", "Private Cloud"]
      },
      {
        category: "ai_software",
        categoryLabel: "AI, Software & Automation",
        title: "Industrial line monitoring system - Arts et Metiers ParisTech",
        subtitle: "Sensors, embedded C/C++ & SQL",
        period: "Sep 2024 - Jun 2025",
        bullets: [
          "Connected sensors, Arduino C/C++ boards and an SQL database server into one end-to-end data chain.",
          "Displayed live cycle times and anomalies in a web dashboard for real-time production tracking."
        ],
        tags: ["Arduino C/C++", "Sensors", "SQL", "Web Dashboard", "IoT"]
      },
      {
        category: "ai_software",
        categoryLabel: "AI, Software & Automation",
        title: "Optimization & machine learning solvers - Arts et Metiers ParisTech",
        subtitle: "Python, NumPy & robot vision",
        period: "Sep 2022 - Jan 2023",
        bullets: [
          "Coded constrained optimization and regression algorithms from scratch in Python and NumPy.",
          "Trained KNN object recognition on camera images to guide a robot arm picking parts on a production line."
        ],
        tags: ["Python", "NumPy", "Constrained Optimization", "KNN Vision", "Robotics"]
      },
      {
        category: "robotics",
        categoryLabel: "Engineering Studies & Robotics",
        title: "Colossus firefighting robot study - Academic project",
        subtitle: "Battery, belt & pump sizing",
        period: "Sep 2021 - Jun 2022",
        bullets: [
          "Sized the batteries, belt forces and water pump of the robot used in the Notre-Dame fire.",
          "Estimated the pump power needed to reach the ~45 m roof of the cathedral."
        ],
        tags: ["Hydraulics", "Power Sizing", "Mechanical Transmission", "Batteries"]
      },
      {
        category: "robotics",
        categoryLabel: "Engineering Studies & Robotics",
        title: "Low-altitude measurement drone - Academic project",
        subtitle: "Flight mechanics & wing optimization",
        period: "Sep 2020 - Jun 2021",
        bullets: [
          "Modeled the drone's flight with equations of motion and wing lift calculations.",
          "Optimized the wing shape by solving the lift equations numerically."
        ],
        tags: ["Aerodynamics", "Flight Mechanics", "Numerical Optimization", "UAV"]
      }
    ],
    awards: [
      {
        title: "AMJE Defense Hackathon",
        rank: "2nd / 41 teams",
        period: "Oct 2025 - Nov 2025",
        bullets: [
          "Reached the final against Centrale Lyon and ENS Paris-Saclay on reindustrializing France's defense industry.",
          "Tackled challenges from ALTEN and the Arts et Metiers Foundation on digital twins and defense production."
        ]
      },
      {
        title: "Gadz'athon Hackathon",
        rank: "1st / 30 teams",
        period: "Jun 2024",
        bullets: [
          "Won first prize by designing a repair-and-reuse workshop for companies, pitching it to industry sponsors.",
          "Solved a real company problem in 3 days, with partners such as Alstom, EDF, Hermes and L'Oreal."
        ]
      },
      {
        title: "French Robotics Cup",
        rank: "~50 teams",
        period: "Sep 2014 - May 2015",
        bullets: [
          "Competed with a robot against ~50 school, university and club teams in head-to-head timed matches.",
          "Helped design and program a semi-autonomous robot handling cups, clapperboards and stairs."
        ]
      }
    ],
    leadership: [
      {
        org: "Scouts d'Europe",
        role: "Scout Leader (CEP1-certified)",
        period: "Sep 2008 - Dec 2026",
        bullets: [
          "Led a 24-child scout pack, managing weekly activities and camps as a CEP1-certified leader.",
          "Spent 18 years in Scouts Unitaires de France, including 3 as leader and 2 as clan treasurer."
        ]
      },
      {
        org: "Gadz'Space - Arts et Metiers ParisTech",
        role: "Vice President - Student Aerospace Association",
        period: "Jan 2023 - Sep 2024",
        bullets: [
          "Co-led the association, coordinating student teams in the CNES CSpace and PERSEUS rocket programs.",
          "Redesigned and machined a coaxial pintle injector for a PERSEUS experimental rocket, applying DFM."
        ]
      },
      {
        org: "AEG - Arts et Metiers ParisTech",
        role: "Safety Manager - Student Gala",
        period: "Sep 2023 - Jun 2024",
        bullets: [
          "Led safety for a 3,000-guest gala over 6 months, from site layout to safety equipment and certification.",
          "Managed student safety teams, guards and subcontractors, working with firefighters and city hall."
        ]
      },
      {
        org: "Fondation La main a la pate",
        role: "Science Outreach Volunteer",
        period: "Sep 2022 - Jun 2023",
        bullets: [
          "Led hands-on science workshops in kindergarten classes, introducing physics and mechanics.",
          "Designed simple experiments such as friction-powered cars and a light-play magic box."
        ]
      }
    ],
    skillFilters: [
      { id: "all", label: "All" },
      { id: "cad_plm", label: "CAD & PLM" },
      { id: "design", label: "Design & CAE" },
      { id: "manufacturing", label: "Manufacturing" },
      { id: "software_ai", label: "Software & AI" }
    ],
    skillGroups: [
      {
        id: "cad_plm",
        title: "CAD & PLM",
        items: [
          { name: "CATIA V5 (Solid, Surface, Parts)", core: true },
          { name: "Siemens NX", core: true },
          { name: "Teamcenter", core: true },
          { name: "3DEXPERIENCE", core: true },
          { name: "FreeCAD", core: true },
          { name: "Fusion 360", core: false },
          { name: "Onshape", core: false }
        ]
      },
      {
        id: "design",
        title: "Design & Simulation",
        items: [
          { name: "Parametric CAD", core: true },
          { name: "CAD automation & validation", core: true },
          { name: "GD&T / ISO GPS", core: true },
          { name: "Abaqus FEA", core: false },
          { name: "MATLAB / Simulink", core: false }
        ]
      },
      {
        id: "manufacturing",
        title: "Manufacturing & Hardware",
        items: [
          { name: "PowerMill CAM", core: true },
          { name: "Fusion 360 CAM", core: true },
          { name: "5-axis CNC machining", core: false },
          { name: "Sheet metal", core: false },
          { name: "KiCad PCB design", core: false },
          { name: "CES EduPack", core: false }
        ]
      },
      {
        id: "software_ai",
        title: "Software, Data & AI",
        items: [
          { name: "Python", core: true },
          { name: "LLM workflows", core: true },
          { name: "AI coding agents", core: true },
          { name: "Ollama (Local LLMs)", core: true },
          { name: "C / C++", core: false },
          { name: "SQL", core: false },
          { name: "Git / GitLab CI/CD", core: true },
          { name: "Power BI & Power Query", core: true }
        ]
      }
    ],
    languages: [
      { name: "French", level: "C2 - Native", pct: 100 },
      { name: "English", level: "C1 - TOEIC", pct: 92 },
      { name: "German", level: "C1 - TestDaF (KIT & DLR)", pct: 90 },
      { name: "Italian", level: "C1 - Fluent", pct: 86 }
    ],
    certifications: [
      "TOEIC (Certified English C1)",
      "TestDaF (Certified German C1)",
      "PSC1 & EPI (First Aid & Fire Safety)",
      "Driving license (Category B)",
      "EU/EFTA Citizen - Swiss Permit B eligible without quota"
    ],
    interests: {
      domainsLabel: "Engineering & Domains",
      domains: ["Rocketry", "Robotics", "AI", "Technology", "Industrial sovereignty", "Finance & entrepreneurship", "Economic news", "Reading"],
      sportsLabel: "Sports & Arts",
      sports: ["Judo", "Running", "Cycling", "Swimming", "Chess", "Improv theater"]
    },
    contact: {
      title: "Available from March 2027 across Switzerland",
      body: "Open to full-time roles in Mechanical Design, R&D, CAD Automation, Robotics, Industrial or Product Engineering in Zurich, Vaud, Geneva, Basel, Zug, Neuchatel, or Bern.",
      primaryBtn: "Send an Email",
      secondaryBtn: "Connect on LinkedIn",
      cvBtn: "Download 1-Page CV"
    }
  },

  fr: {
    brandSub: "Portfolio Ingenieur",
    nav: [
      { href: "#experience", label: "Experiences" },
      { href: "#education", label: "Formation" },
      { href: "#projects", label: "Projets" },
      { href: "#leadership", label: "Prix & Engagements" },
      { href: "#skills", label: "Competences" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      availability: "Diplome en mars 2027 | Recherche CDI en Suisse",
      permit: "Citoyen UE/AELE | Eligible Permis B suisse sans quota",
      title: "Ingenieur Mecanique, Systemes & Automatisation CAO par l'IA",
      location: "Double Master KIT (M.Sc.) & Arts et Metiers ParisTech (M.Eng.) | Relocation Suisse",
      summary: "Ingenieur mecanique multilingue, curieux de nature et toujours motive pour aller plus loin. Rigoureux et organise, j'aborde les problemes complexes avec methode et synthetise clairement mes idees. Je m'integre facilement dans une equipe grace a un bon sens relationnel. Diplome en mars 2027, je recherche un poste en CDI en Suisse.",
      pdfFile: "assets/CV_Thibault_GINDRE_FR.pdf",
      pdfLabel: "Telecharger le CV 1 page (FR)",
      fullPdfFile: "assets/CV_Thibault_GINDRE_EN_2pages.pdf",
      fullPdfLabel: "CV detaille 2 pages (EN)",
      emailLabel: "Ecrire un email",
      linkedinLabel: "LinkedIn",
      printLabel: "Imprimer A4"
    },
    quickFacts: [
      { value: "~1 300 -> 100", label: "Parametres CAO reduits via IA a base de regles au DLR" },
      { value: "~50 / jour", label: "Formes de vehicules explorees par agents IA (FreeCAD & Python)" },
      { value: "31 regles WVTA", label: "Regles d'homologation verifiees automatiquement en 3D" },
      { value: "4 Langues", label: "Francais C2, Anglais C1, Allemand C1, Italien C1" }
    ],
    cadStudio: {
      kicker: "VIEWPORT 3D D'INGENIERIE EN DIRECT",
      title: "CAO Parametrique Interactive & Jumeaux Numeriques",
      subtitle: "Explorez 3 modeles 3D proceduraux inspires de mon memoire au DLR, de la propulsion PERSEUS et de l'usinage CNC 5 axes. Glissez pour pivoter en 3D et ajustez les parametres.",
      sweepBtn: "Exploration Agent IA",
      wireframeBtn: "Rayons X / Ombre",
      resetViewBtn: "Reinitialiser 3D",
      dragHint: "Glisser pour pivoter en 3D",
      models: [
        {
          id: "dlr_car",
          tabLabel: "01 / Vehicule IA DLR (WVTA)",
          badge: "Memoire DLR & KIT",
          status: "WVTA 31/31 VALIDE",
          caption: "Carrosserie parametrique pilotee par regles avec re-agencement temps reel batterie et reservoirs H2.",
          param1Label: "Ligne de Toit & Aero",
          param2Label: "Empattement & Packaging H2",
          hudLabels: [
            { key: "Entrees actives", val: "100 -> ~1 300 derives" },
            { key: "Packaging H2 + Bat.", val: "Ajuste en temps reel" },
            { key: "Regles WVTA", val: "31 / 31 VALIDE" }
          ]
        },
        {
          id: "pintle_injector",
          tabLabel: "02 / Injecteur Pintle Fusee",
          badge: "CNES PERSEUS & Latitude",
          status: "FLUX COAXIAL OK",
          caption: "Coupe 270 degres d'une chambre moteur-fusee avec injecteur coaxial Pintle et dynamique de jet.",
          param1Label: "Course Pintle / Jeu Annulaire",
          param2Label: "Divergent & Angle Swirl",
          hudLabels: [
            { key: "Architecture", val: "Pintle Coaxial (DFM)" },
            { key: "Ecoulement", val: "Nappe Axiale + Cone" },
            { key: "Campagnes", val: "PERSEUS & Banc d'Essai" }
          ]
        },
        {
          id: "cnc_5axis",
          tabLabel: "03 / Parcours CNC 5 Axes",
          badge: "Fusion 360 & PowerMill FAO",
          status: "ZERO COLLISION",
          caption: "Surface helicoidale libre avec vecteur outil 5 axes oriente en continu selon la normale.",
          param1Label: "Pas de Torsion Helicoidale",
          param2Label: "Profondeur de Cannelure",
          hudLabels: [
            { key: "Cinematique", val: "5 Axes Simultanes" },
            { key: "Surface", val: "Spline Surfacique Libre" },
            { key: "Controle Collision", val: "Trajectoire Validee" }
          ]
        }
      ]
    },
    sections: {
      experienceTitle: "Experiences Professionnelles",
      experienceSubtitle: "R&D aerospatiale et automobile, bancs d'essais moteurs-fusees et performance industrielle.",
      educationTitle: "Formation",
      educationSubtitle: "Double diplome franco-allemand en Genie Mecanique et Industriel.",
      projectsTitle: "Projets d'Ingenierie",
      projectsSubtitle: "8 projets concrets en Conception Mecanique & Usinage, IA & Automatisation, et Robotique. Cliquez sur une carte pour l'ouvrir.",
      leadershipTitle: "Prix, Concours & Leadership",
      leadershipSubtitle: "Podiums hackathons, direction associative spatiale, securite evenementielle et engagement scout.",
      awardsHeading: "Prix & Concours",
      volunteeringHeading: "Leadership & Benevolat",
      skillsTitle: "Competences & Outils",
      skillsSubtitle: "CAO/PLM, conception mecanique et simulation, fabrication, logiciel et workflows IA.",
      skillSearchPlaceholder: "Filtrer CATIA, Siemens NX, Python, FreeCAD, Ollama...",
      languagesTitle: "Langues, Certifications & Centres d'interet",
      langCardTitle: "Langues (CECR)",
      certCardTitle: "Certifications & Habilitations",
      interestsCardTitle: "Interets, Sports & Arts"
    },
    expFilters: [
      { id: "all", label: "Tout" },
      { id: "cad_ai", label: "IA & Automatisation CAO" },
      { id: "testing", label: "Bancs d'Essais" },
      { id: "industrial", label: "Industriel & Data" }
    ],
    experiences: [
      {
        categories: ["cad_ai"],
        role: "Projet de Fin d'Etudes - AI-Driven Design Engineer",
        company: "Centre Aerospatial Allemand (DLR) & KIT",
        sector: "Industrie spatiale",
        period: "Sep 2026 - Mar 2027",
        location: "Stuttgart, Allemagne",
        bullets: [
          "Developpement d'un systeme d'IA a base de connaissances en Python et FreeCAD conforme a 11 normes ISO, SAE et UN ECE.",
          "Reduction des parametres d'entree d'un concept vehicule de ~1 300 a ~100, les regles de conception derivant le reste.",
          "Exploration de ~50 formes de vehicules par jour via des agents IA, avec re-agencement batterie et reservoir hydrogene.",
          "Detection precoce des non-conformites d'homologation en verifiant le modele 3D contre 31 regles WVTA."
        ],
        tags: ["Python", "FreeCAD", "Agents IA", "CAO Parametrique", "ISO / SAE / UN ECE", "WVTA"]
      },
      {
        categories: ["testing"],
        role: "Stage - Ingenieur Bancs d'Essais",
        company: "Latitude",
        sector: "Industrie spatiale",
        period: "Aout 2025 - Oct 2025",
        location: "Reims, France",
        bullets: [
          "Assemblage, cablage et tests sous pression de lignes fluides et pneumatiques pour bancs d'essais moteurs-fusees.",
          "Instrumentation des bancs avec capteurs de pression, temperature et debit pour le suivi en temps reel.",
          "Analyse cause racine des pannes sur site et redaction de fiches d'anomalies pour l'equipe conception.",
          "Standardisation du montage et de la maintenance des bancs via des controles qualite."
        ],
        tags: ["Bancs d'Essais", "Fluides Haute/Basse Pression", "Pneumatique", "Capteurs", "Diagnostic", "Qualite"]
      },
      {
        categories: ["industrial"],
        role: "Stage - Ingenieur Performance Industrielle",
        company: "Latitude",
        sector: "Industrie spatiale",
        period: "Sep 2024 - Jan 2025",
        location: "Reims, France",
        bullets: [
          "Creation d'outils de suivi inter-departements sous Power BI revelant les goulots en revues d'equipes.",
          "Deploiement d'un logiciel de gestion de projets et production pour planifier les taches et suivre la fabrication.",
          "Automatisation du reporting financier investisseurs via Power Query, reduisant la preparation de ~2 jours a ~2 heures.",
          "Analyse de la masse salariale et du turnover dans une scale-up de ~150 personnes via tableaux de bord."
        ],
        tags: ["Power BI", "Power Query", "Gestion de Production", "Tableaux de bord", "Operations"]
      }
    ],
    education: [
      {
        school: "Karlsruhe Institute of Technology (KIT)",
        degree: "Master of Science (M.Sc.) - Genie Mecanique",
        period: "Sep 2024 - Mar 2027",
        location: "Karlsruhe, Allemagne",
        summary: "Double Master franco-allemand combinant microsystemes, science des donnees pour l'ingenieur, securite des machines et production globale.",
        courses: [
          "Modelisation, Simulation et Conception",
          "Engineering Data Science",
          "Methodes Mathematiques",
          "Conception & Fabrication Microsystemes",
          "Nanotechnologie",
          "Securite Technique (CE / ISO 12100)",
          "Global Production",
          "Supply Chain",
          "Intralogistique",
          "Systemes de Stockage"
        ]
      },
      {
        school: "Arts et Metiers ParisTech (ENSAM)",
        degree: "Diplome d'Ingenieur (M.Eng.) - Genie Mecanique & Industriel",
        period: "Sep 2022 - Mar 2027",
        location: "Lille & Paris, France",
        summary: "Formation d'ingenieur generaliste orientee conception mecanique, calcul elements finis, procedes de fabrication, automatisme et gestion industrielle.",
        courses: [
          "Conception Produit",
          "CAO & Conception Systemes",
          "Elements Finis (FEA)",
          "Mecanique des Solides",
          "Science des Materiaux",
          "Fabrication Additive",
          "Electronique & Automatisme",
          "Informatique",
          "Thermodynamique",
          "Mecanique des Fluides",
          "Management"
        ]
      },
      {
        compact: true,
        school: "Lycee Marie Curie",
        degree: "CPGE Physique & Technologie (PT) - Classes Preparatoires aux Grandes Ecoles",
        period: "Sep 2019 - Juil 2022",
        location: "Nogent-sur-Oise (Oise), France",
        summary: "Formation scientifique intensive en mathematiques, physique, sciences industrielles de l'ingenieur et conception mecanique.",
        courses: []
      }
    ],
    projectFilters: [
      { id: "all", label: "Tous (8)" },
      { id: "mechanical", label: "Mecanique & FAO" },
      { id: "ai_software", label: "IA & Automatisation" },
      { id: "robotics", label: "Etudes & Robotique" }
    ],
    projects: [
      {
        category: "mechanical",
        categoryLabel: "Conception Mecanique & Fabrication",
        title: "Chaudiere a vapeur a echelle reduite - Arts et Metiers ParisTech",
        subtitle: "CAO/FAO, usinage et tresorerie projet",
        period: "Sep 2023 - Dec 2026",
        bullets: [
          "Modelisation de la chaudiere et de son chassi acier sous Onshape comme piece de fin de promotion.",
          "Gestion du budget et des achats, et usinage des pieces de fonderie sous CATIA V5 et PowerMill."
        ],
        tags: ["Onshape", "CATIA V5", "PowerMill FAO", "Fonderie", "Budget & Achats"]
      },
      {
        category: "mechanical",
        categoryLabel: "Conception Mecanique & Fabrication",
        title: "Distributeur automatise de medicaments - KIT",
        subtitle: "Developpement produit et conception electromecanique",
        period: "Oct 2025 - Mar 2026",
        bullets: [
          "Conception et realisation d'un prototype fonctionnel en 6 mois, des assemblages CAO 3D au prototypage rapide.",
          "Traduction des exigences utilisateur et securite en actionnement electromecanique valide sur demonstrateur."
        ],
        tags: ["CAO 3D", "Prototypage Rapide", "Electromecanique", "Securite"]
      },
      {
        category: "mechanical",
        categoryLabel: "Conception Mecanique & Fabrication",
        title: "Canne en bois torsadee - Arts et Metiers ParisTech",
        subtitle: "CAO surfacique et usinage 5 axes",
        period: "Mar 2023 - Juin 2023",
        bullets: [
          "Modelisation de la forme torsadee sous Fusion 360 pour offrir a un professeur en situation de handicap.",
          "Programmation des parcours d'usinage CNC 5 axes."
        ],
        tags: ["Fusion 360", "CAO Surfacique", "CNC 5 axes", "FAO"]
      },
      {
        category: "ai_software",
        categoryLabel: "IA, Logiciel & Automatisation",
        title: "Laboratoire IA auto-heberge - Projet personnel",
        subtitle: "Developpement pilote par l'IA et modeles locaux",
        period: "Sep 2025 - Dec 2026",
        bullets: [
          "Deploiement d'un cloud prive executant des LLM locaux avec Ollama, gardant code et donnees d'ingenierie sur site.",
          "Utilisation d'agents de codage IA sur modeles locaux pour concevoir et tester plus vite des outils Python."
        ],
        tags: ["Ollama", "LLM Locaux", "Agents IA", "Python", "Cloud Prive"]
      },
      {
        category: "ai_software",
        categoryLabel: "IA, Logiciel & Automatisation",
        title: "Systeme de suivi de ligne industrielle - Arts et Metiers ParisTech",
        subtitle: "Capteurs, C/C++ embarque & SQL",
        period: "Sep 2024 - Juin 2025",
        bullets: [
          "Connexion de capteurs, cartes Arduino C/C++ et serveur SQL au sein d'une chaine d'acquisition complete.",
          "Affichage en direct des temps de cycle et anomalies dans un tableau de bord web."
        ],
        tags: ["Arduino C/C++", "Capteurs", "SQL", "Dashboard Web", "IoT"]
      },
      {
        category: "ai_software",
        categoryLabel: "IA, Logiciel & Automatisation",
        title: "Solveurs d'optimisation et Machine Learning - Arts et Metiers ParisTech",
        subtitle: "Python, NumPy et vision robotique",
        period: "Sep 2022 - Jan 2023",
        bullets: [
          "Codage from scratch d'algorithmes d'optimisation sous contraintes et de regression en Python et NumPy.",
          "Entrainement d'un classifieur KNN sur images camera pour guider un bras robotise sur ligne de production."
        ],
        tags: ["Python", "NumPy", "Optimisation", "Vision KNN", "Robotique"]
      },
      {
        category: "robotics",
        categoryLabel: "Etudes d'Ingenierie & Robotique",
        title: "Etude du robot pompier Colossus - Projet academique",
        subtitle: "Dimensionnement batteries, courroies et pompe",
        period: "Sep 2021 - Juin 2022",
        bullets: [
          "Dimensionnement des batteries, efforts de courroies et pompe a eau du robot intervenu a Notre-Dame.",
          "Estimation de la puissance de pompe requise pour atteindre les ~45 m de la toiture."
        ],
        tags: ["Hydraulique", "Dimensionnement", "Transmission", "Batteries"]
      },
      {
        category: "robotics",
        categoryLabel: "Etudes d'Ingenierie & Robotique",
        title: "Drone de mesure basse altitude - Projet academique",
        subtitle: "Mecanique du vol et optimisation d'aile",
        period: "Sep 2020 - Juin 2021",
        bullets: [
          "Modelisation du vol par equations du mouvement et calcul de portance.",
          "Optimisation numerique du profil d'aile a partir des equations de portance."
        ],
        tags: ["Aerodynamique", "Mecanique du Vol", "Optimisation Numerique", "Drone"]
      }
    ],
    awards: [
      {
        title: "Hackathon AMJE Defense",
        rank: "2e / 41 equipes",
        period: "Oct 2025 - Nov 2025",
        bullets: [
          "Finaliste face a Centrale Lyon et l'ENS Paris-Saclay sur la reindustrialisation de l'industrie de defense.",
          "Resolution de defis proposes par ALTEN et la Fondation Arts et Metiers sur les jumeaux numeriques."
        ]
      },
      {
        title: "Hackathon Gadz'athon",
        rank: "1er / 30 equipes",
        period: "Juin 2024",
        bullets: [
          "1er prix pour la conception d'un atelier de reparation et reemploi pour entreprises, presente a des sponsors industriels.",
          "Resolution d'un cas reel en 3 jours avec des partenaires tels qu'Alstom, EDF, Hermes et L'Oreal."
        ]
      },
      {
        title: "Coupe de France de Robotique",
        rank: "~50 equipes",
        period: "Sep 2014 - Mai 2015",
        bullets: [
          "Participation en matchs chronometres face a environ 50 equipes d'ecoles, universites et clubs.",
          "Contribution a la conception et programmation d'un robot semi-autonome (gobelets, claps, marches)."
        ]
      }
    ],
    leadership: [
      {
        org: "Scouts d'Europe",
        role: "Chef Scout (certifie CEP1)",
        period: "Sep 2008 - Dec 2026",
        bullets: [
          "Encadrement d'une meute de 24 enfants : activites hebdomadaires et camps en tant que chef certifie CEP1.",
          "18 ans aux Scouts Unitaires de France, dont 3 ans comme chef et 2 ans comme tresorier de clan."
        ]
      },
      {
        org: "Gadz'Space - Arts et Metiers ParisTech",
        role: "Vice-President - Association Aerospatiale Etudiante",
        period: "Jan 2023 - Sep 2024",
        bullets: [
          "Co-direction de l'association et coordination des equipes etudiantes dans les programmes CNES CSpace et PERSEUS.",
          "Re-conception et usinage d'un injecteur coaxial Pintle pour une fusee experimentale PERSEUS en appliquant le DFM."
        ]
      },
      {
        org: "AEG - Arts et Metiers ParisTech",
        role: "Responsable Securite - Gala Etudiant",
        period: "Sep 2023 - Juin 2024",
        bullets: [
          "Pilotage de la securite d'un gala de 3 000 participants sur 6 mois, du plan de site a la certification.",
          "Coordination des equipes securite, vigiles, prestataires, pompiers et mairie."
        ]
      },
      {
        org: "Fondation La main a la pate",
        role: "Benevole Mediation Scientifique",
        period: "Sep 2022 - Juin 2023",
        bullets: [
          "Animation d'ateliers scientifiques pratiques en classes de maternelle pour initier a la physique et la mecanique.",
          "Creation d'experiences simples : voitures a friction et boite magique optique."
        ]
      }
    ],
    skillFilters: [
      { id: "all", label: "Tout" },
      { id: "cad_plm", label: "CAO & PLM" },
      { id: "design", label: "Conception & CAE" },
      { id: "manufacturing", label: "Fabrication" },
      { id: "software_ai", label: "Logiciel & IA" }
    ],
    skillGroups: [
      {
        id: "cad_plm",
        title: "CAO & PLM",
        items: [
          { name: "CATIA V5 (Solid, Surface, Parts)", core: true },
          { name: "Siemens NX", core: true },
          { name: "Teamcenter", core: true },
          { name: "3DEXPERIENCE", core: true },
          { name: "FreeCAD", core: true },
          { name: "Fusion 360", core: false },
          { name: "Onshape", core: false }
        ]
      },
      {
        id: "design",
        title: "Conception & Simulation",
        items: [
          { name: "CAO parametrique", core: true },
          { name: "Automatisation & validation CAO", core: true },
          { name: "GD&T / Cotation ISO GPS", core: true },
          { name: "Abaqus FEA", core: false },
          { name: "MATLAB / Simulink", core: false }
        ]
      },
      {
        id: "manufacturing",
        title: "Fabrication & Materiel",
        items: [
          { name: "PowerMill FAO", core: true },
          { name: "Fusion 360 FAO", core: true },
          { name: "Usinage CNC 5 axes", core: false },
          { name: "Tolerie", core: false },
          { name: "KiCad (conception PCB)", core: false },
          { name: "CES EduPack", core: false }
        ]
      },
      {
        id: "software_ai",
        title: "Logiciel, Data & IA",
        items: [
          { name: "Python", core: true },
          { name: "Workflows LLM", core: true },
          { name: "Agents de codage IA", core: true },
          { name: "Ollama (LLM locaux)", core: true },
          { name: "C / C++", core: false },
          { name: "SQL", core: false },
          { name: "Git / GitLab CI/CD", core: true },
          { name: "Power BI & Power Query", core: true }
        ]
      }
    ],
    languages: [
      { name: "Francais", level: "C2 - Langue maternelle", pct: 100 },
      { name: "Anglais", level: "C1 - TOEIC", pct: 92 },
      { name: "Allemand", level: "C1 - TestDaF (KIT & DLR)", pct: 90 },
      { name: "Italien", level: "C1 - Courant", pct: 86 }
    ],
    certifications: [
      "TOEIC (Anglais C1 certifie)",
      "TestDaF (Allemand C1 certifie)",
      "PSC1 & EPI (Secourisme et incendie)",
      "Permis de conduire B",
      "Citoyen UE/AELE - Eligible Permis B suisse sans quota"
    ],
    interests: {
      domainsLabel: "Ingenierie & Domaines",
      domains: ["Fusees", "Robotique", "IA", "Technologie", "Souverainete industrielle", "Finance & entrepreneuriat", "Actualite economique", "Lecture"],
      sportsLabel: "Sports & Arts",
      sports: ["Judo", "Course a pied", "Cyclisme", "Natation", "Echecs", "Theatre d'improvisation"]
    },
    contact: {
      title: "Disponible des mars 2027 partout en Suisse",
      body: "Ouvert aux postes en CDI en Conception Mecanique, R&D, Automatisation CAO, Robotique, Industrialisation ou Product Engineering a Zurich, Vaud, Geneve, Bale, Zoug, Neuchatel ou Berne.",
      primaryBtn: "Envoyer un email",
      secondaryBtn: "Profil LinkedIn",
      cvBtn: "Telecharger le CV 1 page"
    }
  },

  de: {
    brandSub: "Ingenieur-Portfolio",
    nav: [
      { href: "#experience", label: "Erfahrung" },
      { href: "#education", label: "Ausbildung" },
      { href: "#projects", label: "Projekte" },
      { href: "#leadership", label: "Auszeichnungen" },
      { href: "#skills", label: "Kompetenzen" },
      { href: "#contact", label: "Kontakt" }
    ],
    hero: {
      availability: "Abschluss Marz 2027 | Suche Festanstellung in der Schweiz",
      permit: "EU/EFTA-Buerger | Bewilligung B ohne Kontingent",
      title: "Maschinenbau-, System- & KI-gestuetzter CAD-Automatisierungsingenieur",
      location: "Doppelmaster KIT (M.Sc.) & Arts et Metiers ParisTech (M.Eng.) | Umzug in die Schweiz",
      summary: "Mehrsprachiger Maschinenbauingenieur, von Natur aus neugierig und stets bestrebt, weiterzudenken. Strukturiert und sorgfaeltig loese ich komplexe Aufgaben und fasse Ergebnisse klar zusammen. Durch starke Teamfaehigkeit integriere ich mich schnell. Ab Marz 2027 suche ich eine Festanstellung in der Schweiz.",
      pdfFile: "assets/CV_Thibault_GINDRE_DE.pdf",
      pdfLabel: "1-Seiten-Lebenslauf laden (DE)",
      fullPdfFile: "assets/CV_Thibault_GINDRE_EN_2pages.pdf",
      fullPdfLabel: "Ausfuehrlicher 2-Seiten-CV (EN)",
      emailLabel: "Direkt per E-Mail",
      linkedinLabel: "LinkedIn",
      printLabel: "A4 Drucken"
    },
    quickFacts: [
      { value: "~1.300 -> 100", label: "CAD-Eingabeparameter durch KI-Regelwerk am DLR reduziert" },
      { value: "~50 / Tag", label: "Fahrzeugkonzepte taeglich durch KI-Agenten exploriert" },
      { value: "31 WVTA", label: "Typgenehmigungsregeln automatisch am 3D-Modell geprueft" },
      { value: "4 Sprachen", label: "Franzoesisch C2, Englisch C1, Deutsch C1, Italienisch C1" }
    ],
    cadStudio: {
      kicker: "LIVE 3D-INGENIEUR-VIEWPORT",
      title: "Interaktives Parametrisches CAD & Digitale Zwillinge",
      subtitle: "Erkunden Sie 3 prozedurale 3D-Modelle aus meiner DLR-Masterarbeit, der PERSEUS-Raketenentwicklung und 5-Achs-CNC-Bearbeitung. Zum Drehen ziehen und Parameter live anpassen.",
      sweepBtn: "KI-Agenten-Sweep",
      wireframeBtn: "Roentgen / Schattiert",
      resetViewBtn: "3D-Ansicht Reset",
      dragHint: "Ziehen fuer 3D-Orbit",
      models: [
        {
          id: "dlr_car",
          tabLabel: "01 / DLR KI-Fahrzeug (WVTA)",
          badge: "DLR & KIT Masterarbeit",
          status: "WVTA 31/31 OK",
          caption: "Wissensbasiertes Fahrzeugkonzept mit Echtzeit-Anpassung von Batteriepack und H2-Tanks.",
          param1Label: "Aero-Dachlinie & Woelbung",
          param2Label: "Radstand & H2-Packaging",
          hudLabels: [
            { key: "Aktive Parameter", val: "100 -> ~1.300 abgeleitet" },
            { key: "H2 + Batterie-Fit", val: "Echtzeit-Packaging" },
            { key: "WVTA-Regeln", val: "31 / 31 ERFUELLT" }
          ]
        },
        {
          id: "pintle_injector",
          tabLabel: "02 / Raketen-Pintle-Injektor",
          badge: "CNES PERSEUS & Latitude",
          status: "KOAXIALFLUSS OK",
          caption: "270-Grad-Schnittansicht einer Raketenbrennkammer mit koaxialem Pintle-Injektor und Stroemung.",
          param1Label: "Pintle-Hub / Ringspalt",
          param2Label: "Duesenexpansion & Drall",
          hudLabels: [
            { key: "Architektur", val: "Koaxial-Pintle (DFM)" },
            { key: "Treibstofffluss", val: "Drall + Axialstrahl" },
            { key: "Kampagnen", val: "PERSEUS & Pruefstand" }
          ]
        },
        {
          id: "cnc_5axis",
          tabLabel: "03 / 5-Achs-CNC-Bahn",
          badge: "Fusion 360 & PowerMill CAM",
          status: "KOLLISIONSFREI",
          caption: "Gedrehte Freiform-Helixflaeche mit live animiertem 5-Achs-Fraeskopf entlang der Normalen.",
          param1Label: "Helix-Steigung / Torsion",
          param2Label: "Profil-Nuttiefe",
          hudLabels: [
            { key: "Kinematik", val: "Simultan 5-Achsig" },
            { key: "Oberflaeche", val: "Freiform-Helixspline" },
            { key: "Kollisionscheck", val: "Geprueft & Frei" }
          ]
        }
      ]
    },
    sections: {
      experienceTitle: "Berufserfahrung",
      experienceSubtitle: "Angewandte Luft- und Raumfahrt-F&E, Raketentriebwerk-Pruefstaende und industrielle Leistungsoptimierung.",
      educationTitle: "Ausbildung",
      educationSubtitle: "Deutsch-franzoesischer Doppelmaster im Maschinenbau und Wirtschaftsingenieurwesen.",
      projectsTitle: "Ingenieurprojekte",
      projectsSubtitle: "8 Praxisprojekte aus Konstruktion & Fertigung, KI & Automatisierung sowie Robotik. Klicken zum Aufklappen.",
      leadershipTitle: "Auszeichnungen & Engagement",
      leadershipSubtitle: "Hackathon-Podien, Leitung des Raumfahrtvereins, Veranstaltungssicherheit und Pfadfinderleitung.",
      awardsHeading: "Preise & Wettbewerbe",
      volunteeringHeading: "Fuehrung & Ehrenamt",
      skillsTitle: "Kompetenzen & Werkzeuge",
      skillsSubtitle: "CAD/PLM, Konstruktion & Simulation, Fertigung, Software und KI-Workflows.",
      skillSearchPlaceholder: "Nach CATIA, Siemens NX, Python, FreeCAD, Ollama filtern...",
      languagesTitle: "Sprachen, Zertifikate & Interessen",
      langCardTitle: "Sprachen (GER)",
      certCardTitle: "Zertifikate & Nachweise",
      interestsCardTitle: "Interessen, Sport & Kultur"
    },
    expFilters: [
      { id: "all", label: "Alle" },
      { id: "cad_ai", label: "KI & CAD-Automatisierung" },
      { id: "testing", label: "Pruefstaende" },
      { id: "industrial", label: "Produktion & Daten" }
    ],
    experiences: [
      {
        categories: ["cad_ai"],
        role: "Masterarbeit - AI-Driven Design Engineer",
        company: "Deutsches Zentrum fuer Luft- und Raumfahrt (DLR) & KIT",
        sector: "Raumfahrtindustrie",
        period: "Sep 2026 - Mar 2027",
        location: "Stuttgart, Deutschland",
        bullets: [
          "Entwicklung eines wissensbasierten KI-Systems in Python und FreeCAD gemaess 11 ISO-, SAE- und UN-ECE-Normen.",
          "Reduktion der Eingabeparameter fuer ein Fahrzeugkonzept von ~1.300 auf ~100 durch automatische Regelableitung.",
          "Exploration von ~50 Fahrzeugformen pro Tag mit KI-Agenten samt angepasstem Batterie- und Wasserstofftank-Packaging.",
          "Fruehzeitige Erkennung von Zulassungsproblemen durch Pruefung des 3D-Modells gegen 31 WVTA-Vorschriften."
        ],
        tags: ["Python", "FreeCAD", "KI-Agenten", "Parametrisches CAD", "ISO / SAE / UN ECE", "WVTA"]
      },
      {
        categories: ["testing"],
        role: "Praktikum - Pruefstandsingenieur",
        company: "Latitude",
        sector: "Raumfahrtindustrie",
        period: "Aug 2025 - Okt 2025",
        location: "Reims, Frankreich",
        bullets: [
          "Montage, Verkabelung und Druckpruefung von Fluid- und Pneumatikleitungen fuer Raketentriebwerk-Pruefstaende.",
          "Instrumentierung mit Druck-, Temperatur- und Durchflusssensoren fuer die Echtzeitueberwachung.",
          "Ursachenanalyse von Stoerungen direkt vor Ort und Erstellung von Fehlerberichten fuer das Konstruktionsteam.",
          "Standardisierung von Montage und Wartung der Pruefstaende durch Qualitaetskontrollen."
        ],
        tags: ["Pruefstaende", "Hoch-/Niederdruck-Fluide", "Pneumatik", "Sensorik", "Fehleranalyse", "Qualitaet"]
      },
      {
        categories: ["industrial"],
        role: "Praktikum - Industrial Performance Engineer",
        company: "Latitude",
        sector: "Raumfahrtindustrie",
        period: "Sep 2024 - Jan 2025",
        location: "Reims, Frankreich",
        bullets: [
          "Aufbau abteilungsuebergreifender Power-BI-Tools zur Sichtbarmachung von Engpaessen in Team-Reviews.",
          "Einfuehrung einer Projekt- und Produktionsplanungssoftware zur Aufgaben- und Fertigungsverfolgung.",
          "Automatisierung des Investoren-Finanzreportings mit Power Query (Zeitersparnis von ~2 Tagen auf ~2 Stunden).",
          "Analyse von Personalkosten und Fluktuation in einem ~150-koepfigen Scale-up ueber Dashboards."
        ],
        tags: ["Power BI", "Power Query", "Produktionsplanung", "KPI-Dashboards", "Industrieprozesse"]
      }
    ],
    education: [
      {
        school: "Karlsruher Institut fuer Technologie (KIT)",
        degree: "Master of Science (M.Sc.) - Maschinenbau",
        period: "Sep 2024 - Mar 2027",
        location: "Karlsruhe, Deutschland",
        summary: "Deutsch-franzoesischer Doppelmaster mit Fokus auf Mikrosystemtechnik, Engineering Data Science, Sicherheitstechnik und globale Produktion.",
        courses: [
          "Modellbildung, Simulation & Konstruktion",
          "Engineering Data Science",
          "Mathematische Methoden",
          "Mikrosystemtechnik & Fertigung",
          "Nanotechnologie",
          "Sicherheitstechnik (CE / ISO 12100)",
          "Global Production",
          "Supply Chain",
          "Intralogistik",
          "Lagertechnik"
        ]
      },
      {
        school: "Arts et Metiers ParisTech (ENSAM)",
        degree: "Master of Engineering (M.Eng.) - Maschinenbau & Produktionstechnik",
        period: "Sep 2022 - Mar 2027",
        location: "Lille & Paris, Frankreich",
        summary: "Breites franzoesisches Ingenieurstudium mit Schwerpunkt Produktentwicklung, CAD, FEM, Fertigungsverfahren, Automatisierung und Management.",
        courses: [
          "Produktentwicklung",
          "CAD & Systemkonstruktion",
          "Finite-Elemente-Analyse (FEM)",
          "Festkoerpermechanik",
          "Werkstoffkunde",
          "Additive Fertigung",
          "Elektronik & Automatisierung",
          "Informatik",
          "Thermodynamik",
          "Stroemungsmechanik",
          "Management"
        ]
      },
      {
        compact: true,
        school: "Lycee Marie Curie",
        degree: "CPGE Physik & Technologie (PT) - Vorbereitungsklassen fuer Grandes Ecoles",
        period: "Sep 2019 - Jul 2022",
        location: "Nogent-sur-Oise (Oise), Frankreich",
        summary: "Intensives naturwissenschaftliches Grundstudium in Mathematik, Physik, Ingenieurwissenschaften und Konstruktion.",
        courses: []
      }
    ],
    projectFilters: [
      { id: "all", label: "Alle (8)" },
      { id: "mechanical", label: "Konstruktion & CAM" },
      { id: "ai_software", label: "KI & Automatisierung" },
      { id: "robotics", label: "Studien & Robotik" }
    ],
    projects: [
      {
        category: "mechanical",
        categoryLabel: "Konstruktion & Fertigung",
        title: "Miniatur-Dampfkesselbau - Arts et Metiers ParisTech",
        subtitle: "CAD/CAM, Zerspanung & Projektbudget",
        period: "Sep 2023 - Dez 2026",
        bullets: [
          "Modellierung des Dampfkessels und seines Stahlrahmens in Onshape als Abschlussprojekt des Jahrgangs.",
          "Budget- und Beschaffungsverantwortung sowie Zerspanung von Gussteilen mit CATIA V5 und PowerMill."
        ],
        tags: ["Onshape", "CATIA V5", "PowerMill CAM", "Gussbearbeitung", "Beschaffung"]
      },
      {
        category: "mechanical",
        categoryLabel: "Konstruktion & Fertigung",
        title: "Automatisierter Medikamentenspender - KIT",
        subtitle: "Produktentwicklung & Elektromechanik",
        period: "Okt 2025 - Mar 2026",
        bullets: [
          "Konstruktion und Bau eines Funktionsprototyps in 6 Monaten von der 3D-CAD-Baugruppe bis zum Rapid Prototyping.",
          "Umsetzung von Nutzer- und Sicherheitsanforderungen in elektromechanische Aktorik am Demonstrator."
        ],
        tags: ["3D-CAD", "Rapid Prototyping", "Elektromechanik", "Sicherheit"]
      },
      {
        category: "mechanical",
        categoryLabel: "Konstruktion & Fertigung",
        title: "Gedrehter Holzgehstock - Arts et Metiers ParisTech",
        subtitle: "Freiform-CAD & 5-Achs-Fraesen",
        period: "Mar 2023 - Jun 2023",
        bullets: [
          "Freiformmodellierung in Fusion 360 als Geschenk fuer einen Professor mit Behinderung.",
          "Programmierung der erforderlichen 5-Achs-CNC-Fraesbahnen."
        ],
        tags: ["Fusion 360", "Freiform-CAD", "5-Achs-CNC", "CAM"]
      },
      {
        category: "ai_software",
        categoryLabel: "KI, Software & Automatisierung",
        title: "Selbstgehostetes KI-Labor - Eigenprojekt",
        subtitle: "KI-gestuetzte Entwicklung & lokale Modelle",
        period: "Sep 2025 - Dez 2026",
        bullets: [
          "Aufbau einer Private Cloud mit lokalen LLMs ueber Ollama, sodass Code und Ingenieurdaten lokal bleiben.",
          "Einsatz von KI-Coding-Agenten auf lokalen Modellen zur schnelleren Entwicklung von Python-Tools."
        ],
        tags: ["Ollama", "Lokale LLMs", "KI-Agenten", "Python", "Private Cloud"]
      },
      {
        category: "ai_software",
        categoryLabel: "KI, Software & Automatisierung",
        title: "Ueberwachungssystem fuer Fertigungslinie - Arts et Metiers ParisTech",
        subtitle: "Sensorik, Embedded C/C++ & SQL",
        period: "Sep 2024 - Jun 2025",
        bullets: [
          "Integration von Sensoren, Arduino-C/C++-Boards und SQL-Datenbankserver in eine durchgaengige Datenkette.",
          "Echtzeitdarstellung von Zykluszeiten und Anomalien in einem Web-Dashboard."
        ],
        tags: ["Arduino C/C++", "Sensorik", "SQL", "Web-Dashboard", "IoT"]
      },
      {
        category: "ai_software",
        categoryLabel: "KI, Software & Automatisierung",
        title: "Optimierungs- und ML-Solver - Arts et Metiers ParisTech",
        subtitle: "Python, NumPy & Roboter-Vision",
        period: "Sep 2022 - Jan 2023",
        bullets: [
          "Implementierung von Optimierungs- und Regressionsalgorithmen von Grund auf in Python und NumPy.",
          "Training einer KNN-Objekterkennung auf Kamerabildern zur Fuehrung eines Roboterarms."
        ],
        tags: ["Python", "NumPy", "Optimierung", "KNN-Vision", "Robotik"]
      },
      {
        category: "robotics",
        categoryLabel: "Ingenieurstudien & Robotik",
        title: "Studie zum Loeschroboter Colossus - Studienprojekt",
        subtitle: "Batterie-, Riemen- & Pumpenauslegung",
        period: "Sep 2021 - Jun 2022",
        bullets: [
          "Auslegung von Batterien, Riemenkraeften und Wasserpumpe des Notre-Dame-Loeschroboters.",
          "Abschaetzung der noetigen Pumpenleistung fuer das ~45 m hohe Kathedralendach."
        ],
        tags: ["Hydraulik", "Auslegung", "Antriebstechnik", "Batterien"]
      },
      {
        category: "robotics",
        categoryLabel: "Ingenieurstudien & Robotik",
        title: "Tiefflug-Messdrohne - Studienprojekt",
        subtitle: "Flugmechanik & Fluegeloptimierung",
        period: "Sep 2020 - Jun 2021",
        bullets: [
          "Flugmodellierung mittels Bewegungsgleichungen und Auftriebsberechnungen.",
          "Numerische Optimierung der Fluegelgeometrie durch Loesen der Auftriebsgleichungen."
        ],
        tags: ["Aerodynamik", "Flugmechanik", "Numerische Optimierung", "Drohne"]
      }
    ],
    awards: [
      {
        title: "AMJE Defense Hackathon",
        rank: "2. Platz / 41 Teams",
        period: "Okt 2025 - Nov 2025",
        bullets: [
          "Finale gegen Centrale Lyon und ENS Paris-Saclay zur Reindustrialisierung der Verteidigungsindustrie.",
          "Bearbeitung von Challenges von ALTEN und der Stiftung Arts et Metiers zu digitalen Zwillingen."
        ]
      },
      {
        title: "Gadz'athon Hackathon",
        rank: "1. Platz / 30 Teams",
        period: "Jun 2024",
        bullets: [
          "Erster Preis fuer das Konzept einer Reparatur- und Wiederverwendungswerkstatt fuer Unternehmen.",
          "Loesung einer realen Industrieaufgabe in 3 Tagen mit Partnern wie Alstom, EDF, Hermes und L'Oreal."
        ]
      },
      {
        title: "Franzoesischer Robotik-Cup",
        rank: "~50 Teams",
        period: "Sep 2014 - Mai 2015",
        bullets: [
          "Wettbewerb gegen rund 50 Schul-, Hochschul- und Vereinsteams in zeitbegrenzten Matches.",
          "Mitentwicklung und Programmierung eines teilautonomen Roboters."
        ]
      }
    ],
    leadership: [
      {
        org: "Scouts d'Europe",
        role: "Pfadfinderleiter (CEP1-zertifiziert)",
        period: "Sep 2008 - Dez 2026",
        bullets: [
          "Leitung einer 24-koepfigen Gruppe inkl. woechentlicher Aktivitaeten und Lager als CEP1-zertifizierter Leiter.",
          "18 Jahre bei den Scouts Unitaires de France, davon 3 Jahre als Leiter und 2 Jahre als Kassenwart."
        ]
      },
      {
        org: "Gadz'Space - Arts et Metiers ParisTech",
        role: "Vizepraesident - Studentischer Raumfahrtverein",
        period: "Jan 2023 - Sep 2024",
        bullets: [
          "Mitleitung des Vereins und Koordination studentischer Teams in den CNES-Programmen CSpace und PERSEUS.",
          "Neukonstruktion und Fertigung eines koaxialen Pintle-Injektors fuer eine PERSEUS-Experimentalrakete nach DFM."
        ]
      },
      {
        org: "AEG - Arts et Metiers ParisTech",
        role: "Sicherheitsleiter - Studentengala",
        period: "Sep 2023 - Jun 2024",
        bullets: [
          "Sicherheitsverantwortung fuer eine Gala mit 3.000 Gaesten ueber 6 Monate bis zur Abnahme.",
          "Koordination von Sicherheitsteams, Dienstleistern, Feuerwehr und Stadtverwaltung."
        ]
      },
      {
        org: "Fondation La main a la pate",
        role: "Ehrenamtlicher MINT-Mentor",
        period: "Sep 2022 - Jun 2023",
        bullets: [
          "Durchfuehrung praktischer Wissenschafts-Workshops fuer Kindergartenkinder zu Physik und Mechanik.",
          "Entwicklung einfacher Experimente wie Reibungsautos und einer optischen Zauberbox."
        ]
      }
    ],
    skillFilters: [
      { id: "all", label: "Alle" },
      { id: "cad_plm", label: "CAD & PLM" },
      { id: "design", label: "Konstruktion & CAE" },
      { id: "manufacturing", label: "Fertigung" },
      { id: "software_ai", label: "Software & KI" }
    ],
    skillGroups: [
      {
        id: "cad_plm",
        title: "CAD & PLM",
        items: [
          { name: "CATIA V5 (Solid, Surface, Parts)", core: true },
          { name: "Siemens NX", core: true },
          { name: "Teamcenter", core: true },
          { name: "3DEXPERIENCE", core: true },
          { name: "FreeCAD", core: true },
          { name: "Fusion 360", core: false },
          { name: "Onshape", core: false }
        ]
      },
      {
        id: "design",
        title: "Konstruktion & Simulation",
        items: [
          { name: "Parametrisches CAD", core: true },
          { name: "CAD-Automatisierung & Validierung", core: true },
          { name: "GD&T / ISO GPS", core: true },
          { name: "Abaqus FEA", core: false },
          { name: "MATLAB / Simulink", core: false }
        ]
      },
      {
        id: "manufacturing",
        title: "Fertigung & Hardware",
        items: [
          { name: "PowerMill CAM", core: true },
          { name: "Fusion 360 CAM", core: true },
          { name: "5-Achs-CNC-Fraesen", core: false },
          { name: "Blechbearbeitung", core: false },
          { name: "KiCad PCB-Design", core: false },
          { name: "CES EduPack", core: false }
        ]
      },
      {
        id: "software_ai",
        title: "Software, Daten & KI",
        items: [
          { name: "Python", core: true },
          { name: "LLM-Workflows", core: true },
          { name: "KI-Coding-Agenten", core: true },
          { name: "Ollama (Lokale LLMs)", core: true },
          { name: "C / C++", core: false },
          { name: "SQL", core: false },
          { name: "Git / GitLab CI/CD", core: true },
          { name: "Power BI & Power Query", core: true }
        ]
      }
    ],
    languages: [
      { name: "Franzoesisch", level: "C2 - Muttersprache", pct: 100 },
      { name: "Englisch", level: "C1 - TOEIC", pct: 92 },
      { name: "Deutsch", level: "C1 - TestDaF (KIT & DLR)", pct: 90 },
      { name: "Italienisch", level: "C1 - Fliessend", pct: 86 }
    ],
    certifications: [
      "TOEIC (Englisch C1 zertifiziert)",
      "TestDaF (Deutsch C1 zertifiziert)",
      "PSC1 & EPI (Erste Hilfe & Brandschutz)",
      "Fuehrerschein Klasse B",
      "EU/EFTA-Buerger - Schweizer Bewilligung B ohne Kontingent"
    ],
    interests: {
      domainsLabel: "Technik & Themen",
      domains: ["Raketenbau", "Robotik", "KI", "Technologie", "Industrielle Souveraenitaet", "Finanzen & Unternehmertum", "Wirtschaft", "Lesen"],
      sportsLabel: "Sport & Kunst",
      sports: ["Judo", "Laufen", "Radfahren", "Schwimmen", "Schach", "Improvisationstheater"]
    },
    contact: {
      title: "Ab Marz 2027 in der gesamten Schweiz verfuegbar",
      body: "Offen fuer Festanstellungen in Konstruktion, F&E, CAD-Automatisierung, Robotik, Industrialisierung oder Product Engineering in Zuerich, Waadt, Genf, Basel, Zug, Neuenburg oder Bern.",
      primaryBtn: "E-Mail senden",
      secondaryBtn: "Auf LinkedIn vernetzen",
      cvBtn: "1-Seiten-Lebenslauf laden"
    }
  }
};
