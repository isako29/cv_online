/**
 * Centralized bilingual CV data for Corneil Ekofo.
 * Single source of truth for both English and French views.
 */
export const CV_DATA = {
  profile: {
    name: "Corneil Ekofo",
    initials: "CE",
    phone: "437-518-8443",
    phoneHref: "tel:+14375188443",
    email: "corneilekofo003@gmail.com",
    linkedinDisplay: "linkedin.com/in/corneilekofo-35a545322",
    linkedinUrl: "https://www.linkedin.com/in/corneilekofo-35a545322",
    location: "Scarborough, ON",
  },
  locales: {
    en: {
      htmlLang: "en",
      pageTitle: "Corneil Ekofo — IT Support Analyst",
      metaDescription:
        "Bilingual (French/English) IT Support Analyst experienced in ServiceNow, Windows 10/11, macOS, Microsoft 365, Entra ID, Active Directory, Intune, and networking.",
      nav: {
        summary: "Summary",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        education: "Education",
      },
      actions: {
        printPdf: "Print / PDF",
        copyEmail: "Copy email",
        emailCopied: "Email copied!",
        themeLight: "Light mode",
        themeDark: "Dark mode",
        toggleThemeAria: "Toggle light or dark theme",
        toggleLangAria: "Switch language to French",
        backToTop: "Back to top",
      },
      hero: {
        role: "IT Support Analyst",
        availabilityBadge: "Bilingual FR / EN • CompTIA A+ (In Progress)",
        tagline:
          "Customer-first IT Support Analyst with hands-on experience in ServiceNow ticketing, Active Directory, Microsoft 365, Intune, and network troubleshooting.",
        specTitle: "system_profile.json",
        specs: [
          { key: "role", value: "IT Support Analyst" },
          { key: "location", value: "Scarborough, ON" },
          { key: "languages", value: "FR & EN (Bilingual)" },
          { key: "itsm", value: "ServiceNow (~15/wk)" },
          { key: "cert", value: "CompTIA A+ (In Progress)" },
        ],
      },
      highlights: [
        { value: "2 Years", label: "IT Support Experience" },
        { value: "~15 / week", label: "ServiceNow Tickets Resolved" },
        { value: "FR & EN", label: "Bilingual Support" },
        { value: "CompTIA A+", label: "Certification in Progress" },
      ],
      sections: {
        summary: "Professional Summary",
        skills: "Core Skills",
        experience: "Professional Experience",
        projects: "Technical Projects",
        education: "Education",
        additional: "Additional Information",
      },
      summaryText:
        "Bilingual (French/English) IT Support Analyst with two years of IT support experience, including about 15 tickets per week resolved in ServiceNow, plus hands-on network, Active Directory and end-user support at Collège Boréal. Experienced in remote and in-person desktop support for Windows 10/11, macOS, Microsoft 365 (including SharePoint Online and OneDrive), Microsoft Entra ID (Azure AD) and Intune, with network troubleshooting across TCP/IP, DNS, VPN, firewalls, switches and wireless access points. Experience with video conferencing and meeting room setup using Teams and Zoom. Clear written and verbal communication, strong documentation habits, and a customer-first approach. Eager to learn JAMF and Apple Business Manager.",
      skillFilters: [
        { id: "all", label: "All" },
        { id: "support", label: "Support & ITSM" },
        { id: "systems", label: "Systems & Cloud" },
        { id: "network", label: "Networking" },
        { id: "hardware", label: "Hardware & Collab" },
      ],
      skills: [
        {
          category: "support",
          title: "Desktop & End-User Support",
          description:
            "Remote and in-person support by phone, email and tickets; troubleshooting hardware, operating systems and software applications.",
          tags: ["Phone & Email", "Remote Support", "In-Person", "Troubleshooting"],
        },
        {
          category: "support",
          title: "ServiceNow (ITSM)",
          description:
            "Logging, updating and resolving incidents and service requests, from first contact through resolution.",
          tags: ["ServiceNow", "Incident Management", "Service Requests"],
        },
        {
          category: "support",
          title: "Documentation",
          description:
            "Documenting problems, solutions and troubleshooting steps in ServiceNow.",
          tags: ["Knowledge Base", "Runbooks", "Ticket Notes"],
        },
        {
          category: "systems",
          title: "Operating Systems & GPOs",
          description:
            "Windows 10/11, macOS and Windows Server 2019: installation, configuration, user accounts, groups, permissions and GPOs.",
          tags: ["Windows 10/11", "macOS", "Windows Server 2019", "GPO"],
        },
        {
          category: "systems",
          title: "Microsoft 365 Administration",
          description:
            "Microsoft 365 account administration, SharePoint Online, OneDrive and Outlook end-user support.",
          tags: ["Microsoft 365", "SharePoint Online", "OneDrive", "Outlook"],
        },
        {
          category: "systems",
          title: "Identity & Access Management",
          description:
            "Microsoft Entra ID (Azure AD) and Active Directory: user administration, access management, groups and permissions.",
          tags: ["Entra ID (Azure AD)", "Active Directory", "IAM"],
        },
        {
          category: "systems",
          title: "Endpoint Management (MDM)",
          description:
            "Microsoft Intune (MDM): device enrollment, compliance and app deployment.",
          tags: ["Microsoft Intune", "MDM", "Compliance", "App Deployment"],
        },
        {
          category: "network",
          title: "Networking & Infrastructure",
          description:
            "TCP/IP, DNS, LAN/WAN, Ethernet, VPN, firewalls, switches, wireless access points, VoIP and DMZ; escalation of infrastructure issues.",
          tags: ["TCP/IP & DNS", "VPN & Firewalls", "Switches & Wi-Fi", "VoIP & DMZ"],
        },
        {
          category: "hardware",
          title: "Meeting Rooms & Collaboration",
          description:
            "Conference room setup and support for Teams and Zoom web conferences.",
          tags: ["Microsoft Teams", "Zoom", "Conference Rooms"],
        },
        {
          category: "hardware",
          title: "Hardware & Asset Tracking",
          description:
            "Laptop and mobile phone configuration and support; desktops, monitors, peripherals and network printers (print servers and print queues); IT asset inventory and equipment tracking.",
          tags: ["Laptops & Mobile", "Print Servers", "Asset Inventory"],
        },
        {
          category: "support",
          title: "Languages & Certification",
          description:
            "French and English (bilingual). Certification: CompTIA A+ (in progress).",
          tags: ["French (Fluent)", "English (Fluent)", "CompTIA A+ (In Progress)"],
        },
      ],
      experience: [
        {
          role: "IT Support",
          company: "Collège Boréal",
          location: "Toronto, ON",
          period: "January 2025 – April 2026",
          bullets: [
            "Supported and troubleshot the network, including Wi-Fi, wireless access points and DMZ, in an environment with servers.",
            "Managed user accounts and administered Active Directory.",
            "Troubleshot and tracked IT hardware.",
            "Used Zoom and Teams for meetings and web conferences.",
          ],
        },
        {
          role: "IT Analyst",
          company: "Novatrix",
          location: "Kinshasa, DRC",
          period: "2022 – 2024",
          bullets: [
            "Handled about 15 support tickets per week in ServiceNow, tracking each request through to resolution.",
            "Processed user access requests and followed up on the actions required.",
            "Tracked actions and requests in ServiceNow and Excel.",
            "Worked in a team of 5 and collaborated with other departments to resolve user needs.",
          ],
        },
        {
          role: "IT Support Intern",
          company: "CICAF",
          location: "Congo",
          period: "June 2019 – July 2019",
          bullets: [
            "Provided Level 1 support for hardware, software and access issues.",
            "Assisted with user account setup and system configuration.",
            "Diagnosed system and network issues and applied basic fixes.",
          ],
        },
      ],
      projects: [
        {
          title: "Systems, Cloud & Network Infrastructure Labs",
          organization: "Collège Boréal",
          period: "2025 – 2026",
          items: [
            {
              icon: "server",
              label: "Windows Server & Active Directory",
              detail:
                "Installed and configured Windows Server 2019 with Active Directory; managed users, groups and permissions in a lab environment.",
              tags: ["Windows Server 2019", "Active Directory", "Permissions"],
            },
            {
              icon: "terminal",
              label: "Linux Virtualization",
              detail: "Deployed and managed Linux virtual machines and services.",
              tags: ["Linux", "Virtual Machines", "System Services"],
            },
            {
              icon: "cloud",
              label: "Cloud & Automation (AWS / Ansible)",
              detail:
                "Deployed a multi-server AWS EC2 setup with nginx load balancing; used Ansible automation.",
              tags: ["AWS EC2", "Nginx", "Load Balancing", "Ansible"],
            },
            {
              icon: "voip",
              label: "VoIP / SIP Simulation",
              detail:
                "Practiced SIP/VoIP call-quality concepts in a simulated environment.",
              tags: ["SIP", "VoIP", "Call Quality"],
            },
          ],
        },
      ],
      education: [
        {
          degree: "Diploma, Computer Systems Technology",
          institution: "Collège Boréal",
          period: "January 2025 – April 2026",
        },
        {
          degree: "Bachelor's of Computer Science",
          institution: "Protestant University of Congo",
          period: "January 2021 – December 2024",
        },
      ],
      additional: [
        "Bilingual (French and English)",
        "Comfortable learning new tools and applications quickly (including JAMF & Apple Business Manager)",
        "Comfortable providing support by phone, email, tickets and in person",
      ],
      footerNote: "Corneil Ekofo • IT Support Analyst • Scarborough, ON",
    },
    fr: {
      htmlLang: "fr",
      pageTitle: "Corneil Ekofo — Analyste Support TI",
      metaDescription:
        "Analyste Support TI bilingue (français/anglais) expérimenté sur ServiceNow, Windows 10/11, macOS, Microsoft 365, Entra ID, Active Directory, Intune et réseaux.",
      nav: {
        summary: "Profil",
        skills: "Compétences",
        experience: "Expérience",
        projects: "Projets",
        education: "Formation",
      },
      actions: {
        printPdf: "Imprimer / PDF",
        copyEmail: "Copier l'e-mail",
        emailCopied: "E-mail copié !",
        themeLight: "Mode clair",
        themeDark: "Mode sombre",
        toggleThemeAria: "Basculer entre le thème clair et sombre",
        toggleLangAria: "Passer le site en anglais",
        backToTop: "Haut de page",
      },
      hero: {
        role: "Analyste Support TI",
        availabilityBadge: "Bilingue FR / EN • CompTIA A+ (En cours)",
        tagline:
          "Analyste Support TI orienté client avec une expérience pratique sur ServiceNow, Active Directory, Microsoft 365, Intune et le dépannage réseau.",
        specTitle: "profil_systeme.json",
        specs: [
          { key: "poste", value: "Analyste Support TI" },
          { key: "lieu", value: "Scarborough, ON" },
          { key: "langues", value: "FR & EN (Bilingue)" },
          { key: "itsm", value: "ServiceNow (~15/sem.)" },
          { key: "certif", value: "CompTIA A+ (En cours)" },
        ],
      },
      highlights: [
        { value: "2 ans", label: "Expérience en support TI" },
        { value: "~15 / sem.", label: "Tickets résolus (ServiceNow)" },
        { value: "FR & EN", label: "Support bilingue" },
        { value: "CompTIA A+", label: "Certification en cours" },
      ],
      sections: {
        summary: "Résumé professionnel",
        skills: "Compétences clés",
        experience: "Expérience professionnelle",
        projects: "Projets techniques",
        education: "Formation",
        additional: "Informations complémentaires",
      },
      summaryText:
        "Analyste Support TI bilingue (français/anglais) fort de deux ans d'expérience en support informatique, incluant environ 15 tickets résolus par semaine dans ServiceNow, ainsi qu'une expérience pratique en réseau, Active Directory et support aux utilisateurs au Collège Boréal. Expérimenté en support bureautique à distance et en présentiel sur Windows 10/11, macOS, Microsoft 365 (dont SharePoint Online et OneDrive), Microsoft Entra ID (Azure AD) et Intune, avec dépannage réseau (TCP/IP, DNS, VPN, pare-feu, commutateurs et points d'accès sans fil). Expérience dans la configuration de salles de réunion et visioconférences via Teams et Zoom. Communication écrite et orale claire, solides habitudes de documentation et approche centrée sur l'utilisateur. Désireux d'apprendre JAMF et Apple Business Manager.",
      skillFilters: [
        { id: "all", label: "Toutes" },
        { id: "support", label: "Support & ITSM" },
        { id: "systems", label: "Systèmes & Cloud" },
        { id: "network", label: "Réseaux" },
        { id: "hardware", label: "Matériel & Collab" },
      ],
      skills: [
        {
          category: "support",
          title: "Support poste de travail & utilisateurs",
          description:
            "Support à distance et en personne par téléphone, courriel et tickets ; dépannage matériel, systèmes d'exploitation et logiciels.",
          tags: ["Téléphone & Courriel", "À distance", "Présentiel", "Dépannage"],
        },
        {
          category: "support",
          title: "ServiceNow (ITSM)",
          description:
            "Enregistrement, mise à jour et résolution d'incidents et de demandes de service, du premier contact jusqu'à la clôture.",
          tags: ["ServiceNow", "Gestion d'incidents", "Demandes de service"],
        },
        {
          category: "support",
          title: "Documentation",
          description:
            "Rédaction des problèmes rencontrés, solutions appliquées et étapes de dépannage dans ServiceNow.",
          tags: ["Base de connaissances", "Procédures", "Suivi de tickets"],
        },
        {
          category: "systems",
          title: "Systèmes d'exploitation & GPO",
          description:
            "Windows 10/11, macOS et Windows Server 2019 : installation, configuration, comptes utilisateurs, groupes, permissions et GPO.",
          tags: ["Windows 10/11", "macOS", "Windows Server 2019", "GPO"],
        },
        {
          category: "systems",
          title: "Administration Microsoft 365",
          description:
            "Administration des comptes Microsoft 365, support utilisateurs sur SharePoint Online, OneDrive et Outlook.",
          tags: ["Microsoft 365", "SharePoint Online", "OneDrive", "Outlook"],
        },
        {
          category: "systems",
          title: "Identité et gestion des accès",
          description:
            "Microsoft Entra ID (Azure AD) et Active Directory : administration des utilisateurs, gestion des accès, groupes et droits.",
          tags: ["Entra ID (Azure AD)", "Active Directory", "IAM"],
        },
        {
          category: "systems",
          title: "Gestion des terminaux (MDM)",
          description:
            "Microsoft Intune (MDM) : enrôlement des appareils, conformité et déploiement d'applications.",
          tags: ["Microsoft Intune", "MDM", "Conformité", "Déploiement d'apps"],
        },
        {
          category: "network",
          title: "Réseaux & infrastructure",
          description:
            "TCP/IP, DNS, LAN/WAN, Ethernet, VPN, pare-feu, commutateurs, points d'accès Wi-Fi, VoIP et DMZ ; escalade des incidents d'infrastructure.",
          tags: ["TCP/IP & DNS", "VPN & Pare-feu", "Switchs & Wi-Fi", "VoIP & DMZ"],
        },
        {
          category: "hardware",
          title: "Salles de réunion & collaboration",
          description:
            "Installation et support des salles de conférence pour les visioconférences Microsoft Teams et Zoom.",
          tags: ["Microsoft Teams", "Zoom", "Salles de conférence"],
        },
        {
          category: "hardware",
          title: "Matériel & inventaire TI",
          description:
            "Configuration et support d'ordinateurs portables et téléphones mobiles ; postes fixes, écrans, périphériques et imprimantes réseau (serveurs et files d'impression) ; inventaire et suivi des équipements.",
          tags: ["Portables & Mobiles", "Serveurs d'impression", "Inventaire TI"],
        },
        {
          category: "support",
          title: "Langues & certification",
          description:
            "Français et anglais (bilingue). Certification : CompTIA A+ (en cours).",
          tags: ["Français (courant)", "Anglais (courant)", "CompTIA A+ (en cours)"],
        },
      ],
      experience: [
        {
          role: "Support TI",
          company: "Collège Boréal",
          location: "Toronto, ON",
          period: "Janvier 2025 – Avril 2026",
          bullets: [
            "Support et dépannage du réseau, incluant le Wi-Fi, les points d'accès sans fil et la DMZ, dans un environnement avec serveurs.",
            "Gestion des comptes utilisateurs et administration d'Active Directory.",
            "Dépannage et suivi du matériel informatique.",
            "Utilisation de Zoom et Teams pour les réunions et conférences web.",
          ],
        },
        {
          role: "Analyste TI",
          company: "Novatrix",
          location: "Kinshasa, RDC",
          period: "2022 – 2024",
          bullets: [
            "Traitement d'environ 15 tickets de support par semaine dans ServiceNow, avec suivi complet jusqu'à la résolution.",
            "Traitement des demandes d'accès utilisateurs et suivi des actions requises.",
            "Suivi des actions et demandes dans ServiceNow et Excel.",
            "Travail au sein d'une équipe de 5 personnes et collaboration avec d'autres départements pour répondre aux besoins des utilisateurs.",
          ],
        },
        {
          role: "Stagiaire Support TI",
          company: "CICAF",
          location: "Congo",
          period: "Juin 2019 – Juillet 2019",
          bullets: [
            "Support de niveau 1 pour les incidents matériels, logiciels et d'accès.",
            "Assistance à la création de comptes utilisateurs et à la configuration des systèmes.",
            "Diagnostic des incidents système et réseau et application de correctifs de base.",
          ],
        },
      ],
      projects: [
        {
          title: "Laboratoires Systèmes, Cloud & Réseau",
          organization: "Collège Boréal",
          period: "2025 – 2026",
          items: [
            {
              icon: "server",
              label: "Windows Server & Active Directory",
              detail:
                "Installation et configuration de Windows Server 2019 avec Active Directory ; gestion des utilisateurs, groupes et permissions en environnement de laboratoire.",
              tags: ["Windows Server 2019", "Active Directory", "Permissions"],
            },
            {
              icon: "terminal",
              label: "Virtualisation Linux",
              detail: "Déploiement et gestion de machines virtuelles et services Linux.",
              tags: ["Linux", "Machines virtuelles", "Services système"],
            },
            {
              icon: "cloud",
              label: "Cloud & Automatisation (AWS / Ansible)",
              detail:
                "Déploiement d'une architecture multi-serveurs AWS EC2 avec répartition de charge Nginx et automatisation via Ansible.",
              tags: ["AWS EC2", "Nginx", "Load Balancing", "Ansible"],
            },
            {
              icon: "voip",
              label: "Simulation VoIP / SIP",
              detail:
                "Mise en pratique des concepts de qualité d'appel SIP/VoIP dans un environnement simulé.",
              tags: ["SIP", "VoIP", "Qualité d'appel"],
            },
          ],
        },
      ],
      education: [
        {
          degree: "Diplôme en Technologie des systèmes informatiques",
          institution: "Collège Boréal",
          period: "Janvier 2025 – Avril 2026",
        },
        {
          degree: "Licence en Sciences informatiques",
          institution: "Université Protestante au Congo",
          period: "Janvier 2021 – Décembre 2024",
        },
      ],
      additional: [
        "Bilingue (français et anglais)",
        "Capacité à apprendre rapidement de nouveaux outils et applications (notamment JAMF et Apple Business Manager)",
        "À l'aise pour fournir du support par téléphone, courriel, tickets et en présentiel",
      ],
      footerNote: "Corneil Ekofo • Analyste Support TI • Scarborough, ON",
    },
  },
};
