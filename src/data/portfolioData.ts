export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  company?: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  bentoSpan?: string; // CSS grid span class
  gradient: string;
  category: string;
  highlights?: string[];
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string[];
  skills: string[];
  projects?: { name: string; desc: string; tech: string }[];
}

export interface Education {
  institution: string;
  period: string;
  degree: string;
  status?: string;
  description?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: string; iconName?: string }[];
}

export const portfolioData = {
  personal: {
    name: "Hilmi",
    fullName: "Hilmi Fauzi",
    role: "Senior Mobile Developer | Android Native & React Native",
    tagline: "Senior Mobile Developer with 4+ years of hands-on engineering experience delivering mission-critical applications across Tier-1 enterprise banking and financial services (Bank BRI, CIMB Niaga, Prudential Syariah).",
    bio: "Results-oriented Senior Mobile Developer with 4+ years of hands-on engineering experience delivering mission-critical mobile and web applications across Tier-1 enterprise banking and financial services (Bank BRI, CIMB Niaga, Prudential Syariah). Deep mastery in Android Native (Kotlin, Java, XML) and cross-platform React Native. Proven track record of architecting public utility payment systems (PGN, PBB), digital micro-insurance platforms, and high-security fintech integrations with clean MVVM architecture, SSL Pinning, and seamless RESTful APIs.",
    location: "Tangerang Selatan, Indonesia (Available Remote / Hybrid)",
    phone: "+62 858-3268-7037",
    whatsappUrl: "https://wa.me/6285832687037",
    status: {
      available: true,
      text: "Available for new opportunities",
    },
    socials: {
      github: "https://github.com/hilmifau",
      linkedin: "https://www.linkedin.com/in/hilmifauzi",
      email: "hilmi.fau05@gmail.com",
      portfolio: "https://my-portofolio-eight-wheat.vercel.app/",
      studio: "https://mhstudio.my.id/",
    },
    resumeUrl: "/cv.pdf",
    avatar: "/profile.jpg",
  },

  stats: [
    { label: "Years Experience", value: "4+" },
    { label: "Agents & Users Served", value: "1M+" },
    { label: "Tier-1 Bank & FinTech", value: "3" },
    { label: "Code Security & Uptime", value: "99.9%" },
  ],

  education: [
    {
      institution: "Hacktiv8 Indonesia",
      period: "Nov 2021 – Mar 2022",
      degree: "Full Stack JavaScript Immersive Program",
      status: "Graduated",
      description: "Intensive 600+ hours software engineering immersive covering React, React Native, Node.js, Express, PostgreSQL, MongoDB, Test-Driven Development (Jest), and Agile CI/CD pipelines.",
    },
    {
      institution: "Universitas Indonesia",
      period: "2017 – 2020",
      degree: "Postgraduate Studies – Mechanical Engineering",
      status: "Completed 34 Credits",
      description: "Completed 34 academic credits towards Master's degree; focused on computational modeling, algorithmic analysis, and advanced engineering simulation methodologies.",
    },
    {
      institution: "Universitas Sriwijaya",
      period: "2013 – 2017",
      degree: "Bachelor of Education – Mechanical Engineering (S.Pd.)",
      status: "Graduated with Honors",
      description: "Graduated with honors; led quantitative research projects and developed instructional engineering curriculum and assessment frameworks.",
    },
  ] as Education[],

  skillCategories: [
    {
      category: "Mobile",
      skills: [
        { name: "Android Native (Kotlin, Java, XML)" },
        { name: "React Native" },
        { name: "Flutter" },
        { name: "Expo" },
        { name: "Android Jetpack" },
        { name: "React Native Bridge (Native Modules)" },
        { name: "Redux Toolkit & Context API" },
        { name: "Zustand" },
      ],
    },
    {
      category: "Web & Front-End",
      skills: [
        { name: "React.js" },
        { name: "Next.js (App Router)" },
        { name: "Vue.js & Vuex" },
        { name: "TypeScript" },
        { name: "JavaScript (ES6+)" },
        { name: "HTML5 & CSS3" },
        { name: "Tailwind CSS" },
        { name: "Bootstrap" },
        { name: "jQuery & Ajax" },
      ],
    },
    {
      category: "Back-End & Data",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "PostgreSQL & SQL" },
        { name: "MongoDB" },
        { name: "Redis" },
        { name: "GraphQL & Apollo Client" },
        { name: "Supabase" },
        { name: "Prisma ORM" },
        { name: "RESTful APIs" },
      ],
    },
    {
      category: "DevOps, Testing & Methods",
      skills: [
        { name: "SSL Pinning Security" },
        { name: "Clean Architecture / MVVM" },
        { name: "Git & GitHub" },
        { name: "Docker" },
        { name: "Jest & Supertest" },
        { name: "Postman API Testing" },
        { name: "CI/CD Automation" },
        { name: "Agile / Scrum Methodology" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "brilink-bri",
      title: "BRILink Mobile & BRISpot",
      subtitle: "Bank BRI — 1M+ Agents Utility Payments & Micro-Insurance",
      company: "PT Bank Rakyat Indonesia (Persero) Tbk",
      description:
        "Architected enterprise bill payment modules on BRILink Mobile using Android Native (Kotlin & XML) with clean MVVM architecture, integrating PGN and PBB utility transactions for 1M+ agents nationwide. Engineered digital micro-insurance pipelines across BRILink & MPOS and enhanced BRISpot credit loan origination app.",
      tags: ["Android Native", "Kotlin", "XML", "MVVM", "React Native", "Micro-Insurance", "Banking Security"],
      featured: true,
      bentoSpan: "col-span-1 md:col-span-2",
      gradient: "from-blue-600/20 via-sky-500/10 to-transparent",
      category: "Enterprise FinTech",
      highlights: [
        "Architected PGN & PBB utility bill payment transactions for 1M+ agents nationwide using Kotlin & XML",
        "Engineered end-to-end digital micro-insurance workflows across BRILink Mobile and MPOS",
        "Optimized BRISpot credit loan origination app (React Native) for nationwide marketing officers",
        "Hardened banking security compliance, high test coverage, and clean MVVM architecture",
      ],
    },
    {
      id: "graponka-app",
      title: "Graponka — Residential Community App",
      subtitle: "Digital RT/RW Monthly Dues & Community Hub",
      description:
        "Full-stack mobile application enabling residential community members to pay monthly RT/RW dues digitally with real-time payment status tracking, automated receipt generation, and push notification reminders. Features an integrated community info hub with announcements, event calendars, facility booking, and resident directory.",
      tags: ["React Native", "Express.js", "PostgreSQL", "Redux Toolkit", "REST APIs", "Node.js"],
      featured: true,
      bentoSpan: "col-span-1",
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      category: "Mobile & Full-Stack",
      highlights: [
        "Digital RT/RW monthly dues payments with real-time tracking & automated receipts",
        "Urgent community announcements, event calendars, facility booking & resident directory",
        "High-performance REST API backend with Express.js, PostgreSQL & Redux Toolkit",
      ],
    },
    {
      id: "office-app",
      title: "Office App — HR & Workforce Platform",
      subtitle: "GPS Attendance, Payroll Engine & HR Admin Panel",
      description:
        "Comprehensive workforce management application with GPS-based attendance clock-in/clock-out, automated payroll calculation engine, leave request & approval workflows, and real-time employee analytics. Includes an HR admin panel for salary slip generation, tax deduction automation, and overtime tracking.",
      tags: ["React Native", "Express.js", "PostgreSQL", "RBAC", "REST APIs", "TypeScript"],
      featured: true,
      bentoSpan: "col-span-1",
      gradient: "from-indigo-600/20 via-violet-500/10 to-transparent",
      category: "Full-Stack Enterprise",
      highlights: [
        "GPS-based attendance clock-in/out and automated payroll calculation engine",
        "HR admin panel for automated salary slips, tax deductions, overtime & leave requests",
        "Role-based access control (RBAC) powered by React Native, Express.js & PostgreSQL",
      ],
    },
    {
      id: "po-nari-mobile",
      title: "PO Nari Mobile — B2B Purchase Order",
      subtitle: "B2B Supply Chain, Warehouse Sync & Order Pipeline",
      description:
        "End-to-end B2B purchase order mobile platform connecting warehouses and suppliers to retail store networks. Features automated order creation, real-time inventory synchronization, delivery status tracking, and digital invoice generation.",
      tags: ["React Native", "Express.js", "PostgreSQL", "B2B Supply Chain", "Push Notifications"],
      featured: true,
      bentoSpan: "col-span-1 md:col-span-2",
      gradient: "from-cyan-600/20 via-blue-500/10 to-transparent",
      category: "Mobile & Supply Chain",
      highlights: [
        "Multi-role architecture for warehouse managers, suppliers, and retail store owners",
        "Automated order creation, real-time inventory synchronization & digital invoice generation",
        "Order history analytics and push notification delivery tracking pipelines",
      ],
    },
    {
      id: "dpas-prudential",
      title: "DPAS Microsite & Admin CMS",
      subtitle: "Prudential Syariah × Bank UOB & Jenius",
      company: "PT Prudential Sharia Life Assurance",
      description:
        "Enterprise web portal and administrative CMS managing collaboration between Prudential, Bank UOB, and Jenius for automated employee insurance registration and partner API integration.",
      tags: ["React.js", "React Native", "TypeScript", "Tailwind CSS", "Redux Toolkit", "SSL Pinning"],
      featured: true,
      bentoSpan: "col-span-1",
      gradient: "from-rose-600/20 via-red-500/10 to-transparent",
      category: "Enterprise InsurTech",
      highlights: [
        "DPAS Microsite: Automated partner data intake for Prudential × Bank UOB & Jenius",
        "DPAS CMS: Web CMS for data management and external partner API configuration",
        "SSL Pinning and custom React Native Bridge native modules (Android & iOS)",
      ],
    },
    {
      id: "cimb-banking-suite",
      title: "CIMB Niaga Banking Features",
      subtitle: "Junior Indie, PL Bundling SA & Staffloan",
      company: "PT Bank CIMB Niaga Tbk",
      description:
        "Mission-critical consumer banking features serving millions of active users with 99.9% uptime: Junior Indie (digital savings onboarding for minors <18 y.o.), PL Bundling SA (bundled personal loan & savings), Staffloan employee web app, and Islamic Community Leads.",
      tags: ["React Native", "React.js", "TypeScript", "Redux", "Bootstrap", "Agile Scrum"],
      featured: true,
      bentoSpan: "col-span-1",
      gradient: "from-amber-600/20 via-orange-500/10 to-transparent",
      category: "Enterprise FinTech",
      highlights: [
        "Junior Indie: In-app digital savings onboarding for minors under 18 years old",
        "PL Bundling SA: In-app bundled personal loan & savings applications",
        "Staffloan: Internal web platform for CIMB Niaga employee credit origination",
        "Islamic Community Leads: Targeted Islamic banking acquisition features",
      ],
    },
    {
      id: "pos-system",
      title: "POS — Point of Sale Web Platform",
      subtitle: "Sales Processing & Real-Time Orders",
      description:
        "Architected scalable POS system with Next.js, Zustand, React, Supabase, and Zod — real-time sales transactions, automated receipt generation, and inventory tracking.",
      tags: ["Next.js", "Zustand", "React", "Supabase", "Zod", "Tailwind CSS"],
      featured: false,
      bentoSpan: "col-span-1",
      gradient: "from-teal-500/20 via-emerald-500/10 to-transparent",
      category: "Web Application",
      highlights: [
        "Streamlined sales checkout flow with state management via Zustand",
        "Reliable validation with Zod and real-time backend persistence with Supabase",
      ],
    },
    {
      id: "alert-me",
      title: "Alert Me ! & Coffee Shop Apps",
      subtitle: "Weather Radar & E-Commerce Mobile App",
      description:
        "Engineered Alert Me! (real-time weather forecasts and seismic earthquake tracking) and Coffee Shop Commerce (menu catalog, cart ordering, and payment gateway) using React Native, Redux, and REST APIs.",
      tags: ["React Native", "Redux", "REST APIs", "Expo", "Git"],
      featured: false,
      bentoSpan: "col-span-1",
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      category: "Mobile Application",
    },
    {
      id: "ubl-brand-showcase",
      title: "UBL Platform, Brand Showcase & Jasa Desain",
      subtitle: "Web & Mobile Ecosystems Portfolio",
      description:
        "Integrated custom payment gateways into UBL web platform; built interactive Brand-Showcase mobile app (React Native) and launched client design platforms with Next.js, Express, and Prisma ORM.",
      tags: ["React Native", "Next.js", "Express.js", "Prisma ORM", "Payment Gateway"],
      featured: false,
      bentoSpan: "col-span-1",
      gradient: "from-purple-600/20 via-pink-500/10 to-transparent",
      category: "Web & Mobile",
    },
    {
      id: "undangan-digital",
      title: "Undangan Digital (MH Studio)",
      subtitle: "Interactive Wedding Invitation Platform",
      description:
        "Designed and deployed digital wedding invitation platform using WordPress and Elementor, providing customizable templates and smooth client delivery workflows.",
      tags: ["WordPress", "Elementor", "Custom CSS", "JavaScript"],
      demoUrl: "https://mhstudio.my.id/",
      featured: false,
      bentoSpan: "col-span-1",
      gradient: "from-pink-600/20 via-rose-500/10 to-transparent",
      category: "Web Application",
    },
  ] as Project[],

  experiences: [
    {
      period: "Feb 2026 – Present",
      role: "Mobile Developer",
      company: "PT Bank Rakyat Indonesia (Persero) Tbk",
      location: "Jakarta, Indonesia",
      description: [
        "Architected and deployed enterprise bill payment modules on BRILink Mobile using Android Native (Kotlin & XML), integrating PGN (Perusahaan Gas Negara) and PBB (Pajak Bumi & Bangunan) utility transactions for 1M+ agents nationwide.",
        "Engineered end-to-end digital micro-insurance workflows across BRILink Mobile and MPOS (policy purchase, sales pipelines, automated claim submissions), streamlining insurance distribution to rural and suburban communities.",
        "Developed and maintained BRISpot credit loan origination app (React Native), enhancing UI responsiveness, memory utilization, and cross-platform stability for nationwide field marketing officers.",
        "Collaborated with cross-functional Agile squads (Product, UI/UX, Backend, QA) to enforce banking security compliance, test coverage, and clean modular standards.",
      ],
      skills: [
        "Android Native (Kotlin, Java, XML)",
        "Clean Architecture / MVVM",
        "React Native",
        "Android Jetpack",
        "Banking Security",
        "SSL Pinning",
        "RESTful APIs",
        "Agile Scrum",
      ],
      projects: [
        {
          name: "BRILink Mobile (PGN & PBB)",
          desc: "Enterprise bill payment utility modules for 1M+ agents nationwide.",
          tech: "Android Native (Kotlin & XML), Clean MVVM, REST APIs",
        },
        {
          name: "Micro-Insurance (BRILink & MPOS)",
          desc: "End-to-end digital insurance: policy purchase, pipelines & automated claim submissions.",
          tech: "Android Native, MPOS Integration, Banking Security",
        },
        {
          name: "BRISpot Mobile",
          desc: "Credit loan origination app for nationwide field marketing officers.",
          tech: "React Native, Redux, Performance Optimization",
        },
      ],
    },
    {
      period: "Mar 2025 – Feb 2026",
      role: "Front End & Mobile Developer",
      company: "PT Prudential Sharia Life Assurance",
      location: "Jakarta, Indonesia",
      description: [
        "Built high-performance cross-platform mobile apps (React Native) and modern web portals (React.js, TypeScript) aligned with institutional Sharia insurance compliance.",
        "Spearheaded DPAS Microsite and DPAS Admin CMS development, enabling partner integration with Bank UOB and Jenius for automated employee insurance registration.",
        "Implemented SSL Pinning and custom React Native Bridge modules to interface seamlessly with native Android & iOS capabilities.",
        "Translated UI/UX prototypes into pixel-perfect, responsive components using Tailwind CSS and Redux Toolkit across desktop, tablet, and mobile.",
      ],
      skills: [
        "React Native",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Context API",
        "SSL Pinning",
        "RN Bridge",
        "Git",
      ],
      projects: [
        {
          name: "DPAS Microsite",
          desc: "Enterprise web portal for Prudential × Bank UOB & Jenius employee insurance creation.",
          tech: "React.js, Tailwind CSS, Redux, TypeScript",
        },
        {
          name: "DPAS Admin CMS",
          desc: "Web CMS for admin data management and external partner API creation.",
          tech: "React.js, Tailwind CSS, TypeScript, REST APIs",
        },
      ],
    },
    {
      period: "May 2022 – Feb 2025 (2 yrs 9 mos)",
      role: "Front End & Mobile Developer",
      company: "PT Bank CIMB Niaga Tbk",
      location: "Jakarta, Indonesia",
      description: [
        "Engineered mission-critical consumer banking mobile features (React Native & React.js), serving millions of active users with 99.9% uptime.",
        "Delivered Junior Indie (digital savings onboarding for minors) and PL Bundling SA (bundled personal loan & savings), accelerating customer acquisition.",
        "Developed Staffloan (employee credit origination web portal) and Islamic Community Leads (targeted Islamic banking acquisition features).",
        "Executed Agile Scrum ceremonies; consistently met sprint commitments with clean git workflows and zero production regressions.",
      ],
      skills: [
        "React Native",
        "React.js",
        "TypeScript",
        "Bootstrap",
        "Redux",
        "Agile Scrum",
        "REST APIs",
        "Git",
      ],
      projects: [
        {
          name: "Junior Indie",
          desc: "In-app digital savings onboarding feature for minors (<18 y.o.).",
          tech: "React Native, Redux, TypeScript",
        },
        {
          name: "PL Bundling SA",
          desc: "In-app bundled personal loan & savings application feature.",
          tech: "React Native, Redux, TypeScript",
        },
        {
          name: "Staffloan",
          desc: "Employee credit origination web portal for CIMB Niaga staff.",
          tech: "React.js, Bootstrap, TypeScript",
        },
        {
          name: "Islamic Community Leads",
          desc: "In-app mobile Islamic banking products features for Islamic community members.",
          tech: "React Native, Redux, TypeScript",
        },
      ],
    },
    {
      period: "2020 – 2022",
      role: "Business Owner & Operations Lead",
      company: "Self-Employed Automotive Venture",
      location: "Tangerang Selatan, Indonesia",
      description: [
        "Founded and operated automotive commercial business; managed procurement, budgeting, quality inspection, client negotiation, and market distribution strategies.",
        "Cultivated strong problem-solving and business negotiation foundations before pivoting to software engineering via Hacktiv8.",
      ],
      skills: ["Business Operations", "Budgeting", "Client Negotiation", "Market Distribution"],
    },
  ] as Experience[],
};
