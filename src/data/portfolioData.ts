export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  year?: string;
  company?: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  category: "Enterprise FinTech" | "Mobile App" | "Web & Full-Stack";
  highlights?: string[];
}

export interface Experience {
  period: string;
  duration?: string;
  current?: boolean;
  role: string;
  company: string;
  location: string;
  employmentType?: string;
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
  index: string;
  category: string;
  skills: string[];
}

export const portfolioData = {
  personal: {
    name: "Hilmi",
    fullName: "Hilmi Fauzi",
    role: "Senior Mobile Developer",
    subRole: "Android Native (Kotlin/Java) · React Native · Next.js",
    tagline: "Building reliable mobile & web products at enterprise scale",
    taglineSecondary: "4+ years across Bank BRI, Prudential Syariah & CIMB Niaga",
    bio: "Senior Mobile Developer with 4+ years of hands-on engineering experience delivering mission-critical mobile and web applications across Tier-1 banking and financial services (Bank BRI, CIMB Niaga, Prudential Syariah). Deep expertise in Android Native (Kotlin, Java, XML), cross-platform React Native, and modern full-stack web applications (Next.js, TypeScript, Node.js) with Clean MVVM architecture and banking-grade SSL Pinning security.",
    location: "Tangerang Selatan, Indonesia",
    availabilityNote: "Open to Remote / Hybrid · Full-time & Consulting",
    phone: "+62 858-3268-7037",
    whatsappUrl: "https://wa.me/6285832687037",
    status: {
      available: true,
      text: "Open to Work",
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
    { label: "Tier-1 Banking & FinTech", value: "3" },
    { label: "Production Uptime", value: "99.9%" },
  ],

  education: [
    {
      institution: "Hacktiv8 Indonesia",
      period: "Nov 2021 – Mar 2022",
      degree: "Full Stack JavaScript Immersive Program",
      status: "Graduated",
      description:
        "Intensive 600+ hours software engineering immersive covering React, React Native, Node.js, Express, PostgreSQL, MongoDB, TDD (Jest), and Agile CI/CD.",
    },
    {
      institution: "Universitas Indonesia",
      period: "2017 – 2020",
      degree: "Postgraduate Studies – Mechanical Engineering",
      status: "Completed 34 Credits",
      description:
        "Completed 34 graduate credits focusing on computational modeling, algorithmic analysis, and engineering simulation.",
    },
    {
      institution: "Universitas Sriwijaya",
      period: "2013 – 2017",
      degree: "Bachelor of Education – Mechanical Engineering (S.Pd.)",
      status: "Graduated with Honors",
      description:
        "Graduated with honors; led quantitative research projects and developed structured engineering curriculum.",
    },
  ] as Education[],

  skillCategories: [
    {
      index: "01",
      category: "Mobile",
      skills: [
        "Android Native (Kotlin)",
        "Java & XML",
        "Android Jetpack",
        "React Native",
        "RN Native Bridge",
        "Flutter",
        "Expo",
        "Redux Toolkit",
        "Zustand",
      ],
    },
    {
      index: "02",
      category: "Web & Frontend",
      skills: [
        "Next.js (App Router)",
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "Vue.js & Vuex",
        "HTML5 & CSS3",
        "Bootstrap",
      ],
    },
    {
      index: "03",
      category: "Backend & Data",
      skills: [
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Firebase Realtime DB",
        "Supabase",
        "MongoDB",
        "Redis",
        "Prisma ORM",
        "GraphQL",
        "RESTful APIs",
      ],
    },
    {
      index: "04",
      category: "Security & Delivery",
      skills: [
        "Clean Architecture / MVVM",
        "SSL Pinning Security",
        "Git & GitHub",
        "Docker",
        "Jest & Supertest",
        "CI/CD Automation",
        "Postman",
        "Agile / Scrum",
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "brilink-bri",
      title: "BRILink Mobile & BRISpot",
      subtitle: "Utility Bill Payments & Micro-Insurance for 1M+ Agents",
      year: "2026",
      company: "PT Bank Rakyat Indonesia (Persero) Tbk",
      description:
        "Architected enterprise PGN & PBB bill payment modules on BRILink Mobile using Android Native (Kotlin & XML) with Clean MVVM architecture, plus digital micro-insurance workflows across BRILink & MPOS and performance optimization on BRISpot.",
      tags: ["Android Native", "Kotlin", "XML", "MVVM", "React Native", "SSL Pinning"],
      featured: true,
      category: "Enterprise FinTech",
      highlights: [
        "PGN & PBB utility bill payment transactions serving 1M+ BRILink agents nationwide",
        "End-to-end digital micro-insurance pipelines across BRILink Mobile and MPOS",
        "Optimized BRISpot credit loan origination app (React Native) for field marketing officers",
      ],
    },
    {
      id: "tom-express",
      title: "TOM Express — Logistics Partner Portal",
      subtitle: "B2B Shipping Platform & Public Waybill Tracker",
      year: "2025",
      company: "Client Project",
      description:
        "B2B shipping partner portal (Transportasi Ongkos Murah) supporting Drop Off & Pick Up workflows, LTL 10kg+ cargo, unified partner balance, SPX-integrated waybills, and a no-login public shipment tracker covering 411 cities & 5,709 districts.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "B2B Logistics", "SPX Integration"],
      demoUrl: "https://tom-express.vercel.app/",
      featured: true,
      category: "Web & Full-Stack",
      highlights: [
        "Role-based Mitra & Admin TOM portal with partner activation and unified balance",
        "Public real-time receipt tracking (/track) with timestamped hub transit timeline",
        "Supports single-parcel & LTL 10kg+ cargo across 411 cities and 5,709 districts",
      ],
    },
    {
      id: "waliproperty",
      title: "Wali Property — Villa & Land Investment Hub",
      subtitle: "Multi-Project Comparison & Site Survey Platform",
      year: "2025",
      company: "Client Project",
      description:
        "Property specialist and comparison platform helping investors evaluate villa plots, glamping, and land developments across Bogor Selatan, Puncak 2 Sukamakmur, and Cipanas Puncak with SHM legality galleries, siteplans, and WhatsApp survey booking.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WhatsApp Integration"],
      demoUrl: "https://waliproperty.com/",
      featured: true,
      category: "Web & Full-Stack",
      highlights: [
        "Compares 5 curated villa & land projects with dedicated interactive landing pages",
        "SHM legality galleries, progress carousels, siteplan previews & FAQ accordions",
        "Context-aware WhatsApp lead & site-survey booking automation",
      ],
    },
    {
      id: "abon-burung-store",
      title: "Abon Burung Official Store",
      subtitle: "F&B E-Catalog & WhatsApp Checkout Storefront",
      year: "2025",
      company: "Client Project",
      description:
        "Official e-commerce storefront for Warung Abon Cap Burung (Boyolali), showcasing 41+ meat floss, crispy chips, and traditional snack products across 3 categories with real-time search, sorting, cart drawer, and direct WhatsApp ordering.",
      tags: ["Next.js", "App Router", "TypeScript", "Tailwind CSS", "E-Commerce", "WordPress Media"],
      demoUrl: "https://abonburungofficialstore.com/",
      featured: true,
      category: "Web & Full-Stack",
      highlights: [
        "Filterable /shop catalog across 3 categories with search, sorting & Quick View",
        "Interactive shopping cart drawer and one-click pre-filled WhatsApp checkout",
        "Next.js App Router storefront integrated with WordPress media & Shopee links",
      ],
    },
    {
      id: "vip-undangan-app",
      title: "VIP Gate & Seating — Event Check-in",
      subtitle: "Mass QR Generator, Mobile Gate Scanner & Live Monitor",
      year: "2025",
      company: "Product Build",
      description:
        "Real-time VIP guest invitation and event-gate check-in system featuring bulk Excel guest import, mass QR invitation generation, mobile camera QR check-in (/scan) with duplicate validation, and a fullscreen live seating monitor (/monitor).",
      tags: ["Next.js", "Firebase Realtime DB", "TypeScript", "QR Scanner", "Tailwind CSS"],
      demoUrl: "https://vip-undangan-app.vercel.app/",
      featured: true,
      category: "Web & Full-Stack",
      highlights: [
        "Millisecond real-time sync across gate & monitor via Firebase Realtime Database",
        "Mobile rear-camera QR check-in with duplicate prevention & audio feedback",
        "Fullscreen live seating monitor tracking occupancy, attendance %, and seat search",
      ],
    },
    {
      id: "dpas-prudential",
      title: "DPAS Microsite & Admin CMS",
      subtitle: "Prudential Syariah × Bank UOB & Jenius Integration",
      year: "2025",
      company: "PT Prudential Sharia Life Assurance",
      description:
        "Enterprise web portal and administrative CMS enabling automated employee insurance registration and external partner API configuration between Prudential Syariah, Bank UOB, and Jenius.",
      tags: ["React.js", "React Native", "TypeScript", "Tailwind CSS", "Redux Toolkit", "SSL Pinning"],
      featured: true,
      category: "Enterprise FinTech",
      highlights: [
        "DPAS Microsite: Automated partner data intake for Prudential × Bank UOB & Jenius",
        "DPAS CMS: Admin data management and external partner API configuration",
        "Implemented SSL Pinning and custom React Native Bridge modules (Android & iOS)",
      ],
    },
    {
      id: "cimb-banking-suite",
      title: "CIMB Niaga Consumer Banking Suite",
      subtitle: "Junior Indie, PL Bundling SA, Staffloan & Islamic Leads",
      year: "2022–2025",
      company: "PT Bank CIMB Niaga Tbk",
      description:
        "Mission-critical consumer banking features serving millions of active users with 99.9% uptime, including digital savings onboarding for minors, bundled personal loans, employee credit origination, and Islamic banking acquisition.",
      tags: ["React Native", "React.js", "TypeScript", "Redux", "Bootstrap", "Agile Scrum"],
      featured: true,
      category: "Enterprise FinTech",
      highlights: [
        "Junior Indie: In-app digital savings onboarding for minors under 18 years old",
        "PL Bundling SA: In-app bundled personal loan & savings applications",
        "Staffloan & Islamic Community Leads: Employee credit portal & targeted acquisition",
      ],
    },
    {
      id: "graponka-app",
      title: "Graponka — Residential Community App",
      subtitle: "Digital RT/RW Monthly Dues & Community Hub",
      year: "2024",
      description:
        "Full-stack mobile application enabling residential community members to pay monthly RT/RW dues digitally with real-time tracking, automated receipts, announcements, event calendars, and facility booking.",
      tags: ["React Native", "Express.js", "PostgreSQL", "Redux Toolkit", "Node.js"],
      featured: false,
      category: "Mobile App",
      highlights: [
        "Digital RT/RW monthly dues payments with real-time tracking & automated receipts",
        "Community announcements, event calendars, facility booking & resident directory",
      ],
    },
    {
      id: "office-app",
      title: "Office App — HR & Workforce Platform",
      subtitle: "GPS Attendance, Payroll Engine & HR Admin Panel",
      year: "2024",
      description:
        "Workforce management platform with GPS-based clock-in/out, automated payroll and tax deduction engine, leave approval workflows, and role-based HR admin panel.",
      tags: ["React Native", "Express.js", "PostgreSQL", "RBAC", "TypeScript"],
      featured: false,
      category: "Mobile App",
      highlights: [
        "GPS-based attendance clock-in/out and automated payroll calculation engine",
        "HR admin panel for salary slips, tax deductions, overtime & leave approvals",
      ],
    },
    {
      id: "po-nari-mobile",
      title: "PO Nari Mobile — B2B Purchase Order",
      subtitle: "Supply Chain, Warehouse Sync & Order Pipeline",
      year: "2024",
      description:
        "End-to-end B2B purchase order mobile platform connecting warehouses and suppliers to retail store networks with real-time inventory synchronization, delivery tracking, and digital invoices.",
      tags: ["React Native", "Express.js", "PostgreSQL", "Push Notifications"],
      featured: false,
      category: "Mobile App",
      highlights: [
        "Multi-role architecture for warehouse managers, suppliers, and retail store owners",
        "Real-time inventory synchronization, delivery status & digital invoice generation",
      ],
    },
    {
      id: "pos-system",
      title: "POS — Point of Sale Web Platform",
      subtitle: "Real-Time Checkout, Receipts & Inventory",
      year: "2024",
      description:
        "Scalable point-of-sale web platform built with Next.js, Zustand, Supabase, and Zod for real-time sales transactions, receipt generation, and inventory tracking.",
      tags: ["Next.js", "Zustand", "Supabase", "Zod", "Tailwind CSS"],
      featured: false,
      category: "Web & Full-Stack",
    },
    {
      id: "undangan-digital",
      title: "Undangan Digital (MH Studio)",
      subtitle: "Interactive Wedding Invitation Platform",
      year: "2023",
      description:
        "Designed and deployed digital wedding invitation platform offering customizable templates and streamlined client delivery workflows.",
      tags: ["WordPress", "Elementor", "Custom CSS", "JavaScript"],
      demoUrl: "https://mhstudio.my.id/",
      featured: false,
      category: "Web & Full-Stack",
    },
  ] as Project[],

  experiences: [
    {
      period: "Feb 2026 – Present",
      duration: "Current",
      current: true,
      role: "Mobile Developer",
      company: "PT Bank Rakyat Indonesia (Persero) Tbk",
      location: "Jakarta, Indonesia",
      employmentType: "Full-time",
      description: [
        "Architected and deployed PGN & PBB enterprise bill payment modules on BRILink Mobile using Android Native (Kotlin & XML) with Clean MVVM, serving 1M+ agents nationwide.",
        "Engineered end-to-end digital micro-insurance workflows across BRILink Mobile and MPOS (policy purchase, sales pipelines, automated claims).",
        "Maintained and optimized BRISpot credit loan origination app (React Native), improving UI responsiveness and memory efficiency for field marketing officers.",
        "Collaborated with cross-functional Agile squads to enforce banking security compliance, test coverage, and clean modular standards.",
      ],
      skills: [
        "Android Native (Kotlin, Java, XML)",
        "Clean Architecture / MVVM",
        "React Native",
        "Android Jetpack",
        "SSL Pinning",
        "RESTful APIs",
      ],
      projects: [
        {
          name: "BRILink Mobile (PGN & PBB)",
          desc: "Enterprise bill payment utility modules for 1M+ agents nationwide.",
          tech: "Android Native (Kotlin & XML), Clean MVVM",
        },
        {
          name: "Micro-Insurance (BRILink & MPOS)",
          desc: "Digital policy purchase, sales pipelines & automated claim submissions.",
          tech: "Android Native, MPOS Integration",
        },
        {
          name: "BRISpot Mobile",
          desc: "Credit loan origination app for nationwide field marketing officers.",
          tech: "React Native, Redux",
        },
      ],
    },
    {
      period: "Mar 2025 – Feb 2026",
      duration: "1 yr",
      current: false,
      role: "Front End & Mobile Developer",
      company: "PT Prudential Sharia Life Assurance",
      location: "Jakarta, Indonesia",
      employmentType: "Full-time",
      description: [
        "Built cross-platform mobile apps (React Native) and modern web portals (React.js, TypeScript) aligned with Sharia insurance compliance.",
        "Spearheaded DPAS Microsite and DPAS Admin CMS development, enabling partner integration with Bank UOB and Jenius for automated employee insurance registration.",
        "Implemented SSL Pinning and custom React Native Bridge modules to interface with native Android & iOS capabilities.",
        "Delivered responsive, pixel-perfect UI components using Tailwind CSS and Redux Toolkit across desktop, tablet, and mobile.",
      ],
      skills: [
        "React Native",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "SSL Pinning",
        "RN Bridge",
      ],
      projects: [
        {
          name: "DPAS Microsite",
          desc: "Enterprise web portal for Prudential × Bank UOB & Jenius insurance creation.",
          tech: "React.js, Tailwind CSS, TypeScript",
        },
        {
          name: "DPAS Admin CMS",
          desc: "Admin CMS for data management and external partner API configuration.",
          tech: "React.js, Tailwind CSS, REST APIs",
        },
      ],
    },
    {
      period: "May 2022 – Feb 2025",
      duration: "2 yrs 9 mos",
      current: false,
      role: "Front End & Mobile Developer",
      company: "PT Bank CIMB Niaga Tbk",
      location: "Jakarta, Indonesia",
      employmentType: "Full-time",
      description: [
        "Engineered consumer banking mobile & web features (React Native & React.js) serving millions of active users with 99.9% uptime.",
        "Delivered Junior Indie (digital savings onboarding for minors) and PL Bundling SA (bundled personal loan & savings), accelerating customer acquisition.",
        "Developed Staffloan (employee credit origination web portal) and Islamic Community Leads acquisition features.",
        "Executed Agile Scrum ceremonies, maintaining clean Git workflows and zero production regressions.",
      ],
      skills: [
        "React Native",
        "React.js",
        "TypeScript",
        "Redux",
        "Bootstrap",
        "Agile Scrum",
      ],
      projects: [
        {
          name: "Junior Indie",
          desc: "In-app digital savings onboarding for minors (<18 y.o.).",
          tech: "React Native, Redux, TypeScript",
        },
        {
          name: "PL Bundling SA",
          desc: "In-app bundled personal loan & savings application.",
          tech: "React Native, Redux, TypeScript",
        },
        {
          name: "Staffloan",
          desc: "Employee credit origination web portal for CIMB Niaga staff.",
          tech: "React.js, Bootstrap, TypeScript",
        },
        {
          name: "Islamic Community Leads",
          desc: "Targeted Islamic banking acquisition mobile features.",
          tech: "React Native, Redux, TypeScript",
        },
      ],
    },
    {
      period: "2020 – 2022",
      duration: "2 yrs",
      current: false,
      role: "Business Owner & Operations Lead",
      company: "Self-Employed Automotive Venture",
      location: "Tangerang Selatan, Indonesia",
      employmentType: "Founder",
      description: [
        "Founded and operated an automotive commercial venture; managed procurement, budgeting, quality inspection, and client negotiation.",
        "Built strong problem-solving and stakeholder communication skills prior to transitioning into software engineering via Hacktiv8.",
      ],
      skills: ["Business Operations", "Budgeting", "Client Negotiation"],
    },
  ] as Experience[],
};
