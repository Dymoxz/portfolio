(() => {
  const translations = {
    en: {
      "meta.title": "Dymo Waltheer | Software Engineer",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.about": "About",
      "nav.sayHi": "Say Hi",
      "hero.status": "CS Student · Open to opportunities",
      "hero.title": 'Building <span class="highlight">web &amp; mobile</span> software.',
      "hero.lead":
        "I'm Dymo Waltheer, an Informatica student at Avans Hogeschool in Breda. I care about clean UI/UX as much as solid code, building across Android, web, and backend.",
      "hero.cta": "View Projects",
      "profile.alt": "Dymo Waltheer sitting outdoors overlooking the mountains",
      "profile.statGraduating": "Graduating",
      "profile.statFrameworks": "Frameworks",
      "profile.statEnglish": "English",
      "projects.heading": "Selected Projects",
      "projects.badge": "Projects",
      "p1.type": "Android Game · 2026",
      "p1.desc":
        "Android party game built in Jetpack Compose, inspired by classic Dutch word and board games like Pim Pam Pet.",
      "p2.type": "In Development · 2026",
      "p2.desc":
        "Crowdsourced app mapping public table tennis tables, featuring computer vision capabilities and a custom weather forecast algorithm.",
      "p2.tag2": "Crowdsourcing",
      "p2.tag3": "Algorithms",
      "p2.wip": "Work in progress",
      "p3.type": "Website · 2025",
      "p3.desc":
        "Website built for an international project focused on improving and innovating agriculture in Senegal.",
      "p3.tag2": "International",
      "p3.cta": "Visit Site ↗",
      "p4.type": "Application · 2022",
      "p4.title": "Egg-sellent Invoice Generator",
      "p4.desc":
        "Desktop/app tool built for Egg-sellent employees to automatically generate weekly invoices and balances.",
      "p4.tag1": "Automation",
      "p4.tag2": "Invoicing",
      "skills.heading": "Tech Stack",
      "skills.badge": "Skills & tools",
      "skills.languages": "Languages",
      "skills.frameworks": "Frameworks & APIs",
      "skills.platforms": "Platforms & Ways of Working",
      "about.heading": "Education & About",
      "about.avansDates": "Aug 2023 – Jun 2027",
      "about.hanzeDates": "Sep 2025 – Jan 2026",
      "about.hanzeNote":
        "Completed a game project inside a multidisciplinary team of 70 students.",
      "about.langs":
        "<strong>Languages:</strong> Dutch (native) · English (Cambridge C1)",
      "contact.heading": "Let's build something together.",
      "contact.desc":
        "Always happy to chat about internships, collaborations, or interesting side projects.",
      "contact.copied": "Copied!",
      "footer.copy": "© 2026 Dymo Waltheer. Built with HTML & CSS.",
      "footer.top": "Back to top ↑",
    },
    nl: {
      "meta.title": "Dymo Waltheer | Software Developer",
      "nav.projects": "Projecten",
      "nav.skills": "Skills",
      "nav.about": "Over mij",
      "nav.sayHi": "Contact",
      "hero.status": "Informatica-student · Open voor kansen",
      "hero.lead":
        "Ik ben Dymo Waltheer, student Informatica aan Avans Hogeschool in Breda. Ik geef net zoveel om strakke UI/UX als om degelijke code, en bouw voor Android, web en backend.",
      "hero.cta": "Bekijk Projecten",
      "profile.alt": "Dymo Waltheer buiten zittend met uitzicht op de bergen",
      "profile.statGraduating": "Afstuderen",
      "profile.statFrameworks": "Frameworks",
      "profile.statEnglish": "Engels",
      "projects.heading": "Projecten",
      "projects.badge": "Selectie",
      "p1.type": "Android Game · 2026",
      "p1.desc":
        "Android party game ontwikkeld in Jetpack Compose, geïnspireerd op bekende woord- en bordspellen zoals Pim Pam Pet.",
      "p2.type": "In ontwikkeling · 2026",
      "p2.desc":
        "App die door middel van crowdsourcing openbare tafeltennistafels in kaart brengt, met computer vision en een custom weervoorspellingsalgoritme.",
      "p2.tag2": "Crowdsourcing",
      "p2.tag3": "Algoritmes",
      "p2.wip": "In ontwikkeling",
      "p3.type": "Website · 2025",
      "p3.desc":
        "Website gebouwd voor een internationaal project gericht op het verbeteren en innoveren van de landbouw in Senegal.",
      "p3.tag2": "Internationaal",
      "p3.cta": "Bezoek Site ↗",
      "p4.type": "Applicatie · 2022",
      "p4.title": "Egg-sellent Factuur Generator",
      "p4.desc":
        "Applicatie ontwikkeld voor medewerkers van Egg-sellent om de wekelijkse facturen en balansen automatisch te genereren.",
      "p4.tag1": "Automatisering",
      "p4.tag2": "Facturatie",
      "skills.heading": "Tech Stack",
      "skills.badge": "Vaardigheden",
      "skills.languages": "Talen",
      "skills.frameworks": "Frameworks & API's",
      "skills.platforms": "Platformen & Werkwijze",
      "about.heading": "Opleiding & Over mij",
      "about.avansDates": "Aug 2023 – Jun 2027",
      "about.hanzeDates": "Sep 2025 – Jan 2026",
      "about.hanzeNote":
        "Gameproject afgerond binnen een multidisciplinair team van 70 studenten.",
      "about.langs":
        "<strong>Talen:</strong> Nederlands (moedertaal) · Engels (Cambridge C1)",
      "contact.heading": "Laten we samen iets bouwen.",
      "contact.desc":
        "Altijd open voor een gesprek over stages, samenwerkingen of toffe projecten.",
      "contact.copied": "Gekopieerd!",
      "footer.copy": "© 2026 Dymo Waltheer. Gebouwd met HTML & CSS.",
      "footer.top": "Naar boven ↑",
    },
  };

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.title = dict["meta.title"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem("site-lang", lang);
    } catch {
      // ignore storage errors
    }
  };

  let initialLang = "en";
  try {
    const saved = localStorage.getItem("site-lang");
    if (saved === "en" || saved === "nl") {
      initialLang = saved;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith("nl")) {
      initialLang = "nl";
    }
  } catch {
    // ignore storage errors
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  applyLanguage(initialLang);
})();
