// Structured multilingual CV & Portfolio data strictly grounded in profile_master/candidate_facts.json
// and official ENSAM/KIT transcripts (grades omitted). Zero em-dashes or en-dashes.

window.CV_DATA = {
  meta: {
    name: "Thibault GINDRE",
    email: "gindre92@gmail.com",
    phone: "+33 6 23 99 22 11",
    phoneHref: "tel:+33623992211",
    linkedin: "https://www.linkedin.com/in/thibault-gindre/",
    photo: "assets/photo-profil.jpg",
    availabilityIso: "2027-03-15",
    pdfs: {
      en: "assets/CV_Thibault_GINDRE_EN.pdf",
      fr: "assets/CV_Thibault_GINDRE_FR.pdf",
      de: "assets/CV_Thibault_GINDRE_DE.pdf"
    }
  },
  locales: {
    en: {
      pageTitle: "Thibault Gindre | Mechanical, Systems & CAD Automation Engineer",
      nav: {
        summary: "Profile",
        experience: "Experience",
        education: "Education",
        projects: "Projects",
        skills: "Skills",
        contact: "Contact"
      },
      hero: {
        badgeAvailability: "Available Full-Time from March 15, 2027 (Mid-March 2027)",
        badgePermit: "EU/EFTA Citizen (Eligible for Swiss B Permit, No Quota)",
        location: "Stuttgart, Germany (DLR) / Paris, France | Open across Switzerland",
        downloadPdf: "Download 1-Page CV (EN PDF)",
        printBtn: "Print A4",
        contactBtn: "Direct Email",
        titlesByFilter: {
          all: "Mechanical, Systems & CAD Automation Engineer (M.Sc. / Dipl.-Ing.)",
          cad: "CAD Automation, Parametric Engineering & MDAO Engineer (M.Sc. / Dipl.-Ing.)",
          testing: "Test Bench, Fluidic Systems & Quality Engineer (M.Sc. / Dipl.-Ing.)",
          production: "Industrialization, Operations & Process Automation Engineer (M.Sc. / Dipl.-Ing.)"
        },
        summary:
          "Franco-German double-degree engineer in Mechanical and Industrial Engineering (Arts et Métiers ParisTech and Karlsruhe Institute of Technology), completing my Master's thesis in Python and CAD automation at the German Aerospace Center (DLR) in Stuttgart. I combine automated parametric CAD/MDAO development (CVeCS) with hands-on aerospace test campaigns (fluid system installation, high- and low-pressure engine and turbopump testing, quality inspections) and cross-factory operations and financial automation at LATITUDE Aerospace. Fluent in French, English (C1), German (C1), and Italian, I am seeking a permanent full-time position (80% to 100%) in Switzerland from mid-March 2027.",
        quickFacts: [
          { label: "Target Contract", value: "Permanent (CDI), 80% - 100%" },
          { label: "Start Date", value: "March 15, 2027 (no blocking notice)" },
          { label: "Swiss Mobility", value: "ZH, VD, BS, ZG, NE, GE, BE, GR, VS, SG" },
          { label: "Languages", value: "FR (Native), EN (C1), DE (C1), IT (Fluent)" }
        ]
      },
      sections: {
        experienceTitle: "Professional Experience",
        experienceSubtitle: "Filter by engineering focus to highlight relevant achievements and adapt the executive headline.",
        educationTitle: "Education & Double Degree",
        educationSubtitle: "Franco-German engineering curriculum combining Arts et Métiers mechanical rigor and KIT Master specializations.",
        projectsTitle: "Engineering Projects & Leadership",
        projectsSubtitle: "Click any card to inspect the technical context, architecture, tools used, and concrete outcomes.",
        skillsTitle: "Interactive Skills & Tools Matrix",
        skillsSubtitle: "Filter by domain or search for a specific CAD tool, programming language, or laboratory skill.",
        languagesTitle: "Languages & Certifications",
        contactTitle: "Recruiter & Hiring Manager Contact",
        contactSubtitle: "Direct access for Swiss HR teams and technical leads. No relocation sponsorship or permit quota required."
      },
      filters: [
        { id: "all", label: "All" },
        { id: "cad", label: "CAD Automation & AI" },
        { id: "testing", label: "Testing & Field" },
        { id: "production", label: "Operations & Production" }
      ],
      experiences: [
        {
          id: "dlr",
          role: "Master's Thesis Researcher - Python & CAD Automation (CVeCS)",
          org: "Deutsches Zentrum für Luft- und Raumfahrt (DLR)",
          period: "09/2026 - 03/2027",
          location: "Stuttgart, Germany",
          categories: ["cad"],
          tags: ["Python", "FreeCAD", "CATIA V5", "MDAO", "ISO/SAE/UN ECE", "LLM Workflows"],
          summary: "Automated exterior vehicle surface generation, MDAO interface compression, and regulatory compliance checking.",
          bullets: [
            "Developed a Python and FreeCAD application (CVeCS) alongside parametric CATIA V5/FreeCAD workflows automating vehicle exterior surface generation for design teams.",
            "Reduced MDAO interface complexity from N(N-1) to 2N (10 interfaces instead of 20 across 5 disciplines) and compressed dimensionality by 15x to 20x (35 parameters vs. ~1,300).",
            "Automated regulatory verification (22 rules across 9 ISO, SAE, and UN ECE standards), guaranteeing 100% compliant geometry on first generation in seconds, while exploring LLM-assisted geometry workflows."
          ]
        },
        {
          id: "latitude-tests",
          role: "Test & Fluidic Integration Engineering Intern (TITAN Department)",
          org: "LATITUDE Aerospace",
          period: "07/2025 - 10/2025",
          location: "Reims, France",
          categories: ["testing"],
          tags: ["Fluidic Systems", "New Test Benches", "High/Low Pressure", "Engine & Turbopump Tests", "Quality Inspections"],
          summary: "Installation of fluidic networks for new test benches, high- and low-pressure engine/turbopump test campaigns, and quality inspections.",
          bullets: [
            "Installed fluidic systems on new test benches and contributed to test bench assembly and corrective adjustments.",
            "Participated in high- and low-pressure engine and turbopump test campaigns for micro-launcher propulsion hardware.",
            "Carried out post-installation quality inspections and measurement records on fluidic network equipment."
          ]
        },
        {
          id: "latitude-finance",
          role: "Assistant Engineer Intern - Finance Department & Cross-Factory Tooling",
          org: "LATITUDE Aerospace",
          period: "09/2024 - 01/2025",
          location: "Reims, France",
          categories: ["production", "cad"],
          tags: ["Offolio", "Power BI", "Power Query", "Financial Automation", "Factory Gantt", "BOM"],
          summary: "Financial statement automation and deployment of the cross-departmental factory planning tool Offolio.",
          bullets: [
            "Developed automation tools in Power BI and Power Query for annual financial statements and operations, finance, accounting, and HR tracking.",
            "Built and deployed Offolio, a cross-departmental tool designed to unify Gantt schedules and team objectives across the factory.",
            "Supported supplier order follow-up and bills of materials (BOM) conformity coordination."
          ]
        }
      ],
      education: [
        {
          school: "Karlsruhe Institute of Technology (KIT)",
          tag: "Double Degree · M.Sc.",
          degree: "Master of Science (M.Sc.) in Mechanical Engineering (Maschinenbau)",
          period: "09/2024 - 03/2027",
          location: "Karlsruhe, Germany",
          layout: "pillar",
          modules: [
            {
              title: "Microsystems Specialization (Mikrosystemtechnik)",
              items: ["Microsystem Technology", "Microsystem Fabrication Processes", "Nanotechnology", "Bionics", "Product Development (Jungunternehmer)"]
            },
            {
              title: "Supply Chain Specialization",
              items: ["Logistics & Supply Chain Management", "Global Logistics", "Energy-Efficient Intralogistics", "Warehousing & Distribution", "Safety Engineering (CE / ISO 12100)"]
            },
            {
              title: "Master Core & Electives",
              items: ["Data Science in Mechanical Engineering", "Modeling, Simulation & Design", "Mathematical Methods", "Lab Practical", "Global Production", "Economics & Law"]
            }
          ]
        },
        {
          school: "Arts et Métiers ParisTech (ENSAM)",
          tag: "Double Degree · Dipl.-Ing.",
          degree: "Diplôme d'Ingénieur Généraliste (M.Sc. / Swiss HES Equivalent)",
          period: "09/2022 - 07/2025",
          location: "Lille & Paris, France",
          layout: "pillar",
          modules: [
            {
              title: "Product & System Design",
              items: ["Mechanical Design (CAD/CAE/CAM)", "ISO GPS / GD&T", "DFM / DFA", "System Engineering"]
            },
            {
              title: "Manufacturing & Industrialization",
              items: ["CNC Machining", "Sheet Metal", "Plastic Injection", "Industrialization Methods"]
            },
            {
              title: "Engineering Sciences & Management",
              items: ["Solid Mechanics", "Materials Science", "Energy & Fluid Mechanics", "Electrical Engineering", "Applied Math & CS", "Industrial & Human Organization"]
            }
          ]
        },
        {
          school: "Lycée Marie Curie",
          tag: "Foundation · CPGE PT",
          degree: "Preparatory Classes for Engineering Schools (CPGE - Physics & Technology)",
          period: "09/2019 - 07/2022",
          location: "Nogent-sur-Oise (Oise), France",
          layout: "foundation",
          modules: [
            {
              title: "Core Intensive Curriculum",
              items: ["Mathematics", "Physics", "Mechanics", "Industrial Engineering Sciences", "Mechanical Design"]
            }
          ]
        }
      ],
      projectLabels: {
        expand: "View technical details",
        collapse: "Hide details",
        context: "Context",
        architecture: "Technical Scope & Work",
        tools: "Tools & Stack",
        outcome: "Key Outcomes"
      },
      projects: [
        {
          id: "jungunternehmer",
          title: "Automated Medication Dispenser Prototype (Jungunternehmer)",
          org: "Karlsruhe Institute of Technology (KIT)",
          period: "10/2024 - 03/2025",
          badge: "Microsystems & Prototyping",
          summary: "Six-month team development of a functional electromechanical demonstrator supervised by Prof. Dario Mager.",
          context: "Completed within the KIT module Mikrosystemproduktentwicklung für junge Unternehmer to take an automated dispensing device from requirements to validated hardware.",
          architecture: "End-to-end mechanical and electromechanical design covering 3D CAD assemblies, actuation integration, rapid prototyping iterations, and functional validation testing.",
          tools: ["3D CAD", "Electromechanics", "Rapid Prototyping", "3D Printing", "Validation Testing"],
          outcome: "Delivered a working physical demonstrator in six months under Prof. Dario Mager's supervision."
        },
        {
          id: "pintle-perseus",
          title: "Pintle Injector Project - PERSEUS Experimental Rocket",
          org: "ENSAM x CNES (Faculty-Supervised Academic Project)",
          period: "2023 - 2024",
          badge: "Propulsion & Aerospace",
          summary: "Faculty-supervised ENSAM engineering project contributing to the joint ENSAM and CNES PERSEUS rocket program.",
          context: "Academic engineering project supervised directly by Arts et Métiers professors within the national PERSEUS launcher initiative led by the school and the French Space Agency (CNES).",
          architecture: "Technical study and mechanical design work focused on the Pintle injector architecture for the PERSEUS experimental rocket.",
          tools: ["Mechanical Design", "Fluid Mechanics", "CAD", "Propulsion Engineering", "CNES Standards"],
          outcome: "Contributed a faculty-reviewed Pintle injector engineering study to the ENSAM x CNES PERSEUS program."
        },
        {
          id: "gadzspace",
          title: "Vice President of Gadz'Space (C'Space Student Competition)",
          org: "Gadz'Space Student Association (ENSAM Lille)",
          period: "2022 - 2024",
          badge: "Aerospace Association",
          summary: "Vice President coordinating the student association registered for the CNES C'Space competition through the preliminary plans phase.",
          context: "Independent student rocketry association registered for the national C'Space campaign, separate from the faculty-supervised ENSAM/CNES PERSEUS Pintle project.",
          architecture: "Coordinated student team planning, organization, and preliminary rocket technical plans (stopped at the preliminary plans stage before final manufacturing).",
          tools: ["Team Coordination", "Preliminary Design Plans", "Project Planning"],
          outcome: "Structured the student team and produced preliminary plans for the C'Space competition entry."
        },
        {
          id: "optimization",
          title: "Constrained Numerical Optimization & Machine Learning from Scratch",
          org: "Arts et Métiers ParisTech (ENSAM)",
          period: "2022 - 2025",
          badge: "Scientific Python & Data",
          summary: "Implementation of constrained optimization solvers and KNN classifiers directly in Python and NumPy.",
          context: "Applied mathematics and scientific computing coursework focused on algorithm convergence, numerical stability, and constraint handling from first principles.",
          architecture: "Coded Projected Gradient Descent, primal-dual Uzawa Lagrangian solvers, Golden-section line search, least-squares regression on noisy signals, and k-Nearest Neighbors (KNN) classifiers.",
          tools: ["Python", "NumPy", "Matplotlib", "Constrained Optimization", "KNN", "Least-Squares"],
          outcome: "Built modular, transparent solvers for constrained engineering optimization and noisy experimental data."
        },
        {
          id: "iot",
          title: "Real-Time Swarm IoT Industrial Production Line Monitoring",
          org: "Arts et Métiers ParisTech (ENSAM)",
          period: "2023 - 2024",
          badge: "Embedded Systems & IoT",
          summary: "End-to-end hardware-to-web demonstrator connecting physical sensors, Arduino C/C++, SQL, and live visualization.",
          context: "Industry 4.0 engineering project capturing real-time production line sensor data across a distributed setup.",
          architecture: "Interfaced physical sensors with C/C++ microcontrollers (Arduino), logged structured measurements into a relational SQL database, and built a real-time web monitoring interface.",
          tools: ["C/C++", "Arduino", "Physical Sensors", "SQL Database", "Web Monitoring"],
          outcome: "Delivered a working end-to-end telemetry loop from shop-floor sensors to live dashboards."
        },
        {
          id: "safety-leadership",
          title: "Safety & Operations Lead (3,000 Guests), Robotics & Leadership",
          org: "AEG ENSAM Lille, AMJE Defense Hackathon, Aristée & Scouting",
          period: "2022 - Ongoing",
          badge: "Operations & Leadership",
          summary: "Safety specifications for 3,000-guest galas (Siemens, Socotec, SDIS 59), 2nd place AMJE Defense Hackathon, Robotics, and Scouting.",
          context: "High-accountability operational leadership, technical hackathons, and long-term community engagement.",
          architecture: "Authored fire and safety specifications for Nuit des Fignoss and Nuit de l'Exance (3,000 guests), coordinating Siemens, Socotec, Alpes Contrôle, City of Lille, and SDIS 59; competed in Coupe de France de Robotique; co-founded Aristée; led Scouting for 16 years (5 yrs leader, 2 yrs treasurer); Theater Improv Club President; private tutor (Academia, Alveus); 8 years Judo.",
          tools: ["Safety & Risk Management", "Institutional Coordination", "Robotics", "PSC1 & EPI"],
          outcome: "Delivered zero-incident 3,000-guest events and earned 2nd place at the AMJE Defense Hackathon."
        }
      ],
      skillCategories: [
        { id: "all", label: "All Domains" },
        { id: "cad", label: "CAD / CAE / CAM & PLM" },
        { id: "code", label: "Code, Data & Operations" },
        { id: "hardware", label: "Fluidics, Testing & Manufacturing" }
      ],
      skillSearchPlaceholder: "Search a tool or skill (e.g. CATIA, Python, FreeCAD, Offolio, Abaqus, SQL)...",
      skills: [
        { name: "CATIA V5 (Part, Surface, Assembly, Kinematics)", category: "cad", proof: "DLR Stuttgart & ENSAM" },
        { name: "FreeCAD & Python Parametric CAD / MDAO (CVeCS)", category: "cad", proof: "DLR Stuttgart" },
        { name: "Dassault Systèmes 3DEXPERIENCE (CAD & PLM)", category: "cad", proof: "ENSAM" },
        { name: "OnShape & AutoCAD", category: "cad", proof: "ENSAM & Projects" },
        { name: "Abaqus (FEA) & Modeling / Simulation", category: "cad", proof: "ENSAM & KIT" },
        { name: "PowerMill (CAM)", category: "cad", proof: "ENSAM" },
        { name: "KiCad & CES EduPack", category: "cad", proof: "ENSAM & KIT" },
        { name: "ISO GPS / GD&T & DFM/DFA", category: "cad", proof: "ENSAM" },
        { name: "Python (NumPy, Matplotlib, Data Science, CAD & LLM)", category: "code", proof: "DLR, KIT & ENSAM" },
        { name: "Constrained Numerical Optimization & KNN", category: "code", proof: "ENSAM" },
        { name: "Power BI, Power Query & Financial Automation", category: "code", proof: "LATITUDE Aerospace (Finance)" },
        { name: "Offolio (Cross-Factory Gantt & Objectives Tool)", category: "code", proof: "LATITUDE Aerospace" },
        { name: "C/C++ (Arduino Sensor Acquisition)", category: "code", proof: "ENSAM IoT Project" },
        { name: "MATLAB / Simulink", category: "code", proof: "ENSAM & KIT" },
        { name: "SQL & Real-Time Monitoring", category: "code", proof: "ENSAM IoT Project" },
        { name: "Git / GitLab", category: "code", proof: "DLR & Projects" },
        { name: "Fluidic System Installation for New Test Benches", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "High/Low Pressure Engine & Turbopump Test Campaigns", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Post-Installation Quality Inspections & Bench Corrections", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Microsystems, Fabrication, Nanotechnology & Bionics", category: "hardware", proof: "KIT Specialization" },
        { name: "Supply Chain, Global Production & Intralogistics", category: "hardware", proof: "KIT Specialization" },
        { name: "CNC Machining, Sheet Metal, Injection & 3D Printing", category: "hardware", proof: "ENSAM & KIT" },
        { name: "Machine & Technical Safety (CE / ISO 12100)", category: "hardware", proof: "KIT Sicherheitstechnik" }
      ],
      languages: [
        { name: "French", level: "Native", pct: 100 },
        { name: "English", level: "Fluent (C1)", pct: 92 },
        { name: "German", level: "Fluent / Professional (C1, KIT & DLR in Germany)", pct: 92 },
        { name: "Italian", level: "Fluent", pct: 88 }
      ],
      certifications: [
        "Driving License (Category B)",
        "First Aid Certification (PSC1)",
        "Fire Safety First Responder (EPI)"
      ],
      contactCard: {
        readyTitle: "Ready for Switzerland from March 15, 2027",
        readyText: "French citizen (EU/EFTA), directly eligible for a Swiss B Permit under the Free Movement of Persons Agreement, with no visa sponsorship or quota required. Available for technical interviews in English, German (C1), or French.",
        addressLabel: "Official Address",
        addressValue: "Place Jules Renard, 75017 Paris, France (Currently based in Stuttgart, Germany for DLR thesis)",
        salaryLabel: "Target Activity",
        salaryValue: "80% - 100% Permanent Contract (CDI)"
      }
    },

    fr: {
      pageTitle: "Thibault Gindre | Ingénieur Mécanique, Systèmes & Automatisation CAO",
      nav: {
        summary: "Profil",
        experience: "Expériences",
        education: "Formation",
        projects: "Projets",
        skills: "Compétences",
        contact: "Contact"
      },
      hero: {
        badgeAvailability: "Disponible à 100 % dès le 15 mars 2027 (mi-mars 2027)",
        badgePermit: "Citoyen UE/AELE (Éligible Permis B Suisse sans quota)",
        location: "Stuttgart, Allemagne (DLR) / Paris, France | Mobile dans toute la Suisse",
        downloadPdf: "Télécharger le CV 1 page (PDF FR)",
        printBtn: "Imprimer A4",
        contactBtn: "Email direct",
        titlesByFilter: {
          all: "Ingénieur Génie Mécanique, Systèmes & Automatisation CAO (M.Sc. / Dipl.-Ing.)",
          cad: "Ingénieur Automatisation CAO, Ingénierie Paramétrique & MDAO (M.Sc. / Dipl.-Ing.)",
          testing: "Ingénieur Essais Fluides, Bancs d'Essais & Qualité (M.Sc. / Dipl.-Ing.)",
          production: "Ingénieur Opérations, Automatisation & Production (M.Sc. / Dipl.-Ing.)"
        },
        summary:
          "Ingénieur franco-allemand en fin de double diplôme en Génie Mécanique et Industriel (Arts et Métiers ParisTech et Karlsruhe Institute of Technology), je réalise mon projet de fin d'études au centre aérospatial allemand (DLR) à Stuttgart en automatisation Python et CAO (application CVeCS). J'associe l'ingénierie paramétrique MDAO à une expérience terrain chez LATITUDE Aerospace : installation de systèmes fluides sur de nouveaux bancs d'essais, campagnes de tests moteur et turbopompe haute/basse pression, relevés qualité, ainsi que développement d'outils d'automatisation financière et de l'outil inter-départements Offolio. Trilingue français, anglais (C1) et allemand (C1), avec un italien courant, je recherche un CDI (80 % à 100 %) en Suisse dès mi-mars 2027.",
        quickFacts: [
          { label: "Contrat visé", value: "CDI, 80 % - 100 %" },
          { label: "Disponibilité", value: "15 mars 2027 (sans préavis bloquant)" },
          { label: "Mobilité Suisse", value: "ZH, VD, BS, ZG, NE, GE, BE, GR, VS, SG" },
          { label: "Langues", value: "FR (Natif), EN (C1), DE (C1), IT (Courant)" }
        ]
      },
      sections: {
        experienceTitle: "Expériences Professionnelles",
        experienceSubtitle: "Filtrez par domaine d'ingénierie pour mettre en avant les réalisations pertinentes et adapter le titre principal.",
        educationTitle: "Formation & Double Diplôme",
        educationSubtitle: "Cursus franco-allemand associant la formation généraliste des Arts et Métiers et les spécialités Master du KIT.",
        projectsTitle: "Projets d'Ingénierie & Engagements",
        projectsSubtitle: "Cliquez sur une carte pour consulter le contexte, le périmètre technique exact, les outils et les résultats.",
        skillsTitle: "Matrice Interactive de Compétences & Outils",
        skillsSubtitle: "Filtrez par catégorie ou recherchez un logiciel CAO, un langage ou une compétence terrain.",
        languagesTitle: "Langues & Certifications",
        contactTitle: "Contact Direct Recruteurs & Managers",
        contactSubtitle: "Accès direct pour les équipes RH et responsables techniques suisses. Aucun parrainage ni quota requis."
      },
      filters: [
        { id: "all", label: "Tout" },
        { id: "cad", label: "Automatisation CAO & IA" },
        { id: "testing", label: "Essais & Terrain" },
        { id: "production", label: "Opérations & Production" }
      ],
      experiences: [
        {
          id: "dlr",
          role: "Projet de Fin d'Études (Masterarbeit) - Automatisation Python & CAO (CVeCS)",
          org: "Deutsches Zentrum für Luft- und Raumfahrt (DLR)",
          period: "09/2026 - 03/2027",
          location: "Stuttgart, Allemagne",
          categories: ["cad"],
          tags: ["Python", "FreeCAD", "CATIA V5", "MDAO", "ISO/SAE/UN ECE", "Workflows LLM"],
          summary: "Application Python/FreeCAD (CVeCS) de génération de surfaces véhicules, réduction MDAO et vérification réglementaire.",
          bullets: [
            "Développement d'une application Python et FreeCAD (CVeCS) et de chaînes paramétriques (CATIA V5, FreeCAD) automatisant la génération de surfaces extérieures de véhicules pour les équipes de conception.",
            "Réduction de la complexité d'interface MDAO de N(N-1) à 2N (10 interfaces au lieu de 20 pour 5 disciplines) et compression de la dimensionnalité d'un facteur 15 à 20 (35 paramètres contre environ 1 300).",
            "Automatisation de la vérification réglementaire (22 règles, 9 référentiels ISO/SAE/UN ECE) garantissant 100 % de géométries conformes dès la première génération en quelques secondes, avec exploration d'architectures LLM."
          ]
        },
        {
          id: "latitude-tests",
          role: "Stage Ingénieur d'Essais & Intégration Fluides (Département TITAN)",
          org: "LATITUDE Aerospace",
          period: "07/2025 - 10/2025",
          location: "Reims, France",
          categories: ["testing"],
          tags: ["Réseaux fluides", "Nouveaux bancs d'essais", "Haute/Basse pression", "Essais moteur & turbopompe", "Relevés qualité"],
          summary: "Installation des systèmes fluides de nouveaux bancs d'essais, campagnes de tests moteur/turbopompe et relevés qualité.",
          bullets: [
            "Installation des systèmes fluides de nouveaux bancs d'essais et participation au montage et aux corrections des bancs d'essais.",
            "Participation aux campagnes de tests moteur et turbopompe en haute et basse pression.",
            "Réalisation des relevés qualité des équipements des réseaux fluides après installation."
          ]
        },
        {
          id: "latitude-finance",
          role: "Stage Assistant Ingénieur - Département Finances & Structuration Opérationnelle",
          org: "LATITUDE Aerospace",
          period: "09/2024 - 01/2025",
          location: "Reims, France",
          categories: ["production", "cad"],
          tags: ["Offolio", "Power BI", "Power Query", "Bilans financiers", "Gantt usine", "BOM"],
          summary: "Automatisation des bilans financiers annuels et création de l'outil inter-départements Offolio pour toute l'usine.",
          bullets: [
            "Développement d'outils d'automatisation sous Power BI et Power Query pour les bilans financiers annuels ainsi que le suivi opérations, finance, comptabilité et RH.",
            "Conception et déploiement de l'outil inter-départements Offolio chargé de mettre en commun les plannings Gantt et les objectifs des équipes de l'usine.",
            "Appui au suivi des commandes et à la coordination fournisseurs (nomenclatures BOM et conformité des pièces)."
          ]
        }
      ],
      education: [
        {
          school: "Karlsruhe Institute of Technology (KIT)",
          tag: "Double Diplôme · M.Sc.",
          degree: "Master of Science (M.Sc.) en Génie Mécanique (Maschinenbau)",
          period: "09/2024 - 03/2027",
          location: "Karlsruhe, Allemagne",
          layout: "pillar",
          modules: [
            {
              title: "Spécialité Microsystèmes (Mikrosystemtechnik)",
              items: ["Technologie des microsystèmes", "Procédés de fabrication microsystèmes", "Nanotechnologie", "Bionique", "Développement produit (Jungunternehmer)"]
            },
            {
              title: "Spécialité Supply Chain",
              items: ["Logistics & Supply Chain Management", "Logistique globale", "Intralogistique économe en énergie", "Stockage & distribution", "Sécurité technique (CE / ISO 12100)"]
            },
            {
              title: "Tronc commun & électifs Master",
              items: ["Data Science en génie mécanique", "Modélisation, simulation & dimensionnement", "Méthodes mathématiques", "Travaux pratiques laboratoire", "Global Production", "Économie & droit"]
            }
          ]
        },
        {
          school: "Arts et Métiers ParisTech (ENSAM)",
          tag: "Double Diplôme · Ingénieur",
          degree: "Diplôme d'Ingénieur Généraliste (équivalent Master / Ingénieur HES)",
          period: "09/2022 - 07/2025",
          location: "Lille & Paris, France",
          layout: "pillar",
          modules: [
            {
              title: "Conception Produit & Système",
              items: ["Conception mécanique (CAO/IAO/FAO)", "Cotation ISO GPS", "DFM / DFA", "Ingénierie systèmes"]
            },
            {
              title: "Réalisation & Industrialisation",
              items: ["Usinage CNC", "Tôlerie", "Injection plastique", "Procédés d'industrialisation"]
            },
            {
              title: "Sciences de l'Ingénieur & Gestion",
              items: ["Mécanique des solides", "Matériaux", "Énergétique & fluides", "Génie électrique", "Mathématiques & informatique", "Organisation industrielle & humaine"]
            }
          ]
        },
        {
          school: "Lycée Marie Curie",
          tag: "Socle Scientifique · CPGE PT",
          degree: "Classes Préparatoires aux Grandes Écoles (CPGE - Physique et Technologie)",
          period: "09/2019 - 07/2022",
          location: "Nogent-sur-Oise (Oise), France",
          layout: "foundation",
          modules: [
            {
              title: "Formation intensive",
              items: ["Mathématiques", "Physique", "Mécanique", "Sciences industrielles", "Conception mécanique"]
            }
          ]
        }
      ],
      projectLabels: {
        expand: "Voir le détail technique",
        collapse: "Masquer le détail",
        context: "Contexte",
        architecture: "Périmètre technique et réalisation",
        tools: "Outils utilisés",
        outcome: "Résultats"
      },
      projects: [
        {
          id: "jungunternehmer",
          title: "Prototype de distributeur automatisé de médicaments (Jungunternehmer)",
          org: "Karlsruhe Institute of Technology (KIT)",
          period: "10/2024 - 03/2025",
          badge: "Microsystèmes & Prototypage",
          summary: "Conception et réalisation en équipe d'un démonstrateur électromécanique fonctionnel sur six mois sous la supervision du Prof. Dario Mager.",
          context: "Réalisé dans le cadre du module Mikrosystemproduktentwicklung für junge Unternehmer au KIT, du cahier des charges jusqu'à la validation physique.",
          architecture: "Conception mécanique et électromécanique complète couvrant la CAO 3D, l'intégration de l'actionnement, le prototypage rapide et les tests fonctionnels.",
          tools: ["CAO 3D", "Électromécanique", "Prototypage rapide", "Impression 3D", "Tests de validation"],
          outcome: "Livraison d'un démonstrateur physique fonctionnel en six mois sous la supervision du Prof. Dario Mager."
        },
        {
          id: "pintle-perseus",
          title: "Projet Injecteur Pintle - Fusée expérimentale PERSEUS",
          org: "ENSAM x CNES (Projet académique encadré)",
          period: "2023 - 2024",
          badge: "Propulsion & Aérospatial",
          summary: "Projet académique encadré par les professeurs de l'ENSAM dans le cadre du programme PERSEUS porté par l'école et le CNES.",
          context: "Projet d'ingénierie encadré par les enseignants-chercheurs des Arts et Métiers en lien direct avec le programme spatial PERSEUS du CNES.",
          architecture: "Étude technique et conception mécanique centrées sur l'architecture de l'injecteur Pintle destiné à la fusée expérimentale PERSEUS.",
          tools: ["Conception mécanique", "Mécanique des fluides", "CAO", "Propulsion", "Cadre CNES"],
          outcome: "Contribution technique validée par l'équipe enseignante au programme conjoint ENSAM x CNES PERSEUS."
        },
        {
          id: "gadzspace",
          title: "Vice-Président de Gadz'Space (Concours étudiant C'Space)",
          org: "Association étudiante Gadz'Space (ENSAM Lille)",
          period: "2022 - 2024",
          badge: "Association Spatiale",
          summary: "Vice-Président de l'association inscrite au concours étudiant C'Space du CNES (stade des plans préliminaires).",
          context: "Initiative associative étudiante distincte du projet académique encadré ENSAM/CNES sur l'injecteur Pintle PERSEUS.",
          architecture: "Coordination de l'équipe étudiante et réalisation des plans préliminaires de fusée pour l'inscription au C'Space (projet arrêté au stade des plans, sans conception finale achevée).",
          tools: ["Coordination d'équipe", "Plans préliminaires", "Organisation projet"],
          outcome: "Structuration de l'équipe associative et production du dossier de plans préliminaires."
        },
        {
          id: "optimization",
          title: "Optimisation numérique sous contraintes & Machine Learning from scratch",
          org: "Arts et Métiers ParisTech (ENSAM)",
          period: "2022 - 2025",
          badge: "Python Scientifique & Data",
          summary: "Développement en Python et NumPy de solveurs d'optimisation sous contraintes et de classifieurs KNN.",
          context: "Projets de calcul scientifique visant à maîtriser la convergence, la stabilité numérique et la gestion des contraintes sans boîtes noires.",
          architecture: "Implémentation du gradient projeté, de l'algorithme primal-dual d'Uzawa (Lagrangien), de la recherche linéaire de section dorée, de la régression aux moindres carrés sur signaux bruités et du classifieur KNN.",
          tools: ["Python", "NumPy", "Matplotlib", "Optimisation sous contraintes", "KNN", "Moindres carrés"],
          outcome: "Solveurs modulaires et reproductibles pour l'optimisation d'ingénierie et le traitement de données bruitées."
        },
        {
          id: "iot",
          title: "Système IoT de suivi de ligne industrielle en essaim",
          org: "Arts et Métiers ParisTech (ENSAM)",
          period: "2023 - 2024",
          badge: "Systèmes Embarqués & IoT",
          summary: "Démonstrateur complet reliant capteurs physiques, microcontrôleurs C/C++ (Arduino), base SQL et interface web temps réel.",
          context: "Projet Industrie 4.0 dédié à la remontée continue de mesures terrain sur une ligne industrielle.",
          architecture: "Acquisition via capteurs physiques sur Arduino (C/C++), stockage structuré en base SQL et visualisation en direct sur tableau de bord web.",
          tools: ["C/C++", "Arduino", "Capteurs physiques", "Base SQL", "Monitoring temps réel"],
          outcome: "Chaîne de télémétrie fonctionnelle bout-en-bout du capteur physique au navigateur."
        },
        {
          id: "safety-leadership",
          title: "Responsable Sécurité & Opérations (3 000 pers.), Robotique & Leadership",
          org: "AEG ENSAM Lille, Hackathon AMJE Défense, Aristée & Scoutisme",
          period: "2022 - Continu",
          badge: "Opérations & Leadership",
          summary: "Sécurité des galas de 3 000 personnes (Siemens, Socotec, SDIS 59), 2e place Hackathon AMJE Défense, Robotique et Scoutisme.",
          context: "Prise de responsabilités opérationnelles concrètes, gestion des risques sous contrainte réglementaire et engagements durables.",
          architecture: "Cahiers des charges prévention/incendie pour la Nuit des Fignoss et la Nuit de l'Exance (3 000 personnes) en coordination avec Siemens, Socotec, Alpes Contrôle, Mairie de Lille et SDIS 59 ; Coupe de France de Robotique ; Co-fondateur d'Aristée ; Scoutisme 16 ans (5 ans chef, 2 ans trésorier) ; Président club d'improvisation théâtrale ; Professeur particulier (Academia, Alveus) ; Judo (8 ans).",
          tools: ["Prévention & Sécurité", "Coordination institutionnelle", "Robotique", "PSC1 & EPI"],
          outcome: "Événements de 3 000 participants conduits en sécurité et 2e place au Hackathon AMJE Défense (BITD)."
        }
      ],
      skillCategories: [
        { id: "all", label: "Tous les domaines" },
        { id: "cad", label: "CAO / IAO / FAO & PLM" },
        { id: "code", label: "Code, Data & Pilotage" },
        { id: "hardware", label: "Fluides, Essais & Fabrication" }
      ],
      skillSearchPlaceholder: "Rechercher un outil ou une compétence (ex. CATIA, Python, FreeCAD, Offolio, Abaqus, SQL)...",
      skills: [
        { name: "CATIA V5 (Part, Surface, Assembly, Kinematics)", category: "cad", proof: "DLR Stuttgart & ENSAM" },
        { name: "FreeCAD & CAO Paramétrique Python / MDAO (CVeCS)", category: "cad", proof: "DLR Stuttgart" },
        { name: "Dassault Systèmes 3DEXPERIENCE (CAO & PLM)", category: "cad", proof: "ENSAM" },
        { name: "OnShape & AutoCAD", category: "cad", proof: "ENSAM & Projets" },
        { name: "Abaqus (Éléments finis FEA) & Modélisation/Simulation", category: "cad", proof: "ENSAM & KIT" },
        { name: "PowerMill (FAO)", category: "cad", proof: "ENSAM" },
        { name: "KiCad & CES EduPack", category: "cad", proof: "ENSAM & KIT" },
        { name: "Cotation ISO GPS & DFM/DFA", category: "cad", proof: "ENSAM" },
        { name: "Python (NumPy, Matplotlib, Data Science, CAO & LLM)", category: "code", proof: "DLR, KIT & ENSAM" },
        { name: "Optimisation numérique sous contraintes & KNN", category: "code", proof: "ENSAM" },
        { name: "Power BI, Power Query & Automatisation financière", category: "code", proof: "LATITUDE Aerospace (Finances)" },
        { name: "Offolio (Outil Gantt & objectifs inter-départements)", category: "code", proof: "LATITUDE Aerospace" },
        { name: "C/C++ (Acquisition capteurs Arduino)", category: "code", proof: "Projet IoT ENSAM" },
        { name: "MATLAB / Simulink", category: "code", proof: "ENSAM & KIT" },
        { name: "SQL & Monitoring temps réel", category: "code", proof: "Projet IoT ENSAM" },
        { name: "Git / GitLab", category: "code", proof: "DLR & Projets" },
        { name: "Installation systèmes fluides sur nouveaux bancs d'essais", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Campagnes essais moteur & turbopompe haute/basse pression", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Relevés qualité équipements & corrections bancs", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Microsystèmes, Procédés, Nanotechnologie & Bionique", category: "hardware", proof: "Spécialité KIT" },
        { name: "Supply Chain, Global Production & Intralogistique", category: "hardware", proof: "Spécialité KIT" },
        { name: "Usinage CNC, tôlerie, injection plastique & impression 3D", category: "hardware", proof: "ENSAM & KIT" },
        { name: "Sécurité technique & machines (CE / ISO 12100)", category: "hardware", proof: "KIT Sicherheitstechnik" }
      ],
      languages: [
        { name: "Français", level: "Langue maternelle", pct: 100 },
        { name: "Anglais", level: "Courant (C1)", pct: 92 },
        { name: "Allemand", level: "Courant / Professionnel (C1, expérience KIT & DLR)", pct: 92 },
        { name: "Italien", level: "Courant", pct: 88 }
      ],
      certifications: [
        "Permis de conduire B",
        "Secourisme PSC1",
        "Équipier de Première Intervention incendie (EPI)"
      ],
      contactCard: {
        readyTitle: "Prêt pour la Suisse dès le 15 mars 2027",
        readyText: "Citoyen français (UE/AELE), éligible directement au Permis B suisse dans le cadre de l'accord sur la libre circulation des personnes, sans parrainage ni quota. Disponible pour des entretiens en français, anglais (C1) ou allemand (C1).",
        addressLabel: "Adresse principale",
        addressValue: "Place Jules Renard, 75017 Paris, France (Actuellement à Stuttgart, Allemagne pour le PFE au DLR)",
        salaryLabel: "Taux d'activité visé",
        salaryValue: "80 % - 100 % en CDI"
      }
    },

    de: {
      pageTitle: "Thibault Gindre | Ingenieur Maschinenbau, Systemtechnik & CAD-Automatisierung",
      nav: {
        summary: "Profil",
        experience: "Erfahrung",
        education: "Ausbildung",
        projects: "Projekte",
        skills: "Kompetenzen",
        contact: "Kontakt"
      },
      hero: {
        badgeAvailability: "Vollzeit verfügbar ab 15. März 2027 (Mitte März 2027)",
        badgePermit: "EU/EFTA-Bürger (Direkt berechtigt für Schweizer Bewilligung B)",
        location: "Stuttgart, Deutschland (DLR) / Paris, Frankreich | Mobil in der ganzen Schweiz",
        downloadPdf: "1-Seiten-Lebenslauf laden (DE PDF)",
        printBtn: "A4 drucken",
        contactBtn: "Direkte E-Mail",
        titlesByFilter: {
          all: "Ingenieur Maschinenbau, Systemtechnik & CAD-Automatisierung (M.Sc. / Dipl.-Ing.)",
          cad: "Ingenieur CAD-Automatisierung, Parametrik & MDAO (M.Sc. / Dipl.-Ing.)",
          testing: "Ingenieur Fluid-Prüfstände, Versuchstechnik & Qualität (M.Sc. / Dipl.-Ing.)",
          production: "Ingenieur Betrieb, Prozessautomatisierung & Produktion (M.Sc. / Dipl.-Ing.)"
        },
        summary:
          "Deutsch-französischer Doppel-Master-Absolvent im Maschinenbau (Arts et Métiers ParisTech und Karlsruher Institut für Technologie), derzeit Masterand am Deutschen Zentrum für Luft- und Raumfahrt (DLR) in Stuttgart im Bereich Python- und CAD-Automatisierung (CVeCS). Ich verbinde parametrische MDAO-Entwicklung mit Praxiserfahrung bei LATITUDE Aerospace: Installation von Fluidsystemen für neue Prüfstände, Hoch- und Niederdruck-Triebwerks- und Turbopumpenversuche, Qualitätsaufnahmen sowie Automatisierung von Jahresabschlüssen und Entwicklung des abteilungsübergreifenden Werks-Tools Offolio. Fliessend in Deutsch (C1), Englisch (C1), Französisch und Italienisch suche ich eine unbefristete Festanstellung (80 % bis 100 %) in der Schweiz ab Mitte März 2027.",
        quickFacts: [
          { label: "Anstellungsart", value: "Unbefristete Festanstellung, 80 % - 100 %" },
          { label: "Startdatum", value: "15. März 2027 (keine Kündigungsfrist)" },
          { label: "Schweiz-Mobilität", value: "ZH, VD, BS, ZG, NE, GE, BE, GR, VS, SG" },
          { label: "Sprachen", value: "FR (Muttersprache), EN (C1), DE (C1), IT (Fliessend)" }
        ]
      },
      sections: {
        experienceTitle: "Berufserfahrung",
        experienceSubtitle: "Filtern Sie nach Schwerpunkt, um relevante Erfolge hervorzuheben und den Profiltitel anzupassen.",
        educationTitle: "Ausbildung & Doppeldiplom",
        educationSubtitle: "Deutsch-französische Ingenieurausbildung zwischen ENSAM und den Master-Schwerpunkten am KIT.",
        projectsTitle: "Ingenieurprojekte & Engagement",
        projectsSubtitle: "Klicken Sie auf eine Karte für Kontext, genauen technischen Umfang, Werkzeuge und Ergebnisse.",
        skillsTitle: "Interaktive Kompetenz- & Tool-Matrix",
        skillsSubtitle: "Nach Bereich filtern oder direkt nach CAD-Software, Programmiersprache oder Prüfstandskompetenz suchen.",
        languagesTitle: "Sprachen & Zertifikate",
        contactTitle: "Kontakt für HR & Fachabteilungen",
        contactSubtitle: "Direkter Kontakt für Schweizer Recruiter und Teamleiter. Kein Visums-Sponsoring oder Kontingent erforderlich."
      },
      filters: [
        { id: "all", label: "Alle" },
        { id: "cad", label: "CAD-Automatisierung & KI" },
        { id: "testing", label: "Versuch & Prüfstand" },
        { id: "production", label: "Betrieb & Produktion" }
      ],
      experiences: [
        {
          id: "dlr",
          role: "Masterarbeit - Python- & CAD-Automatisierung (CVeCS)",
          org: "Deutsches Zentrum für Luft- und Raumfahrt (DLR)",
          period: "09/2026 - 03/2027",
          location: "Stuttgart, Deutschland",
          categories: ["cad"],
          tags: ["Python", "FreeCAD", "CATIA V5", "MDAO", "ISO/SAE/UN ECE", "LLM-Workflows"],
          summary: "Python/FreeCAD-Anwendung (CVeCS) zur automatisierten Fahrzeugaussenflächen-Generierung und Normenprüfung.",
          bullets: [
            "Entwicklung einer Python- und FreeCAD-Anwendung (CVeCS) sowie parametrischer CATIA-V5/FreeCAD-Ketten zur automatisierten Generierung von Fahrzeugaussenflächen.",
            "Reduktion der MDAO-Schnittstellenkomplexität von N(N-1) auf 2N (10 statt 20 bei 5 Disziplinen) und Parameterkompression um den Faktor 15 bis 20 (35 statt ~1 300 Parameter).",
            "Automatisierte Normenprüfung (22 Regeln aus 9 ISO-, SAE- und UN-ECE-Standards) für 100 % regelkonforme Geometrien in Sekunden sowie Untersuchung LLM-gestützter Workflows."
          ]
        },
        {
          id: "latitude-tests",
          role: "Praktikum Versuchs- & Fluidtechnik-Ingenieur (Abteilung TITAN)",
          org: "LATITUDE Aerospace",
          period: "07/2025 - 10/2025",
          location: "Reims, Frankreich",
          categories: ["testing"],
          tags: ["Fluidsysteme", "Neue Prüfstände", "Hoch-/Niederdruck", "Triebwerks- & Turbopumpentests", "Qualitätsaufnahmen"],
          summary: "Installation von Fluidsystemen neuer Prüfstände, Hoch- und Niederdruckversuche an Triebwerken/Turbopumpen und Qualitätsaufnahmen.",
          bullets: [
            "Installation der Fluidsysteme neuer Prüfstände sowie Mitwirkung bei Aufbau und Prüfstandskorrekturen.",
            "Durchführung von Hoch- und Niederdruck-Triebwerks- und Turbopumpentests.",
            "Qualitätsaufnahme der Anlagenkomponenten der Fluidnetzwerke nach der Installation."
          ]
        },
        {
          id: "latitude-finance",
          role: "Praktikum Assistenzingenieur - Finanzabteilung & Werks-Tools",
          org: "LATITUDE Aerospace",
          period: "09/2024 - 01/2025",
          location: "Reims, Frankreich",
          categories: ["production", "cad"],
          tags: ["Offolio", "Power BI", "Power Query", "Jahresabschlüsse", "Werks-Gantt", "BOM"],
          summary: "Automatisierung von Jahresabschlüssen und Einführung des abteilungsübergreifenden Planungstools Offolio.",
          bullets: [
            "Entwicklung von Automatisierungstools in Power BI und Power Query für Jahresabschlüsse sowie Betriebs-, Finanz-, Buchhaltungs- und HR-Tracking.",
            "Konzeption und Einführung des abteilungsübergreifenden Tools Offolio zur gemeinsamen Verwaltung von Gantt-Plänen und Werkszielen.",
            "Unterstützung bei Lieferantenkoordination und Stücklistenkontrolle (BOM)."
          ]
        }
      ],
      education: [
        {
          school: "Karlsruher Institut für Technologie (KIT)",
          tag: "Doppeldiplom · M.Sc.",
          degree: "Master of Science (M.Sc.) im Maschinenbau",
          period: "09/2024 - 03/2027",
          location: "Karlsruhe, Deutschland",
          layout: "pillar",
          modules: [
            {
              title: "Schwerpunkt Mikrosystemtechnik",
              items: ["Introduction to Microsystem Technology", "Fertigungsprozesse der Mikrosystemtechnik", "Nanotechnologie", "Bionik", "Produktentwicklung (Jungunternehmer)"]
            },
            {
              title: "Schwerpunkt Supply Chain Technologien",
              items: ["Logistics & Supply Chain Management", "Globale Logistik", "Energieeffiziente Intralogistik", "Lager- & Distributionssysteme", "Sicherheitstechnik (CE / ISO 12100)"]
            },
            {
              title: "Kern- & Wahlbereich Master",
              items: ["Data Science im Maschinenbau", "Modellierung, Simulation & Auslegung", "Mathematische Methoden", "Laborpraktikum", "Global Production", "Wirtschaft & Recht"]
            }
          ]
        },
        {
          school: "Arts et Métiers ParisTech (ENSAM)",
          tag: "Doppeldiplom · Dipl.-Ing.",
          degree: "Diplôme d'Ingénieur (M.Sc. / FH-Äquivalent Maschinenbau)",
          period: "09/2022 - 07/2025",
          location: "Lille & Paris, Frankreich",
          layout: "pillar",
          modules: [
            {
              title: "Produkt- & Systemkonstruktion",
              items: ["Maschinenkonstruktion (CAD/CAE/CAM)", "ISO GPS", "DFM / DFA", "Systemtechnik"]
            },
            {
              title: "Fertigung & Industrialisierung",
              items: ["CNC-Zerspanung", "Blechbearbeitung", "Spritzgiessen", "Industrialisierungsverfahren"]
            },
            {
              title: "Ingenieurwissenschaften & Management",
              items: ["Festkörpermechanik", "Werkstoffe", "Energietechnik & Strömungsmechanik", "Elektrotechnik", "Mathematik & Informatik", "Betriebswirtschaft & Organisation"]
            }
          ]
        },
        {
          school: "Lycée Marie Curie",
          tag: "Grundlagen · CPGE PT",
          degree: "Naturwissenschaftliche Vorbereitungsklassen (CPGE - Physik & Technik)",
          period: "09/2019 - 07/2022",
          location: "Nogent-sur-Oise (Oise), Frankreich",
          layout: "foundation",
          modules: [
            {
              title: "Intensivstudium",
              items: ["Mathematik", "Physik", "Mechanik", "Ingenieurwissenschaften", "Konstruktion"]
            }
          ]
        }
      ],
      projectLabels: {
        expand: "Technische Details anzeigen",
        collapse: "Details ausblenden",
        context: "Kontext",
        architecture: "Technischer Umfang & Umsetzung",
        tools: "Werkzeuge",
        outcome: "Ergebnisse"
      },
      projects: [
        {
          id: "jungunternehmer",
          title: "Prototyp eines automatisierten Medikamentenspenders (Jungunternehmer)",
          org: "Karlsruher Institut für Technologie (KIT)",
          period: "10/2024 - 03/2025",
          badge: "Mikrosystemtechnik & Prototyping",
          summary: "Sechsmonatige Teamentwicklung eines funktionsfähigen elektromechanischen Demonstrators unter Prof. Dario Mager.",
          context: "Durchgeführt im KIT-Modul Mikrosystemproduktentwicklung für junge Unternehmer von der Anforderungsdefinition bis zum getesteten Funktionsmuster.",
          architecture: "Ganzheitliche 3D-CAD-Konstruktion, Integration der Aktorik, Rapid Prototyping und Validierungstests.",
          tools: ["3D-CAD", "Elektromechanik", "Rapid Prototyping", "3D-Druck", "Validierungstests"],
          outcome: "Erfolgreiche Fertigstellung und Funktionsprüfung eines physischen Demonstrators in sechs Monaten."
        },
        {
          id: "pintle-perseus",
          title: "Pintle-Injektor-Projekt - Experimentalrakete PERSEUS",
          org: "ENSAM x CNES (Hochschulbetreutes Projekt)",
          period: "2023 - 2024",
          badge: "Antrieb & Raumfahrt",
          summary: "Von ENSAM-Professoren betreutes Studienprojekt im Rahmen des gemeinsamen PERSEUS-Raketenprogramms mit dem CNES.",
          context: "Akademisches Ingenieurprojekt unter Anleitung von ENSAM-Dozenten zur Unterstützung der Experimentalrakete PERSEUS (ENSAM und CNES).",
          architecture: "Technische Auslegung und Konstruktionsstudie für den Pintle-Injektor der Rakete PERSEUS.",
          tools: ["Maschinenbau", "Strömungsmechanik", "CAD", "Antriebstechnik", "CNES-Rahmen"],
          outcome: "Fachlich betreuter technischer Beitrag zum gemeinsamen ENSAM- und CNES-Programm PERSEUS."
        },
        {
          id: "gadzspace",
          title: "Vizepräsident von Gadz'Space (Studentenwettbewerb C'Space)",
          org: "Studentenverein Gadz'Space (ENSAM Lille)",
          period: "2022 - 2024",
          badge: "Raumfahrt-Verein",
          summary: "Vizepräsident des für den CNES-Wettbewerb C'Space angemeldeten Studentenvereins (Vorplanungs- und Zeichnungsphase).",
          context: "Eigenständige studentische Vereinsinitiative, getrennt vom hochschulbetreuten ENSAM/CNES-Projekt PERSEUS Pintle.",
          architecture: "Teamkoordination und Erstellung vorläufiger Raketenpläne für den Wettbewerb C'Space (im Planungsstadium abgeschlossen, ohne fertige Endkonstruktion).",
          tools: ["Teamkoordination", "Vorplanung & Zeichnungen", "Projektorganisation"],
          outcome: "Strukturierung des Studententeams und Ausarbeitung der Vorplanungsunterlagen."
        },
        {
          id: "optimization",
          title: "Restringierte numerische Optimierung & Machine Learning from Scratch",
          org: "Arts et Métiers ParisTech (ENSAM)",
          period: "2022 - 2025",
          badge: "Wissenschaftliches Python",
          summary: "Eigenständige Implementierung von Optimierungslösern und KNN-Klassifikatoren in Python und NumPy.",
          context: "Ingenieurmathematische Projekte zum tiefen Verständnis numerischer Stabilität und Nebenbedingungen ohne Black-Box-Bibliotheken.",
          architecture: "Programmierung von projiziertem Gradientenabstieg, primal-dualem Uzawa-Algorithmus, Goldener-Schnitt-Suche, Kleinste-Quadrate-Regression und KNN-Klassifikation.",
          tools: ["Python", "NumPy", "Matplotlib", "Optimierung", "KNN", "Regression"],
          outcome: "Modulare, nachvollziehbare numerische Löser für technische Auslegungs- und Datenanalyseaufgaben."
        },
        {
          id: "iot",
          title: "Echtzeit-IoT-System zur Fertigungslinien-Überwachung",
          org: "Arts et Métiers ParisTech (ENSAM)",
          period: "2023 - 2024",
          badge: "Embedded & IoT",
          summary: "Kompletter Demonstrator aus physischen Sensoren, C/C++-Mikrocontrollern (Arduino), SQL-Datenbank und Web-Dashboard.",
          context: "Industrie-4.0-Projekt zur kontinuierlichen Erfassung und Echtzeit-Visualisierung von Produktionskennzahlen.",
          architecture: "Sensoranbindung an Arduino-Mikrocontroller in C/C++, strukturierte Speicherung in SQL und Live-Darstellung über eine Weboberfläche.",
          tools: ["C/C++", "Arduino", "Sensoren", "SQL-Datenbank", "Live-Monitoring"],
          outcome: "Durchgängige Telemetriekette vom physischen Sensor bis zur Live-Visualisierung im Browser."
        },
        {
          id: "safety-leadership",
          title: "Sicherheitsleiter (3 000 Gäste), Robotik & Führung",
          org: "AEG ENSAM Lille, AMJE Defense Hackathon, Aristée & Pfadfinder",
          period: "2022 - Laufend",
          badge: "Betrieb & Führung",
          summary: "Sicherheitskonzepte für Galas mit 3 000 Gästen (Siemens, Socotec, SDIS 59), 2. Platz AMJE Defense Hackathon, Robotik & Pfadfinder.",
          context: "Operative Verantwortung bei Grossveranstaltungen, Technik-Wettbewerben und langjähriger Jugendarbeit.",
          architecture: "Brandschutz- und Sicherheitslastenhefte für 3 000 Gäste in Abstimmung mit Siemens, Socotec, Alpes Contrôle, Stadt Lille und Feuerwehr SDIS 59; Coupe de France de Robotique; Mitgründer Aristée; 16 Jahre Pfadfinder (5 J. Leiter, 2 J. Kassierer); Präsident Improtheater-Club; Nachhilfelehrer (Academia, Alveus); 8 Jahre Judo.",
          tools: ["Sicherheitsmanagement", "Behördenkoordination", "Robotik", "PSC1 & EPI"],
          outcome: "Sichere Durchführung von Grossveranstaltungen und 2. Platz beim AMJE-Verteidigungs-Hackathon."
        }
      ],
      skillCategories: [
        { id: "all", label: "Alle Bereiche" },
        { id: "cad", label: "CAD / CAE / CAM & PLM" },
        { id: "code", label: "Code, Daten & Steuerung" },
        { id: "hardware", label: "Fluidik, Versuch & Fertigung" }
      ],
      skillSearchPlaceholder: "Nach Tool oder Kompetenz suchen (z. B. CATIA, Python, FreeCAD, Offolio, Abaqus, SQL)...",
      skills: [
        { name: "CATIA V5 (Part, Surface, Assembly, Kinematics)", category: "cad", proof: "DLR Stuttgart & ENSAM" },
        { name: "FreeCAD & Parametrisches Python-CAD / MDAO (CVeCS)", category: "cad", proof: "DLR Stuttgart" },
        { name: "Dassault Systèmes 3DEXPERIENCE (CAD & PLM)", category: "cad", proof: "ENSAM" },
        { name: "OnShape & AutoCAD", category: "cad", proof: "ENSAM & Projekte" },
        { name: "Abaqus (FEM) & Modellierung / Simulation", category: "cad", proof: "ENSAM & KIT" },
        { name: "PowerMill (CAM)", category: "cad", proof: "ENSAM" },
        { name: "KiCad & CES EduPack", category: "cad", proof: "ENSAM & KIT" },
        { name: "ISO GPS & DFM/DFA", category: "cad", proof: "ENSAM" },
        { name: "Python (NumPy, Matplotlib, Data Science, CAD & LLM)", category: "code", proof: "DLR, KIT & ENSAM" },
        { name: "Restringierte numerische Optimierung & KNN", category: "code", proof: "ENSAM" },
        { name: "Power BI, Power Query & Finanz-Automatisierung", category: "code", proof: "LATITUDE Aerospace (Finanzen)" },
        { name: "Offolio (Werksweites Gantt- & Ziel-Tool)", category: "code", proof: "LATITUDE Aerospace" },
        { name: "C/C++ (Arduino Sensorerfassung)", category: "code", proof: "ENSAM IoT-Projekt" },
        { name: "MATLAB / Simulink", category: "code", proof: "ENSAM & KIT" },
        { name: "SQL & Echtzeit-Monitoring", category: "code", proof: "ENSAM IoT-Projekt" },
        { name: "Git / GitLab", category: "code", proof: "DLR & Projekte" },
        { name: "Installation von Fluidsystemen neuer Prüfstände", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Hoch-/Niederdruck-Triebwerks- & Turbopumpentests", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Qualitätsaufnahmen & Prüfstandskorrekturen", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Mikrosystemtechnik, Fertigungsprozesse, Nano & Bionik", category: "hardware", proof: "KIT-Schwerpunkt" },
        { name: "Supply Chain, Global Production & Intralogistik", category: "hardware", proof: "KIT-Schwerpunkt" },
        { name: "CNC, Blechbearbeitung, Spritzgiessen & 3D-Druck", category: "hardware", proof: "ENSAM & KIT" },
        { name: "Sicherheitstechnik & Maschinensicherheit (CE / ISO 12100)", category: "hardware", proof: "KIT Sicherheitstechnik" }
      ],
      languages: [
        { name: "Französisch", level: "Muttersprache", pct: 100 },
        { name: "Englisch", level: "Fliessend (C1)", pct: 92 },
        { name: "Deutsch", level: "Fliessend / Verhandlungssicher (C1, KIT & DLR)", pct: 92 },
        { name: "Italienisch", level: "Fliessend", pct: 88 }
      ],
      certifications: [
        "Führerschein Kategorie B",
        "Ersthelfer-Zertifikat (PSC1)",
        "Brandschutzhelfer (EPI)"
      ],
      contactCard: {
        readyTitle: "Bereit für die Schweiz ab 15. März 2027",
        readyText: "Französischer Staatsbürger (EU/EFTA), direkt berechtigt für die Schweizer Aufenthaltsbewilligung B im Rahmen des Personenfreizügigkeitsabkommens, ohne Visums-Sponsoring oder Kontingent. Verfügbar für Gespräche auf Deutsch (C1), Englisch (C1) oder Französisch.",
        addressLabel: "Hauptwohnsitz",
        addressValue: "Place Jules Renard, 75017 Paris, Frankreich (Derzeit in Stuttgart für die Masterarbeit am DLR)",
        salaryLabel: "Gewünschtes Pensum",
        salaryValue: "80 % - 100 % unbefristet"
      }
    }
  }
};
