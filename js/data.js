// Structured Portfolio Data — Edit here to add/update projects, skills, or career history
window.Portfolio = window.Portfolio || {};

window.Portfolio.data = {
  projects: [
    {
      id: "fifada",
      name: "FIFADA",
      client: "FIF",
      category: "flutter",
      type: {
        en: "Cross-Platform Mobile",
        id: "Aplikasi Mobile Lintas Platform"
      },
      description: {
        en: "Cross-platform mobile application built with Flutter for FIFGROUP, delivering responsive multifinance digital workflows, reliable REST API integration, and streamlined release cycles with CI/CD and Unit Testing.",
        id: "Aplikasi mobile lintas platform berbasis Flutter untuk FIFGROUP, menghadirkan alur digital multifinance yang responsif, integrasi REST API yang andal, serta rilis terotomatisasi dengan CI/CD dan Unit Testing."
      },
      tags: [
        { label: "Flutter", highlight: true },
        { label: "REST API" },
        { label: "CI/CD" },
        { label: "Unit Testing" }
      ]
    },
    {
      id: "smbci-avantrade",
      name: "SMBCI Avantrade",
      client: "SMBC",
      category: "react",
      type: {
        en: "Enterprise Web App",
        id: "Aplikasi Web Enterprise"
      },
      description: {
        en: "Modern enterprise web platform developed using React.js for SMBC Indonesia, engineered with modular frontend architecture, strict code quality practices, and seamless enterprise API integrations.",
        id: "Platform web enterprise modern berbasis React.js untuk SMBC Indonesia, dibangun dengan arsitektur frontend modular, standar kualitas kode ketat, dan integrasi API enterprise yang stabil."
      },
      tags: [
        { label: "React.js", highlight: true },
        { label: "REST API" },
        { label: "Unit Testing" },
        { label: "CI/CD" }
      ]
    },
    {
      id: "brimi",
      name: "BRIMI",
      client: "BRI",
      category: "android",
      type: {
        en: "Native Android App",
        id: "Aplikasi Android Native"
      },
      description: {
        en: "Native Android enterprise application developed in Java for Bank Rakyat Indonesia (BRI), focusing on high stability, secure backend API communication, and smooth performance in production banking environments.",
        id: "Aplikasi enterprise Android native berbasis Java untuk Bank Rakyat Indonesia (BRI), berfokus pada stabilitas tinggi, komunikasi API yang aman, dan performa lancar di lingkungan perbankan produksi."
      },
      tags: [
        { label: "Android", highlight: true },
        { label: "Java", highlight: true },
        { label: "REST API" },
        { label: "Enterprise Banking" }
      ]
    },
    {
      id: "fema",
      name: "FEMA",
      client: "FIF",
      category: "android",
      type: {
        en: "Native Android App",
        id: "Aplikasi Android Native"
      },
      description: {
        en: "Native Android application built with Java for FIF, engineered to support reliable multifinance operational workflows with structured API handling and maintainable modular architecture.",
        id: "Aplikasi Android native berbasis Java untuk FIF, dirancang guna mendukung alur operasional multifinance secara andal dengan pengelolaan API terstruktur dan arsitektur modular."
      },
      tags: [
        { label: "Android", highlight: true },
        { label: "Java", highlight: true },
        { label: "REST API" },
        { label: "Multifinance" }
      ]
    }
  ],

  skills: [
    {
      icon: "mobile",
      title: { en: "Mobile Development", id: "Pengembangan Mobile" },
      items: [
        { label: "Kotlin", highlight: true },
        { label: "Flutter", highlight: true },
        { label: "Android", highlight: true },
        { label: "Java" },
        { label: "React Native" }
      ]
    },
    {
      icon: "web",
      title: { en: "Web & Frontend", id: "Web & Frontend" },
      items: [
        { label: "React.js", highlight: true },
        { label: "Modern Web UI" },
        { label: "REST API" }
      ]
    },
    {
      icon: "quality",
      title: { en: "Quality, DevOps & AI", id: "Kualitas, DevOps & AI" },
      items: [
        { label: "CI/CD", highlight: true },
        { label: "Unit Testing", highlight: true },
        { label: "AI & AI-Assisted Dev", highlight: true }
      ]
    }
  ],

  experiences: [
    {
      role: "Senior Mobile & Frontend Developer",
      company: "PT Jati Piranti Solusindo (Jatis)",
      period: { en: "Aug 2019 – Dec 2026", id: "Agu 2019 – Des 2026" },
      bullets: {
        en: [
          "Architected and delivered enterprise mobile & web apps for major banking and multifinance clients (BRI, FIF, SMBC) across Kotlin, Java, Flutter, React Native, and React.js.",
          "Designed modular client architectures and reliable REST API integrations built for production scale and long-term maintainability.",
          "Implemented CI/CD pipelines, Unit Testing discipline, and AI-assisted development workflows to boost delivery speed and software reliability."
        ],
        id: [
          "Merancang dan mengembangkan aplikasi mobile & web enterprise untuk klien perbankan dan multifinance (BRI, FIF, SMBC) dengan Kotlin, Java, Flutter, React Native, dan React.js.",
          "Membangun arsitektur klien modular dan integrasi REST API yang andal untuk skala produksi dan kemudahan pemeliharaan jangka panjang.",
          "Menerapkan pipeline CI/CD, disiplin Unit Testing, serta alur pengembangan berbasis AI guna meningkatkan kecepatan rilis dan keandalan aplikasi."
        ]
      }
    },
    {
      role: "Lead Android Developer",
      company: "PT Gaia Persada",
      period: { en: "2018 – 2019", id: "2018 – 2019" },
      bullets: {
        en: [
          "Led native Android application development using Java and REST API integrations, maintaining technical standards across the mobile team.",
          "Partnered with stakeholders and backend teams from requirement discovery through production release delivery."
        ],
        id: [
          "Memimpin pengembangan aplikasi Android native menggunakan Java dan integrasi REST API serta menjaga standar teknis tim mobile.",
          "Berkolaborasi dengan stakeholder dan tim backend mulai dari analisis kebutuhan hingga tahap rilis produksi."
        ]
      }
    }
  ],

  education: [
    {
      school: "Universitas Gunadarma",
      degree: {
        en: "Bachelor's Degree (S1) in Information Systems",
        id: "S1 Sistem Informasi"
      },
      period: "2014 – 2018"
    },
    {
      school: "SMK Negeri 35 Jakarta",
      degree: {
        en: "Vocational High School — Mechanical Engineering",
        id: "SMK — Teknik Mesin"
      },
      period: "2011 – 2014"
    }
  ],

  contacts: [
    {
      icon: "phone",
      label: "WhatsApp / Phone",
      value: "+62 811 1800 511",
      href: "https://wa.me/628111800511",
      external: true
    },
    {
      icon: "email",
      label: "Email",
      value: "fajaradiprast@gmail.com",
      href: "mailto:fajaradiprast@gmail.com",
      external: false
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: "fajar-adi-prasetyo",
      href: "https://www.linkedin.com/in/fajar-adi-prasetyo-685759175",
      external: true
    },
    {
      icon: "github",
      label: "GitHub",
      value: "github.com/fajaradi73",
      href: "https://github.com/fajaradi73",
      external: true
    }
  ]
};
