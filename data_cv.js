// Structured multilingual CV & Portfolio data strictly grounded in profile_master/candidate_facts.json
// Zero em-dashes or en-dashes.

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
          cad: "CAD Automation, Parametric Engineering & AI Workflows Engineer (M.Sc. / Dipl.-Ing.)",
          testing: "Test Bench, Fluidic Systems & Commissioning Support Engineer (M.Sc. / Dipl.-Ing.)",
          production: "Industrialization, Production & Quality Engineering Graduate (M.Sc. / Dipl.-Ing.)"
        },
        summary:
          "Franco-German double-degree engineer in Mechanical and Industrial Engineering (Arts et Metiers ParisTech and Karlsruhe Institute of Technology), currently completing my Master's thesis at the German Aerospace Center (DLR) in Stuttgart. I combine Python-driven 3D CAD automation and normative validation loops with hands-on experience supporting aerospace fluidic test benches, engine and turbopump test campaigns, and industrial operations. Fluent in French, English (C1), German (B2), and Italian, I am seeking a permanent full-time engineering position (80% to 100%) in Switzerland starting mid-March 2027.",
        quickFacts: [
          { label: "Target Contract", value: "Permanent (CDI), 80% - 100%" },
          { label: "Start Date", value: "March 15, 2027 (no blocking notice)" },
          { label: "Swiss Mobility", value: "ZH, VD, BS, ZG, NE, GE, BE, GR, VS, SG" },
          { label: "Languages", value: "FR (Native), EN (C1), DE (B2), IT (Fluent)" }
        ]
      },
      sections: {
        experienceTitle: "Professional Experience",
        experienceSubtitle: "Filter by engineering focus to highlight relevant achievements and adapt the executive headline.",
        educationTitle: "Education & Double Degree",
        educationSubtitle: "Franco-German engineering training combining French mechanical design rigor and German industrial systems.",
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
        { id: "production", label: "Production & Quality" }
      ],
      experiences: [
        {
          id: "dlr",
          role: "Master's Thesis Researcher - CAD Automation & Parametric Engineering",
          org: "Deutsches Zentrum fur Luft- und Raumfahrt (DLR)",
          period: "09/2026 - 03/2027",
          location: "Stuttgart, Germany",
          categories: ["cad"],
          tags: ["Python", "CATIA V5", "FreeCAD", "CAE Validation", "LLM Workflows"],
          summary: "Automated 3D geometry generation and normative validation pipelines for certified vehicles.",
          bullets: [
            "Developing automated parametric and generative 3D CAD chains in Python, CATIA V5, and FreeCAD to accelerate the design of certified vehicles.",
            "Implementing automated normative validation loops connecting technical specifications, CAE calculations, and manufacturing constraints.",
            "Exploring Large Language Model (LLM) assisted architectures to facilitate geometry generation directly from engineering requirements."
          ]
        },
        {
          id: "latitude-2025",
          role: "Test & Commissioning Engineering Intern (TITAN Fluidic Test Benches)",
          org: "LATITUDE Aerospace",
          period: "02/2025 - 07/2025",
          location: "Reims, France",
          categories: ["testing", "production"],
          tags: ["Fluidic Test Benches", "High/Low Pressure", "Quality Inspections", "BOM", "Power BI", "Power Query", "Offolio"],
          summary: "Field support on propulsion fluidic test benches combined with supplier coordination and cross-team operational dashboards.",
          bullets: [
            "Participated in assembling fluidic network test benches and assisted with high- and low-pressure engine and turbopump test campaigns.",
            "Supported equipment quality inspections on fluidic networks and contributed to corrective adjustments on the test benches.",
            "Handled technical coordination and order follow-up with suppliers, including bills of materials (BOM) and part conformity checks.",
            "Created and deployed cross-departmental tracking tools (Power BI, Power Query, Offolio) to improve visibility across design, testing, production, finance, and HR teams."
          ]
        },
        {
          id: "latitude-2023",
          role: "Industrial Operations & Production Intern",
          org: "LATITUDE Aerospace",
          period: "06/2023 - 07/2023",
          location: "Reims, France",
          categories: ["production", "testing"],
          tags: ["Workshop Assembly", "Tooling", "Quality Control", "Manufacturing Docs"],
          summary: "Hands-on aerospace workshop immersion covering assembly, tooling, and quality documentation.",
          bullets: [
            "Supported workshop assembly operations, tooling preparation, quality inspections, and manufacturing documentation in a fast-paced aerospace startup."
          ]
        }
      ],
      education: [
        {
          school: "Karlsruhe Institute of Technology (KIT)",
          degree: "Master of Science (M.Sc.) - Franco-German Double Degree in Mechanical & Industrial Engineering",
          period: "09/2024 - 03/2027",
          location: "Karlsruhe, Germany",
          specialties: [
            "Microsystems Engineering (Mikrosystemtechnik)",
            "Logistics and Supply Chain Management",
            "Global Production",
            "Machine Safety (CE directives / ISO 12100)"
          ]
        },
        {
          school: "Arts et Metiers ParisTech (ENSAM)",
          degree: "Diplome d'Ingenieur (Master of Science equivalent / Swiss HES Engineer equivalent)",
          period: "09/2022 - 07/2025",
          location: "Lille & Paris, France",
          specialties: [
            "Mechanical Design (CAD/CAE/CAM, ISO GPS / GD&T, DFM/DFA)",
            "CNC Machining, Sheet Metal, and Plastic Injection",
            "Fluid Mechanics and Electrical Engineering",
            "Industrialization and Manufacturing Methods"
          ]
        },
        {
          school: "Lycee Marie Curie",
          degree: "Preparatory Classes for Engineering Schools (CPGE - Physics & Technology, PT)",
          period: "09/2019 - 07/2022",
          location: "Nogent-sur-Oise (Oise), France",
          specialties: [
            "Intensive mathematics, physics, mechanics, industrial engineering sciences, and mechanical design."
          ]
        }
      ],
      projectLabels: {
        expand: "View technical details",
        collapse: "Hide details",
        context: "Context",
        architecture: "Technical Architecture & Work",
        tools: "Tools & Stack",
        outcome: "Key Outcomes"
      },
      projects: [
        {
          id: "jungunternehmer",
          title: "Automated Medication Dispenser Prototype (Jungunternehmer)",
          org: "Karlsruhe Institute of Technology (KIT)",
          period: "10/2024 - 03/2025",
          badge: "Mechatronics & Prototyping",
          summary: "Six-month team development of a functional electromechanical demonstrator supervised by Prof. Dario Mager.",
          context: "Interdisciplinary engineering entrepreneurship project at KIT aimed at designing a safe, reliable automated medication dispensing device from initial requirements to physical validation.",
          architecture: "End-to-end mechanical and electromechanical design covering 3D CAD assemblies, actuation integration, rapid prototyping iterations, and functional safety verification.",
          tools: ["3D CAD", "Electromechanical Actuation", "Rapid Prototyping", "3D Printing", "Validation Testing"],
          outcome: "Delivered a working physical demonstrator within six months, validated through functional testing under Prof. Dario Mager's supervision."
        },
        {
          id: "optimization",
          title: "Constrained Numerical Optimization & Machine Learning from Scratch",
          org: "Arts et Metiers ParisTech (ENSAM)",
          period: "2022 - 2025",
          badge: "Scientific Python & Algorithms",
          summary: "Implementation of constrained optimization solvers and classification models directly in Python and NumPy.",
          context: "Applied mathematics and scientific computing coursework focused on understanding algorithm convergence, numerical stability, and constraint handling without black-box libraries.",
          architecture: "Coded Projected Gradient Descent, primal-dual Uzawa Lagrangian solvers, Golden-section line search, least-squares regression on noisy signals, and k-Nearest Neighbors (KNN) classifiers from first principles.",
          tools: ["Python", "NumPy", "Matplotlib", "Constrained Optimization", "KNN", "Least-Squares Regression"],
          outcome: "Built modular, transparent numerical solvers capable of optimizing constrained engineering problems and fitting noisy experimental datasets."
        },
        {
          id: "iot",
          title: "Real-Time Industrial Production Line IoT Monitoring System",
          org: "Arts et Metiers ParisTech (ENSAM)",
          period: "2023 - 2024",
          badge: "Embedded Systems & Data",
          summary: "Full-stack hardware-to-web demonstrator connecting physical sensors, Arduino C/C++, SQL, and live monitoring.",
          context: "Industry 4.0 engineering project designed to capture physical production line metrics continuously and display status updates to operators in real time.",
          architecture: "Interfaced physical sensors with C/C++ microcontrollers (Arduino), logged structured measurements into a relational SQL database, and served a live web visualization dashboard.",
          tools: ["C/C++", "Arduino", "Physical Sensors", "SQL Database", "Web Visualization"],
          outcome: "Demonstrated reliable end-to-end telemetry from shop-floor sensors to live browser charts."
        },
        {
          id: "rocketry",
          title: "Experimental Rocketry & Robotics Competitions",
          org: "Gadz'Space (CNES CSpace / PERSEUS) & ENSAM",
          period: "2022 - 2025",
          badge: "Aerospace & Robotics",
          summary: "Vice President of Gadz'Space coordinating national student rocketry projects, plus robotics and defense hackathon.",
          context: "Hands-on aerospace and systems engineering outside the classroom, coordinating multi-disciplinary student teams under strict safety and launch-campaign deadlines.",
          architecture: "Coordinated experimental rocket projects for CNES CSpace and PERSEUS campaigns as Vice President of Gadz'Space, competed in the Coupe de France de Robotique, and tackled rapid prototyping challenges at the AMJE Defense Hackathon.",
          tools: ["Systems Coordination", "Aerospace Design", "Robotics", "Rapid Prototyping", "Team Leadership"],
          outcome: "Successfully coordinated student rocketry teams and earned 2nd place at the AMJE Defense Hackathon."
        },
        {
          id: "leadership",
          title: "Entrepreneurship, Event Safety & Community Leadership",
          org: "Aristee, Large-Scale Events & Scouting",
          period: "Ongoing",
          badge: "Leadership & Operations",
          summary: "Co-Founder of Aristee, Safety Lead for 3,000-attendee events, and 16 years in Scouting.",
          context: "Long-term commitment to taking operational responsibility, managing risk under pressure, and leading diverse groups toward concrete goals.",
          architecture: "Co-founded Aristee, managed safety operations for major events gathering 3,000 participants, and led youth groups over 16 years of Scouting.",
          tools: ["Project Ownership", "Risk & Safety Management", "Team Leadership", "PSC1 & EPI Certified"],
          outcome: "Developed calm decision-making, clear communication, and strong accountability transferable directly to industrial and R&D teams."
        }
      ],
      skillCategories: [
        { id: "all", label: "All Domains" },
        { id: "cad", label: "CAD / CAE / CAM & PLM" },
        { id: "code", label: "Programming & Data" },
        { id: "hardware", label: "Field, Fluids & Manufacturing" }
      ],
      skillSearchPlaceholder: "Search a tool or skill (e.g. CATIA, Python, Abaqus, SQL, ISO GPS)...",
      skills: [
        { name: "CATIA V5 (Part, Surface, Assembly, Kinematics)", category: "cad", proof: "DLR Stuttgart & ENSAM" },
        { name: "Dassault Systemes 3DEXPERIENCE (CAD & PLM)", category: "cad", proof: "ENSAM" },
        { name: "FreeCAD (Parametric Python Scripting)", category: "cad", proof: "DLR Stuttgart" },
        { name: "OnShape & AutoCAD", category: "cad", proof: "ENSAM & Projects" },
        { name: "Abaqus (FEA)", category: "cad", proof: "ENSAM" },
        { name: "PowerMill (CAM)", category: "cad", proof: "ENSAM" },
        { name: "KiCad & CES EduPack", category: "cad", proof: "ENSAM & KIT" },
        { name: "ISO GPS / GD&T & DFM/DFA", category: "cad", proof: "ENSAM" },
        { name: "Python (NumPy, Matplotlib, CAD Automation, LLM Workflows)", category: "code", proof: "DLR Stuttgart & ENSAM" },
        { name: "Constrained Numerical Optimization & KNN", category: "code", proof: "ENSAM" },
        { name: "C/C++ (Arduino Microcontrollers)", category: "code", proof: "ENSAM IoT Project" },
        { name: "MATLAB / Simulink", category: "code", proof: "ENSAM & KIT" },
        { name: "SQL", category: "code", proof: "ENSAM IoT Project" },
        { name: "Power BI, Power Query & Offolio", category: "code", proof: "LATITUDE Aerospace" },
        { name: "Git", category: "code", proof: "DLR & Projects" },
        { name: "Fluidic Test Bench Assembly & High/Low Pressure Campaigns", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Equipment Quality Inspections & Bench Corrective Actions", category: "hardware", proof: "LATITUDE Aerospace" },
        { name: "Supplier Technical Coordination & BOM Management", category: "hardware", proof: "LATITUDE Aerospace" },
        { name: "CNC Machining, Sheet Metal & Plastic Injection", category: "hardware", proof: "ENSAM" },
        { name: "Rapid Prototyping (3D Printing & Electromechanical)", category: "hardware", proof: "KIT Jungunternehmer" },
        { name: "Machine Safety (CE Directives / ISO 12100)", category: "hardware", proof: "KIT" },
        { name: "Microsystems Engineering (Mikrosystemtechnik)", category: "hardware", proof: "KIT" }
      ],
      languages: [
        { name: "French", level: "Native", pct: 100 },
        { name: "English", level: "Fluent (C1)", pct: 92 },
        { name: "German", level: "Working Proficiency (B2, KIT & DLR)", pct: 80 },
        { name: "Italian", level: "Fluent", pct: 88 }
      ],
      certifications: [
        "Driving License (Category B)",
        "First Aid Certification (PSC1)",
        "Fire Safety First Responder (EPI)"
      ],
      contactCard: {
        readyTitle: "Ready for Switzerland from March 15, 2027",
        readyText: "French citizen (EU/EFTA), directly eligible for a Swiss B Permit under the Free Movement of Persons Agreement, with no visa sponsorship or quota required. Available for technical interviews in English, French, or German.",
        addressLabel: "Official Address",
        addressValue: "Place Jules Renard, 75017 Paris, France (Currently based in Stuttgart, Germany for DLR thesis)",
        salaryLabel: "Target Activity",
        salaryValue: "80% - 100% Permanent Contract (CDI)"
      }
    },

    fr: {
      pageTitle: "Thibault Gindre | Ingenieur Mecanique, Systemes & Automatisation CAO",
      nav: {
        summary: "Profil",
        experience: "Experiences",
        education: "Formation",
        projects: "Projets",
        skills: "Competences",
        contact: "Contact"
      },
      hero: {
        badgeAvailability: "Disponible a 100 % des le 15 mars 2027 (mi-mars 2027)",
        badgePermit: "Citoyen UE/AELE (Eligible Permis B Suisse sans quota)",
        location: "Stuttgart, Allemagne (DLR) / Paris, France | Mobile dans toute la Suisse",
        downloadPdf: "Telecharger le CV 1 page (PDF FR)",
        printBtn: "Imprimer A4",
        contactBtn: "Email direct",
        titlesByFilter: {
          all: "Ingenieur Genie Mecanique, Systemes & Automatisation CAO (M.Sc. / Dipl.-Ing.)",
          cad: "Ingenieur Automatisation CAO, Ingenierie Parametrique & Workflows IA (M.Sc. / Dipl.-Ing.)",
          testing: "Ingenieur Appui Essais Fluides, Bancs d'Essais & Qualite (M.Sc. / Dipl.-Ing.)",
          production: "Ingenieur Industrialisation, Production & Qualite (M.Sc. / Dipl.-Ing.)"
        },
        summary:
          "Ingenieur franco-allemand en fin de double diplome en Genie Mecanique et Industriel (Arts et Metiers ParisTech et Karlsruhe Institute of Technology), je realise actuellement mon projet de fin d'etudes au centre aerospatial allemand (DLR) a Stuttgart. J'allie l'automatisation CAO 3D sous Python et les boucles de validation normative a une experience terrain en appui au montage de bancs d'essais fluides, aux essais moteur et turbopompe haute et basse pression et aux operations industrielles. Trilingue francais, anglais (C1) et allemand (B2), avec un italien courant, je recherche un CDI (80 % a 100 %) en Suisse des mi-mars 2027.",
        quickFacts: [
          { label: "Contrat vise", value: "CDI, 80 % - 100 %" },
          { label: "Disponibilite", value: "15 mars 2027 (sans preavis bloquant)" },
          { label: "Mobilite Suisse", value: "ZH, VD, BS, ZG, NE, GE, BE, GR, VS, SG" },
          { label: "Langues", value: "FR (Natif), EN (C1), DE (B2), IT (Courant)" }
        ]
      },
      sections: {
        experienceTitle: "Experiences Professionnelles",
        experienceSubtitle: "Filtrez par domaine d'ingenierie pour mettre en avant les realisations pertinentes et adapter le titre principal.",
        educationTitle: "Formation & Double Diplome",
        educationSubtitle: "Cursus franco-allemand associant la rigueur de conception mecanique des Arts et Metiers et l'approche systeme du KIT.",
        projectsTitle: "Projets d'Ingenierie & Engagements",
        projectsSubtitle: "Cliquez sur une carte pour consulter le contexte, l'architecture technique, les outils et les resultats obtenus.",
        skillsTitle: "Matrice Interactive de Competences & Outils",
        skillsSubtitle: "Filtrez par categorie ou recherchez un logiciel CAO, un langage ou une competence terrain.",
        languagesTitle: "Langues & Certifications",
        contactTitle: "Contact Direct Recruteurs & Managers",
        contactSubtitle: "Acces direct pour les equipes RH et responsables techniques suisses. Aucun parrainage ni quota requis."
      },
      filters: [
        { id: "all", label: "Tout" },
        { id: "cad", label: "Automatisation CAO & IA" },
        { id: "testing", label: "Essais & Terrain" },
        { id: "production", label: "Production & Qualite" }
      ],
      experiences: [
        {
          id: "dlr",
          role: "Projet de Fin d'Etudes - Automatisation CAO et Ingenierie Parametrique",
          org: "Deutsches Zentrum fur Luft- und Raumfahrt (DLR)",
          period: "09/2026 - 03/2027",
          location: "Stuttgart, Allemagne",
          categories: ["cad"],
          tags: ["Python", "CATIA V5", "FreeCAD", "Validation CAE", "Workflows LLM"],
          summary: "Chaines automatisees de modelisation 3D parametrique et validation normative pour vehicules certifies.",
          bullets: [
            "Developpement sous Python, CATIA V5 et FreeCAD de chaines automatisees de modelisation 3D parametrique et generative pour accelerer la conception de vehicules certifies.",
            "Mise en place de boucles de validation normative automatiques reliant les specifications techniques, les calculs CAE et les contraintes de fabrication.",
            "Exploration d'architectures d'assistance par modeles de langage (LLM) pour faciliter la generation geometrique a partir des exigences d'ingenierie."
          ]
        },
        {
          id: "latitude-2025",
          role: "Ingenieur Essais et Mise en service (Bancs fluides TITAN) - Stage",
          org: "LATITUDE Aerospace",
          period: "02/2025 - 07/2025",
          location: "Reims, France",
          categories: ["testing", "production"],
          tags: ["Bancs fluides", "Haute/Basse pression", "Releve qualite", "BOM", "Power BI", "Power Query", "Offolio"],
          summary: "Appui terrain sur bancs d'essais fluides moteur/turbopompe, suivi fournisseurs et tableaux de bord transverses.",
          bullets: [
            "Participation au montage des bancs d'essais pour les reseaux fluides et assistance aux essais moteur et turbopompe en haute et basse pression.",
            "Appui au releve qualite des equipements des reseaux fluides et participation aux actions de correction sur les bancs d'essais.",
            "Coordination technique et suivi des commandes aupres des fournisseurs (nomenclatures BOM, conformite des pieces).",
            "Creation et deploiement d'outils de suivi transverses (Power BI, Power Query, Offolio) pour fluidifier la visibilite entre les equipes conception, essais, production, finance et RH."
          ]
        },
        {
          id: "latitude-2023",
          role: "Stage Operations Industrielles et Production",
          org: "LATITUDE Aerospace",
          period: "06/2023 - 07/2023",
          location: "Reims, France",
          categories: ["production", "testing"],
          tags: ["Assemblage atelier", "Outillages", "Controles qualite", "Documentation fabrication"],
          summary: "Immersion atelier dans un environnement aerospatial exigeant (assemblage, outillages et qualite).",
          bullets: [
            "Appui aux operations d'assemblage en atelier, preparation d'outillages, controles qualite et formalisation de la documentation de fabrication."
          ]
        }
      ],
      education: [
        {
          school: "Karlsruhe Institute of Technology (KIT)",
          degree: "Master of Science (M.Sc.) - Double Diplome Franco-Allemand en Genie Mecanique et Industriel",
          period: "09/2024 - 03/2027",
          location: "Karlsruhe, Allemagne",
          specialties: [
            "Microsystemes (Mikrosystemtechnik)",
            "Logistique et Supply Chain Management",
            "Production globale",
            "Securite des machines (normes CE / ISO 12100)"
          ]
        },
        {
          school: "Arts et Metiers ParisTech (ENSAM)",
          degree: "Diplome d'Ingenieur (equivalent Master / Ingenieur HES)",
          period: "09/2022 - 07/2025",
          location: "Lille et Paris, France",
          specialties: [
            "Conception mecanique (CAO/IAO/FAO, cotation ISO GPS, DFM/DFA)",
            "Usinage CNC, tolerie et injection plastique",
            "Mecanique des fluides et electrotechnique",
            "Industrialisation et methodes"
          ]
        },
        {
          school: "Lycee Marie Curie",
          degree: "Classes Preparatoires aux Grandes Ecoles (CPGE - Physique et Technologie, PT)",
          period: "09/2019 - 07/2022",
          location: "Nogent-sur-Oise (Oise), France",
          specialties: [
            "Mathematiques, physique, mecanique, sciences industrielles et conception mecanique."
          ]
        }
      ],
      projectLabels: {
        expand: "Voir le detail technique",
        collapse: "Masquer le detail",
        context: "Contexte",
        architecture: "Architecture technique et realisation",
        tools: "Outils utilises",
        outcome: "Resultats"
      },
      projects: [
        {
          id: "jungunternehmer",
          title: "Prototype de distributeur automatise de medicaments (Jungunternehmer)",
          org: "Karlsruhe Institute of Technology (KIT)",
          period: "10/2024 - 03/2025",
          badge: "Mecatronique & Prototypage",
          summary: "Conception et realisation en equipe d'un demonstrateur electromecanique fonctionnel sur six mois sous la supervision du Prof. Dario Mager.",
          context: "Projet interdisciplinaire d'entrepreneuriat technologique au KIT visant a concevoir un distributeur automatise fiable de la phase cahier des charges jusqu'a la validation physique.",
          architecture: "Conception mecanique et electromecanique complete couvrant la CAO 3D, l'integration de l'actionnement, le prototypage rapide et les tests fonctionnels.",
          tools: ["CAO 3D", "Actionnement electromecanique", "Prototypage rapide", "Impression 3D", "Tests de validation"],
          outcome: "Livraison d'un demonstrateur physique fonctionnel en six mois, valide sous la supervision du Prof. Dario Mager."
        },
        {
          id: "optimization",
          title: "Optimisation numerique sous contraintes & Machine Learning from scratch",
          org: "Arts et Metiers ParisTech (ENSAM)",
          period: "2022 - 2025",
          badge: "Python Scientifique & Algorithmes",
          summary: "Developpement en Python et NumPy de solveurs d'optimisation sous contraintes et d'algorithmes de classification.",
          context: "Projets de calcul scientifique visant a maitriser la convergence, la stabilite numerique et la gestion des contraintes sans dependre de boites noires.",
          architecture: "Implementation du gradient projete, de l'algorithme primal-dual d'Uzawa (Lagrangien), de la recherche lineaire de la section doree, de la regression aux moindres carres sur signaux bruites et du classifieur k-Nearest Neighbors (KNN).",
          tools: ["Python", "NumPy", "Matplotlib", "Optimisation sous contraintes", "KNN", "Moindres carres"],
          outcome: "Bibliotheque de solveurs numeriques clairs et reproductibles pour l'optimisation d'ingenierie et l'analyse de signaux."
        },
        {
          id: "iot",
          title: "Systeme IoT de suivi de ligne industrielle en temps reel",
          org: "Arts et Metiers ParisTech (ENSAM)",
          period: "2023 - 2024",
          badge: "Systemes Embarques & Data",
          summary: "Demonstrateur complet reliant capteurs physiques, microcontroleurs C/C++ (Arduino), base SQL et interface web temps reel.",
          context: "Projet Industrie 4.0 dedie a la remontee continue de mesures terrain et a la visualisation en direct de l'etat d'une ligne industrielle.",
          architecture: "Acquisition via capteurs physiques connectes a des microcontroleurs Arduino programmes en C/C++, stockage structure dans une base de donnees SQL et affichage sur un tableau de bord web.",
          tools: ["C/C++", "Arduino", "Capteurs physiques", "Base SQL", "Interface web"],
          outcome: "Chaine de telemetrie bout-en-bout fonctionnelle du capteur physique jusqu'a la visualisation web en temps reel."
        },
        {
          id: "rocketry",
          title: "Projets fusees experimentales & robotique",
          org: "Gadz'Space (CNES CSpace / PERSEUS) & ENSAM",
          period: "2022 - 2025",
          badge: "Aerospatial & Robotique",
          summary: "Vice-President de Gadz'Space (campagnes CNES CSpace et PERSEUS), Coupe de France de Robotique et 2e place Hackathon AMJE Defense.",
          context: "Engagement technique exigeant en dehors des cours, en coordination d'equipes etudiantes multidisciplinaires sous contraintes de securite et de delais.",
          architecture: "Coordination des projets de fusees experimentales CNES CSpace et PERSEUS au sein de Gadz'Space, participation a la Coupe de France de Robotique et resolution rapide de defis d'ingenierie au Hackathon AMJE Defense.",
          tools: ["Coordination systeme", "Conception aerospatiale", "Robotique", "Prototypage rapide", "Leadership"],
          outcome: "Pilotage des campagnes fusees etudiantes et obtention de la 2e place au Hackathon AMJE Defense."
        },
        {
          id: "leadership",
          title: "Entrepreneuriat, securite evenementielle et engagement associatif",
          org: "Aristee, Evenements 3 000 personnes & Scoutisme",
          period: "Continu",
          badge: "Leadership & Operations",
          summary: "Co-fondateur d'Aristee, Responsable Securite (evenements de 3 000 participants) et 16 ans de scoutisme.",
          context: "Habitude de prendre des responsabilites operationnelles concretes, de gerer la securite sous pression et d'encadrer des equipes variees.",
          architecture: "Co-fondation d'Aristee, organisation de la securite sur des evenements reunissant 3 000 participants et encadrement de jeunes pendant 16 ans dans le scoutisme.",
          tools: ["Gestion de projet", "Gestion des risques", "Encadrement", "Certifications PSC1 & EPI"],
          outcome: "Sang-froid, communication claire et sens des responsabilites directement transposables en environnement industriel."
        }
      ],
      skillCategories: [
        { id: "all", label: "Tous les domaines" },
        { id: "cad", label: "CAO / IAO / FAO & PLM" },
        { id: "code", label: "Programmation & Data" },
        { id: "hardware", label: "Terrain, Fluides & Fabrication" }
      ],
      skillSearchPlaceholder: "Rechercher un outil ou une competence (ex. CATIA, Python, Abaqus, SQL, ISO GPS)...",
      skills: [
        { name: "CATIA V5 (Part, Surface, Assembly, Kinematics)", category: "cad", proof: "DLR Stuttgart & ENSAM" },
        { name: "Dassault Systemes 3DEXPERIENCE (CAO & PLM)", category: "cad", proof: "ENSAM" },
        { name: "FreeCAD (Scripting parametrique Python)", category: "cad", proof: "DLR Stuttgart" },
        { name: "OnShape & AutoCAD", category: "cad", proof: "ENSAM & Projets" },
        { name: "Abaqus (Elements finis FEA)", category: "cad", proof: "ENSAM" },
        { name: "PowerMill (FAO)", category: "cad", proof: "ENSAM" },
        { name: "KiCad & CES EduPack", category: "cad", proof: "ENSAM & KIT" },
        { name: "Cotation ISO GPS & DFM/DFA", category: "cad", proof: "ENSAM" },
        { name: "Python (NumPy, Matplotlib, Automatisation CAO, LLM)", category: "code", proof: "DLR Stuttgart & ENSAM" },
        { name: "Optimisation numerique sous contraintes & KNN", category: "code", proof: "ENSAM" },
        { name: "C/C++ (Microcontroleurs Arduino)", category: "code", proof: "Projet IoT ENSAM" },
        { name: "MATLAB / Simulink", category: "code", proof: "ENSAM & KIT" },
        { name: "SQL", category: "code", proof: "Projet IoT ENSAM" },
        { name: "Power BI, Power Query & Offolio", category: "code", proof: "LATITUDE Aerospace" },
        { name: "Git", category: "code", proof: "DLR & Projets" },
        { name: "Montage bancs fluides & assistance essais haute/basse pression", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Releve qualite equipements & corrections bancs d'essais", category: "hardware", proof: "LATITUDE Aerospace" },
        { name: "Coordination fournisseurs & nomenclatures BOM", category: "hardware", proof: "LATITUDE Aerospace" },
        { name: "Usinage CNC, tolerie & injection plastique", category: "hardware", proof: "ENSAM" },
        { name: "Prototypage rapide (impression 3D & electromecanique)", category: "hardware", proof: "KIT Jungunternehmer" },
        { name: "Securite des machines (normes CE / ISO 12100)", category: "hardware", proof: "KIT" },
        { name: "Microsystemes (Mikrosystemtechnik)", category: "hardware", proof: "KIT" }
      ],
      languages: [
        { name: "Francais", level: "Langue maternelle", pct: 100 },
        { name: "Anglais", level: "Courant (C1)", pct: 92 },
        { name: "Allemand", level: "Operationnel / Professionnel (B2, KIT & DLR)", pct: 80 },
        { name: "Italien", level: "Courant", pct: 88 }
      ],
      certifications: [
        "Permis de conduire B",
        "Secourisme PSC1",
        "Equipier de Premiere Intervention incendie (EPI)"
      ],
      contactCard: {
        readyTitle: "Pret pour la Suisse des le 15 mars 2027",
        readyText: "Citoyen francais (UE/AELE), eligible directement au Permis B suisse dans le cadre de l'accord sur la libre circulation des personnes, sans parrainage ni quota. Disponible pour des entretiens en francais, anglais ou allemand.",
        addressLabel: "Adresse principale",
        addressValue: "Place Jules Renard, 75017 Paris, France (Actuellement a Stuttgart, Allemagne pour le PFE au DLR)",
        salaryLabel: "Taux d'activite vise",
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
        badgeAvailability: "Vollzeit verfugbar ab 15. Marz 2027 (Mitte Marz 2027)",
        badgePermit: "EU/EFTA-Burger (Direkt berechtigt fur Schweizer Bewilligung B)",
        location: "Stuttgart, Deutschland (DLR) / Paris, Frankreich | Mobil in der ganzen Schweiz",
        downloadPdf: "1-Seiten-Lebenslauf laden (DE PDF)",
        printBtn: "A4 drucken",
        contactBtn: "Direkte E-Mail",
        titlesByFilter: {
          all: "Ingenieur Maschinenbau, Systemtechnik & CAD-Automatisierung (M.Sc. / Dipl.-Ing.)",
          cad: "Ingenieur CAD-Automatisierung, Parametrik & KI-Workflows (M.Sc. / Dipl.-Ing.)",
          testing: "Ingenieur Prufstandsunterstutzung, Fluidtechnik & Qualitat (M.Sc. / Dipl.-Ing.)",
          production: "Ingenieur Industrialisierung, Produktion & Qualitat (M.Sc. / Dipl.-Ing.)"
        },
        summary:
          "Deutsch-franzosischer Doppel-Master-Absolvent im Maschinenbau und Wirtschaftsingenieurwesen (Arts et Metiers ParisTech und Karlsruher Institut fur Technologie), derzeit Masterand am Deutschen Zentrum fur Luft- und Raumfahrt (DLR) in Stuttgart. Ich verbinde Python-basierte 3D-CAD-Automatisierung und normative Validierungsschleifen mit Praxiserfahrung beim Aufbau von Fluid-Prufstanden, bei Hoch- und Niederdruck-Triebwerks- und Turbopumpenversuchen sowie in der industriellen Fertigung. Fliessend in Franzosisch, Englisch (C1), Deutsch (B2) und Italienisch suche ich eine unbefristete Festanstellung (80 % bis 100 %) in der Schweiz ab Mitte Marz 2027.",
        quickFacts: [
          { label: "Anstellungsart", value: "Unbefristete Festanstellung, 80 % - 100 %" },
          { label: "Startdatum", value: "15. Marz 2027 (keine Kundigungsfrist)" },
          { label: "Schweiz-Mobilitat", value: "ZH, VD, BS, ZG, NE, GE, BE, GR, VS, SG" },
          { label: "Sprachen", value: "FR (Muttersprache), EN (C1), DE (B2), IT (Fliessend)" }
        ]
      },
      sections: {
        experienceTitle: "Berufserfahrung",
        experienceSubtitle: "Filtern Sie nach Schwerpunkt, um relevante Erfolge hervorzuheben und den Profiltitel anzupassen.",
        educationTitle: "Ausbildung & Doppeldiplom",
        educationSubtitle: "Deutsch-franzosische Ingenieurausbildung zwischen mechanischer Konstruktion (ENSAM) und Systemtechnik (KIT).",
        projectsTitle: "Ingenieurprojekte & Engagement",
        projectsSubtitle: "Klicken Sie auf eine Karte fur Kontext, technische Architektur, eingesetzte Werkzeuge und Ergebnisse.",
        skillsTitle: "Interaktive Kompetenz- & Tool-Matrix",
        skillsSubtitle: "Nach Bereich filtern oder direkt nach CAD-Software, Programmiersprache oder Prufstandskompetenz suchen.",
        languagesTitle: "Sprachen & Zertifikate",
        contactTitle: "Kontakt fur HR & Fachabteilungen",
        contactSubtitle: "Direkter Kontakt fur Schweizer Recruiter und Teamleiter. Kein Visums-Sponsoring oder Kontingent erforderlich."
      },
      filters: [
        { id: "all", label: "Alle" },
        { id: "cad", label: "CAD-Automatisierung & KI" },
        { id: "testing", label: "Versuch & Prufstand" },
        { id: "production", label: "Produktion & Qualitat" }
      ],
      experiences: [
        {
          id: "dlr",
          role: "Masterand - CAD-Automatisierung und Parametrische Konstruktion",
          org: "Deutsches Zentrum fur Luft- und Raumfahrt (DLR)",
          period: "09/2026 - 03/2027",
          location: "Stuttgart, Deutschland",
          categories: ["cad"],
          tags: ["Python", "CATIA V5", "FreeCAD", "CAE-Validierung", "LLM-Workflows"],
          summary: "Automatisierte parametrische 3D-CAD-Ketten und normative Prufschleifen fur zertifizierte Fahrzeuge.",
          bullets: [
            "Entwicklung automatisierter parametrischer und generativer 3D-CAD-Ablaufketten in Python, CATIA V5 und FreeCAD zur Beschleunigung der Fahrzeugkonstruktion.",
            "Aufbau automatischer normativer Validierungsschleifen zwischen technischen Spezifikationen, CAE-Berechnungen und Fertigungsanforderungen.",
            "Untersuchung LLM-gestutzter Architekturen zur Geometrieerzeugung aus Ingenieuranforderungen."
          ]
        },
        {
          id: "latitude-2025",
          role: "Praktikant Versuchs- & Inbetriebnahmeingenieur (Fluidprufstande TITAN)",
          org: "LATITUDE Aerospace",
          period: "02/2025 - 07/2025",
          location: "Reims, Frankreich",
          categories: ["testing", "production"],
          tags: ["Fluidprufstande", "Hoch-/Niederdruck", "Qualitatsaufnahme", "BOM", "Power BI", "Power Query", "Offolio"],
          summary: "Praxisunterstutzung beim Prufstandsaufbau, bei Triebwerks- und Turbopumpentests sowie abteilungsübergreifenden Dashboards.",
          bullets: [
            "Mitwirkung beim Aufbau von Prufstanden fur Fluidnetzwerke sowie Assistenz bei Hoch- und Niederdruckversuchen an Triebwerken und Turbopumpen.",
            "Unterstutzung bei der Qualitatsaufnahme von Anlagenkomponenten der Fluidnetzwerke und Mitwirkung bei Prufstandskorrekturen.",
            "Technische Abstimmung und Bestellverfolgung mit Lieferanten (Stucklisten BOM, Bauteilkonformitat).",
            "Aufbau und Einfuhrung abteilungsübergreifender Tracking-Tools (Power BI, Power Query, Offolio) fur Entwicklung, Versuch, Fertigung, Finanzen und HR."
          ]
        },
        {
          id: "latitude-2023",
          role: "Praktikum Produktion & Industrielle Ablaufe",
          org: "LATITUDE Aerospace",
          period: "06/2023 - 07/2023",
          location: "Reims, Frankreich",
          categories: ["production", "testing"],
          tags: ["Werkstattmontage", "Vorrichtungen", "Qualitatskontrolle", "Fertigungsdokumentation"],
          summary: "Werkstattpraxis in der Luft- und Raumfahrtfertigung mit Montage, Qualitatsprufung und Dokumentation.",
          bullets: [
            "Unterstutzung bei Montageablaufen in der Werkstatt, Vorrichtungsvorbereitung, Qualitatskontrollen und Erstellung von Fertigungsdokumentation."
          ]
        }
      ],
      education: [
        {
          school: "Karlsruher Institut fur Technologie (KIT)",
          degree: "Master of Science (M.Sc.) - Deutsch-Franzosisches Doppeldiplom Maschinenbau & Wirtschaftsingenieurwesen",
          period: "09/2024 - 03/2027",
          location: "Karlsruhe, Deutschland",
          specialties: [
            "Mikrosystemtechnik",
            "Logistik und Supply Chain Management",
            "Globale Produktion",
            "Maschinensicherheit (CE-Richtlinien / ISO 12100)"
          ]
        },
        {
          school: "Arts et Metiers ParisTech (ENSAM)",
          degree: "Diplome d'Ingenieur (M.Sc. / FH-Aquivalent Maschinenbau)",
          period: "09/2022 - 07/2025",
          location: "Lille & Paris, Frankreich",
          specialties: [
            "Mechanische Konstruktion (CAD/CAE/CAM, ISO GPS, DFM/DFA)",
            "CNC-Zerspanung, Blechbearbeitung und Spritzgiessen",
            "Stromungsmechanik und Elektrotechnik",
            "Industrialisierung und Fertigungsmethoden"
          ]
        },
        {
          school: "Lycee Marie Curie",
          degree: "Naturwissenschaftliche Vorbereitungsklassen (CPGE - Physik & Technik, PT)",
          period: "09/2019 - 07/2022",
          location: "Nogent-sur-Oise (Oise), Frankreich",
          specialties: [
            "Vertiefte Mathematik, Physik, Mechanik, Ingenieurwissenschaften und Konstruktion."
          ]
        }
      ],
      projectLabels: {
        expand: "Technische Details anzeigen",
        collapse: "Details ausblenden",
        context: "Kontext",
        architecture: "Technische Architektur & Umsetzung",
        tools: "Werkzeuge",
        outcome: "Ergebnisse"
      },
      projects: [
        {
          id: "jungunternehmer",
          title: "Prototyp eines automatisierten Medikamentenspenders (Jungunternehmer)",
          org: "Karlsruher Institut fur Technologie (KIT)",
          period: "10/2024 - 03/2025",
          badge: "Mechatronik & Prototyping",
          summary: "Sechsmonatige Teamentwicklung eines funktionsfahigen elektromechanischen Demonstrators unter Prof. Dario Mager.",
          context: "Interdisziplinares Entwicklungsprojekt am KIT von der Anforderungsdefinition bis zum getesteten Funktionsmuster.",
          architecture: "Ganzheitliche 3D-CAD-Konstruktion, Integration der Aktorik, Rapid Prototyping und Validierungstests.",
          tools: ["3D-CAD", "Elektromechanik", "Rapid Prototyping", "3D-Druck", "Validierungstests"],
          outcome: "Erfolgreiche Fertigstellung und Funktionsprufung eines physischen Demonstrators in sechs Monaten."
        },
        {
          id: "optimization",
          title: "Restringierte numerische Optimierung & Machine Learning from Scratch",
          org: "Arts et Metiers ParisTech (ENSAM)",
          period: "2022 - 2025",
          badge: "Wissenschaftliches Python",
          summary: "Eigenstandige Implementierung von Optimierungslosern und KNN-Klassifikatoren in Python und NumPy.",
          context: "Ingenieurmathematische Projekte zum tiefen Verstandnis numerischer Stabilitat und Nebenbedingungen ohne Black-Box-Bibliotheken.",
          architecture: "Programmierung von projiziertem Gradientenabstieg, primal-dualem Uzawa-Algorithmus, Goldener-Schnitt-Suche, Kleinste-Quadrate-Regression auf verrauschten Daten und KNN-Klassifikation.",
          tools: ["Python", "NumPy", "Matplotlib", "Optimierung", "KNN", "Regression"],
          outcome: "Modulare, nachvollziehbare numerische Loser fur technische Auslegungs- und Datenanalyseaufgaben."
        },
        {
          id: "iot",
          title: "Echtzeit-IoT-System zur Fertigungslinien-Uberwachung",
          org: "Arts et Metiers ParisTech (ENSAM)",
          period: "2023 - 2024",
          badge: "Embedded & Daten",
          summary: "Kompletter Demonstrator aus physischen Sensoren, C/C++-Mikrocontrollern (Arduino), SQL-Datenbank und Web-Dashboard.",
          context: "Industrie-4.0-Projekt zur kontinuierlichen Erfassung und Echtzeit-Visualisierung von Produktionskennzahlen.",
          architecture: "Sensoranbindung an Arduino-Mikrocontroller in C/C++, strukturierte Speicherung in SQL und Live-Darstellung uber eine Weboberflache.",
          tools: ["C/C++", "Arduino", "Sensoren", "SQL-Datenbank", "Web-Dashboard"],
          outcome: "Durchgangige Telemetriekette vom physischen Sensor bis zur Live-Visualisierung im Browser."
        },
        {
          id: "rocketry",
          title: "Experimentalraketen & Robotik-Wettbewerbe",
          org: "Gadz'Space (CNES CSpace / PERSEUS) & ENSAM",
          period: "2022 - 2025",
          badge: "Raumfahrt & Robotik",
          summary: "Vizeprasident von Gadz'Space (CNES CSpace und PERSEUS), Coupe de France de Robotique und 2. Platz AMJE Defense Hackathon.",
          context: "Technische Teamkoordination ausserhalb des Lehrplans unter strengen Sicherheits- und Terminvorgaben.",
          architecture: "Koordination studentischer Experimentalraketen-Projekte fur CNES CSpace und PERSEUS, Teilnahme an der Coupe de France de Robotique sowie schnelles Prototyping beim AMJE Defense Hackathon.",
          tools: ["Systemkoordination", "Raumfahrttechnik", "Robotik", "Rapid Prototyping", "Teamfuhrung"],
          outcome: "Koordination mehrerer Projektteams und 2. Platz beim AMJE Defense Hackathon."
        },
        {
          id: "leadership",
          title: "Unternehmertum, Veranstaltungssicherheit & Fuhrung",
          org: "Aristee, Grossveranstaltungen (3 000 Gaste) & Pfadfinder",
          period: "Laufend",
          badge: "Fuhrung & Verantwortung",
          summary: "Mitgrunder von Aristee, Sicherheitsleiter bei Veranstaltungen mit 3 000 Teilnehmern und 16 Jahre Pfadfinderarbeit.",
          context: "Langjahrige Ubernahme operativer Verantwortung, Risikomanagement und Fuhrung grosser Gruppen.",
          architecture: "Mitgrundung von Aristee, Sicherheitskoordination fur Grossveranstaltungen sowie Jugendleitung uber 16 Jahre.",
          tools: ["Projektverantwortung", "Risikomanagement", "Teamfuhrung", "PSC1 & EPI zertifiziert"],
          outcome: "Ruhige Entscheidungsfindung, klare Kommunikation und hohe Verlasslichkeit im Ingenieuralltag."
        }
      ],
      skillCategories: [
        { id: "all", label: "Alle Bereiche" },
        { id: "cad", label: "CAD / CAE / CAM & PLM" },
        { id: "code", label: "Programmierung & Daten" },
        { id: "hardware", label: "Pruffeld, Fluidik & Fertigung" }
      ],
      skillSearchPlaceholder: "Nach Tool oder Kompetenz suchen (z. B. CATIA, Python, Abaqus, SQL, ISO GPS)...",
      skills: [
        { name: "CATIA V5 (Part, Surface, Assembly, Kinematics)", category: "cad", proof: "DLR Stuttgart & ENSAM" },
        { name: "Dassault Systemes 3DEXPERIENCE (CAD & PLM)", category: "cad", proof: "ENSAM" },
        { name: "FreeCAD (Parametrisches Python-Scripting)", category: "cad", proof: "DLR Stuttgart" },
        { name: "OnShape & AutoCAD", category: "cad", proof: "ENSAM & Projekte" },
        { name: "Abaqus (FEM)", category: "cad", proof: "ENSAM" },
        { name: "PowerMill (CAM)", category: "cad", proof: "ENSAM" },
        { name: "KiCad & CES EduPack", category: "cad", proof: "ENSAM & KIT" },
        { name: "ISO GPS & DFM/DFA", category: "cad", proof: "ENSAM" },
        { name: "Python (NumPy, Matplotlib, CAD-Automatisierung, LLM)", category: "code", proof: "DLR Stuttgart & ENSAM" },
        { name: "Restringierte numerische Optimierung & KNN", category: "code", proof: "ENSAM" },
        { name: "C/C++ (Arduino Mikrocontroller)", category: "code", proof: "ENSAM IoT-Projekt" },
        { name: "MATLAB / Simulink", category: "code", proof: "ENSAM & KIT" },
        { name: "SQL", category: "code", proof: "ENSAM IoT-Projekt" },
        { name: "Power BI, Power Query & Offolio", category: "code", proof: "LATITUDE Aerospace" },
        { name: "Git", category: "code", proof: "DLR & Projekte" },
        { name: "Fluid-Prufstandsaufbau & Hoch-/Niederdruckversuche", category: "hardware", proof: "LATITUDE Aerospace (TITAN)" },
        { name: "Qualitatsaufnahme Anlagen & Prufstandskorrekturen", category: "hardware", proof: "LATITUDE Aerospace" },
        { name: "Lieferantenkoordination & Stucklisten (BOM)", category: "hardware", proof: "LATITUDE Aerospace" },
        { name: "CNC-Zerspanung, Blechbearbeitung & Spritzgiessen", category: "hardware", proof: "ENSAM" },
        { name: "Rapid Prototyping (3D-Druck & Elektromechanik)", category: "hardware", proof: "KIT Jungunternehmer" },
        { name: "Maschinensicherheit (CE / ISO 12100)", category: "hardware", proof: "KIT" },
        { name: "Mikrosystemtechnik", category: "hardware", proof: "KIT" }
      ],
      languages: [
        { name: "Franzosisch", level: "Muttersprache", pct: 100 },
        { name: "Englisch", level: "Fliessend (C1)", pct: 92 },
        { name: "Deutsch", level: "Verhandlungssicher / Beruflich (B2, KIT & DLR)", pct: 80 },
        { name: "Italienisch", level: "Fliessend", pct: 88 }
      ],
      certifications: [
        "Fuhrerschein Kategorie B",
        "Ersthelfer-Zertifikat (PSC1)",
        "Brandschutzhelfer (EPI)"
      ],
      contactCard: {
        readyTitle: "Bereit fur die Schweiz ab 15. Marz 2027",
        readyText: "Franzosischer Staatsburger (EU/EFTA), direkt berechtigt fur die Schweizer Aufenthaltsbewilligung B im Rahmen des Personenfreizugigkeitsabkommens, ohne Visums-Sponsoring oder Kontingent. Verfugbar fur Gesprache auf Deutsch, Englisch oder Franzosisch.",
        addressLabel: "Hauptwohnsitz",
        addressValue: "Place Jules Renard, 75017 Paris, Frankreich (Derzeit in Stuttgart fur die Masterarbeit am DLR)",
        salaryLabel: "Gewunschtes Pensum",
        salaryValue: "80 % - 100 % unbefristet"
      }
    }
  }
};
