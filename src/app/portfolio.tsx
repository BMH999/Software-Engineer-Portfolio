import { Smartphone, Code2, Database, Server, Cpu, CheckCircle2 } from "lucide-react";

export const PROFILE = {
  resume: "/556_resume.pdf?v=8ca5da27",
  name: "Bhone Myat Hein",
  role: "Mobile & Full-Stack Developer",
  location: "Mayangone, Yangon, Myanmar",
  email: "bhonemyathein999@gmail.com",
  viber: "+959775386728",
  github: "https://github.com/BMH999",
  gitlab: "https://gitlab.com/BMH999",
  photo: "/profile.jpg?v=3",
};

export const AI_TOOLS = [
  "Copilot",
  "Claude",
  "Gemini",
  "Codex",
];

export const SKILLS: {
  icon: React.ReactNode;
  title: string;
  items: { name: string; note?: string }[];
}[] = [
    {
      icon: <Smartphone size={15} />,
      title: "Mobile Development",
      items: [
        { name: "Flutter & Dart", note: "Primary stack" },
        { name: "React Native", note: "Cross-platform" },
        { name: "Kotlin", note: "Native Android" },
        { name: "Swift", note: "Native iOS" },
        { name: "Riverpod, BLoC, Provider & GetX", note: "State management" },
        { name: "SQLite, Isar & Hive", note: "Offline-first" },
        { name: "APKPure Partner Releases", note: "Keystore & R8" },
      ],
    },
    {
      icon: <Code2 size={15} />,
      title: "Frontend & Full-Stack Web",
      items: [
        { name: "Next.js & TypeScript", note: "App Router & SSR" },
        { name: "React", note: "Interactive UI" },
        { name: "Admin Panels & CMS", note: "Scheduling & ops" },
        { name: "Responsive Web & PWA", note: "Mobile-first" },
        { name: "Facebook & TikTok APIs", note: "Auto-publishing" },
      ],
    },
    {
      icon: <Database size={15} />,
      title: "Backend & Databases",
      items: [
        { name: "PHP Laravel", note: "REST & Admin" },
        { name: "PostgreSQL & MySQL", note: "Relational DB" },
        { name: "Prisma ORM", note: "Type-safe schema" },
        { name: "Neon Serverless Postgres", note: "Cloud DB" },
        { name: "RESTful APIs & Firebase", note: "Auth & Firestore" },
      ],
    },
    {
      icon: <Server size={15} />,
      title: "Cloud, DevOps & Security",
      items: [
        { name: "Vercel & AWS EC2", note: "Cloud hosting" },
        { name: "Docker & Git", note: "Containers & VCS" },
        { name: "JWT, OAuth & Phone OTP", note: "Auth pipelines" },
        { name: "Payment Slip Verification", note: "Automated checks" },
        { name: "Duplicate Tx Locking", note: "Idempotency" },
      ],
    },
    {
      icon: <Cpu size={15} />,
      title: "Integrations & Hardware",
      items: [
        { name: "Live Video Consultations", note: "Telehealth" },
        { name: "Location & Delivery Maps", note: "Rider tracking" },
        { name: "Excel & PDF Export", note: "POS & tickets" },
        { name: "MQTT & ESP32 Telemetry", note: "MJPEG & Blynk" },
        { name: "Thermal / Laser Printing", note: "Hardware output" },
      ],
    },
    {
      icon: <CheckCircle2 size={15} />,
      title: "Architecture & Quality",
      items: [
        { name: "Clean Architecture", note: "Layer separation" },
        { name: "Feature-first & MVVM", note: "Scalable structure" },
        { name: "Dio & Retrofit", note: "Interceptors & retry" },
        { name: "Widget & Unit Testing", note: "38 tests (Quick Puz)" },
        { name: "Flutter Lints & Talker", note: "Diagnostics" },
      ],
    },
  ];

export const EXPERIENCE = [
  {
    company: "Blessing Dot Else (BDE Platform)",
    role: "Founder & Full-Stack Developer",
    period: "Oct 2026 – Present",
    type: "Founder",
    accent: "#7C3AED",
    description:
      "Founded and engineered a 24/7 digital top-up platform across Web and Android — owning database schema design, automated payment verification, cloud deployment, and Android store distribution.",
    highlights: [
      {
        app: "24/7 Digital Top-Up Platform",
        detail:
          "Built a production 24/7 digital top-up platform spanning Web (Next.js on Vercel + Neon PostgreSQL) and Android (published on APKPure).",
        tags: ["Next.js", "TypeScript", "Vercel", "Neon PostgreSQL", "APKPure"],
      },
      {
        app: "Automated Verification & Locking",
        detail:
          "Engineered automated payment slip verification and duplicate transaction locking with Prisma ORM and PostgreSQL to guarantee safe, idempotent order processing.",
        tags: ["Prisma ORM", "PostgreSQL", "Payment Security", "REST API"],
      },
    ],
  },
  {
    company: "FutureHub Myanmar",
    role: "Senior Full-Stack & Mobile Developer",
    period: "May 2025 – Present",
    type: "Full-time",
    accent: "#3B82F6",
    description:
      "Building and maintaining offline-first mobile POS solutions, enterprise Android applications, location-based delivery apps, and full-stack Web & React Native social media automation platforms.",
    highlights: [
      {
        app: "ZayMate POS",
        detail:
          "Built an offline-first Flutter POS & inventory management application backed by SQLite with full Excel report export.",
        tags: ["Flutter", "Dart", "SQLite", "Excel Export", "Offline-First"],
      },
      {
        app: "Enterprise & delivery apps",
        detail:
          "Developed and maintained KH PAS IDMS, MM PAS IDMS, Shining Star SR, and location-based delivery apps for Android and iOS.",
        tags: ["Flutter", "Android APK", "Location Services", "REST API"],
      },
      {
        app: "Full-Stack Social Media Automation Suite",
        detail:
          "Architected an end-to-end platform using Next.js (frontend, backend APIs), React Native mobile app, PostgreSQL, and AWS media storage to schedule and auto-upload videos and images to Facebook and TikTok.",
        tags: ["Next.js", "React Native", "PostgreSQL", "AWS Storage", "Facebook API", "TikTok API"],
      },
    ],
  },
  {
    company: "Freelance & Technical Study",
    role: "Freelance Developer · B.C.Sc Student",
    period: "Dec 2022 – Apr 2025",
    type: "Freelance",
    accent: "#F59E0B",
    description:
      "Enrolled at University of Computer Studies (Meiktila) in Dec 2022 and spent two and a half years pairing degree study and online engineering classes with freelance client delivery.",
    highlights: [
      {
        app: "Freelance Web & Mobile Projects",
        detail:
          "Delivered custom freelance Flutter mobile applications and web solutions for clients while completing university coursework.",
        tags: ["Flutter", "Laravel", "REST API", "Freelance"],
      },
      {
        app: "Online Engineering Study",
        detail:
          "Completed specialized online classes in mobile app architecture, relational databases, and full-stack software engineering.",
        tags: ["Online Classes", "Clean Architecture", "PostgreSQL", "Self-Directed"],
      },
    ],
  },
  {
    company: "Efficient Soft",
    role: "Junior Mobile Developer",
    period: "Jul 2022 – Nov 2022",
    type: "Full-time",
    accent: "#10B981",
    description:
      "Started my software engineering career delivering production mobile apps across food delivery and healthcare domains — resolving live nationwide issues and building dual-role applications.",
    highlights: [
      {
        app: "Quick Food (Customer & Rider Apps)",
        detail:
          "Maintained and resolved production issues for Quick Food, a live nationwide food delivery platform in Myanmar across both Customer and Rider apps.",
        tags: ["Flutter", "Production Support", "Location & Maps", "REST API"],
      },
      {
        app: "End-to-End Telehealth App",
        detail:
          "Built the Telehealth app featuring dual Patient & Doctor roles, live video consultations, appointment booking, scheduling, ratings/reviews, and full REST API & auth integration.",
        tags: ["Flutter", "Live Video", "Booking & Scheduling", "REST API & Auth"],
      },
    ],
  },
];

export type Project = {
  tag: string;
  accent: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  tech: string[];
  year: string;
  status: string;
  repo?: string;
  apkPure?: string;
  packageName?: string;
  releaseMeta?: string;
  live?: string;
  /** App icon under /public/projects/<slug>/ — falls back to an accent tile. */
  icon?: string;
  /** Screenshots under /public/projects/<slug>/ shown in the details gallery. */
  images?: string[];
};

export const PROJECTS: Project[] = [
  {
    tag: "Next.js · Flutter · Full-Stack",
    accent: "#1E74FF",
    title: "Blessing Dot Else — Digital Top-Up Platform",
    summary: "Digital vouchers and game top-ups with automated payment checks.",
    description:
      "I built Blessing Dot Else so customers can browse digital vouchers and gaming items on the web and Android. I automated payment slip checks and added transaction locks to prevent duplicate orders when requests arrive at the same time.",
    highlights: [
      "24/7 digital top-up platform on Web & Android",
      "Next.js + TypeScript + Prisma ORM + Neon PostgreSQL",
      "Automated payment slip verification pipeline",
      "Duplicate transaction locking & concurrency safety",
      "APKPure release v1.0.0 · December 22, 2026",
      "End-to-end database design to Vercel deployment",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Vercel",
      "Flutter",
      "APKPure",
    ],
    year: "2026",
    status: "Live Web & APKPure",
    apkPure: "https://apkpure.com/p/com.blessingdotelse.app",
    packageName: "com.blessingdotelse.app",
    releaseMeta: "v1.0.0 · Android 7.0+ · 67.4 MB",
    icon: "/projects/blessing_dot/icon.svg",
  },
  {
    tag: "Flutter · Offline-First · POS",
    accent: "#06B6D4",
    title: "ZayMate POS — Offline POS & Inventory",
    summary: "An offline checkout and stock management app for shops.",
    description:
      "Offline-first Flutter Point of Sale and inventory management application built at FutureHub Myanmar. Enables retail checkout, inventory tracking, and reporting completely offline with SQLite persistence and formatted Excel export.",
    highlights: [
      "100% offline-first Flutter POS & inventory workflow",
      "Relational SQLite local database persistence",
      "One-tap formatted Excel (.xlsx) report export",
      "Fast product lookup, stock alerts & checkout flow",
    ],
    tech: [
      "Flutter",
      "Dart",
      "Sqflite",
      "Offline-First",
      "Excel Export",
    ],
    year: "2026",
    status: "Production",
  },
  {
    tag: "Flutter · Healthcare · Video Call",
    accent: "#10B981",
    title: "Telehealth — Patient & Doctor Platform",
    summary: "Video appointments and scheduling for patients and doctors.",
    description:
      "End-to-end Telehealth mobile application built at Efficient Soft featuring dual Patient and Doctor role workflows, live video consultations, appointment booking, schedule management, ratings & reviews, and full REST API & auth integration.",
    highlights: [
      "Dual Patient & Doctor role-based experiences",
      "Live real-time video consultations",
      "Appointment booking & doctor availability scheduling",
      "Verified ratings, reviews & full REST API + auth",
    ],
    tech: [
      "Flutter",
      "Dart",
      "Live Video",
      "REST API",
      "Authentication",
    ],
    year: "2022",
    status: "Completed",
  },
  {
    tag: "Flutter · Offline-First · Store Release",
    accent: "#3B82F6",
    title: "Pocket Pilot — Finance Tracker",
    summary: "Personal finance tracking with local storage and background sync.",
    description:
      "Production offline-first personal finance tracker published on APKPure. Every write lands in Isar first and reconciles with the server later, so accounts, transactions, categories and reports all work seamlessly with no backend at all. Features feature-first Clean Architecture, Riverpod 3 compile-safe state, sealed error handling, and dual dev/prod flavours.",
    highlights: [
      "Published on APKPure (v1.0.0 · Partner Developer)",
      "Universal Android 7.0+ release (65.9 MB APK)",
      "Isar offline-first local database + sync",
      "Riverpod 3 compile-safe state + GoRouter",
      "fl_chart analytics + PDF report export",
      "Dio auth/retry interceptors & sealed failures",
      "Multi-language (easy_localization)",
    ],
    tech: [
      "Flutter",
      "Riverpod",
      "Isar",
      "Dio",
      "Freezed",
      "GoRouter",
      "APKPure",
    ],
    year: "2026",
    status: "Published on APKPure",
    apkPure: "https://apkpure.com/p/app.pocketpilot",
    packageName: "app.pocketpilot",
    releaseMeta: "v1.0.0 · Android 7.0+ · 65.9 MB",
    repo: "https://github.com/556bhonemyathein/pocket_pilot",
    icon: "/projects/pocket_pilot/icon.png",
    images: [
      "/projects/pocket_pilot/apkpure-app-card.png",
      "/projects/pocket_pilot/apkpure-store.png",
    ],
  },
  {
    tag: "Flutter · Full-Stack · Laravel",
    accent: "#2563EB",
    title: "Airline Ticket System",
    summary: "Flight search, seat selection, payments and printable tickets.",
    description:
      "Full-stack airline flight booking and ticketing platform developed as the B.C.Sc graduation thesis project for University of Computer Studies (Meiktila). Features flight search across domestic routes, interactive seat selection, trip review, multi-wallet payment (KPay, WavePay, AYA Pay, CB Pay), PDF e-ticket generation with physical printing, and a comprehensive Laravel web administration portal for airline and flight scheduling.",
    highlights: [
      "Flutter client + Laravel REST backend",
      "Interactive real-time seat selection grid",
      "Multi-wallet payments (KPay, WavePay, AYA)",
      "PDF ticket generation & physical printing",
      "Laravel Admin Dashboard & route management",
      "Final Year University B.C.Sc Thesis project",
    ],
    tech: [
      "Flutter",
      "Laravel",
      "PHP / MySQL",
      "REST API",
      "PDF / Printing",
      "Payment Integration",
    ],
    year: "2025",
    status: "Graduation project",
    repo: "https://github.com/556bhonemyathein/ticket_system_full_version",
    icon: "/projects/ticket_system/icon.svg",
    images: [
      "/projects/ticket_system/screenshot-1.png",
      "/projects/ticket_system/screenshot-2.png",
      "/projects/ticket_system/screenshot-3.png",
      "/projects/ticket_system/screenshot-4.png",
      "/projects/ticket_system/screenshot-5.png",
      "/projects/ticket_system/screenshot-6.png",
      "/projects/ticket_system/screenshot-7.png",
      "/projects/ticket_system/screenshot-8.png",
    ],
  },
  {
    tag: "Flutter · Game Engine · Store Release",
    accent: "#4F46E5",
    title: "Quick Puz — 6-in-1 Puzzle Games",
    summary: "Six puzzle games with 600 levels and 38 automated tests.",
    description:
      "Cross-platform puzzle game suite published on APKPure, built with Flutter and Dart featuring 6 distinct puzzle engines and 100 levels each (600 levels total). Features Sliding Tiles (solvable parity shuffle algorithm), Lights Out, Memory Match, Flood It, Picross / Nonogram, and Pipe Rotate. Engineered with polymorphic puzzle architecture, move counters, par targets, star ratings, fluid staggered entrance animations, and 38 passing automated widget tests.",
    highlights: [
      "Published on APKPure (v1.0.0 · Verified Developer)",
      "6 puzzle game engines (600 levels total, 100 per game)",
      "Sliding tiles solvable inversion parity shuffle algorithm",
      "38 passing automated widget tests validating puzzle mechanics",
      "Polymorphic game state architecture (moves, par, stars)",
      "Fluid staggered entrance & spring physics animations",
      "Seamless native splash handover (zero blank frame)",
      "Adaptive cross-platform app icons (Android, iOS, Web, Desktop)",
    ],
    tech: [
      "Flutter",
      "Dart",
      "APKPure",
      "Material 3",
      "Custom Animations",
      "OOP Game Engine",
      "Cross-Platform",
    ],
    year: "2026",
    status: "Published on APKPure",
    apkPure: "https://apkpure.com/p/com.example.quick_puz",
    packageName: "com.example.quick_puz",
    releaseMeta: "v1.0.0 · Android 7.0+ · 38 Automated Tests",
    repo: "https://gitlab.com/556bhonemyathein/quick_puz",
    icon: "/projects/quick_puz/icon.png",
    images: [
      "/projects/quick_puz/apkpure-console.png",
      "/projects/quick_puz/screenshot-1.png",
      "/projects/quick_puz/screenshot-2.png",
      "/projects/quick_puz/screenshot-3.png",
      "/projects/quick_puz/screenshot-4.png",
      "/projects/quick_puz/screenshot-5.png",
    ],
  },
  {
    tag: "Next.js · React Native · PostgreSQL · AWS",
    accent: "#EC4899",
    title: "Social Media Automation — Web, Backend & Mobile",
    summary: "Schedule Facebook and TikTok posts from a web dashboard or mobile app.",
    description:
      "End-to-end full-stack and cross-platform social media automation suite built at FutureHub Myanmar. Combines a Next.js full-stack platform (frontend admin, backend APIs, PostgreSQL database, AWS media storage) with a companion React Native mobile app to schedule and auto-upload videos and images to Facebook and TikTok.",
    highlights: [
      "Next.js full-stack web dashboard, backend APIs & scheduling engine",
      "Companion React Native mobile app for cross-platform management",
      "PostgreSQL persistence for queues, schedules & publish logs",
      "AWS cloud storage pipeline for video & image media assets",
      "Automated publishing to Facebook & TikTok APIs",
    ],
    tech: [
      "Next.js",
      "React Native",
      "TypeScript",
      "PostgreSQL",
      "AWS Storage",
      "Facebook API",
      "TikTok API",
    ],
    year: "2025 – 2026",
    status: "Production",
  },
  {
    tag: "Flutter · IoT & AI",
    accent: "#10B981",
    title: "Plant Monitoring — Rice Paddy Monitor",
    summary: "Monitor rice fields with sensor data and live video.",
    description:
      "Intelligent rice-paddy monitoring assistant turning an ESP32 + ESP32-CAM field station into an automated crop health system. Real-time telemetry (temperature, humidity, soil moisture), live MJPEG camera stream, and Gemini AI diagnosis (disease, spray advice, care plan) with bilingual English / မြန်မာ support and Blynk pump automation.",
    highlights: [
      "ESP32 + ESP32-CAM live stream (MJPEG)",
      "Gemini AI plant & disease diagnosis",
      "Threshold-first agronomy rules engine",
      "Bilingual Cupertino iOS UI (English / မြန်မာ)",
      "Blynk Cloud HTTP API pump control",
      "Offline-first sensor grading fallback",
    ],
    tech: [
      "Flutter",
      "ESP32 / IoT",
      "Gemini AI",
      "Blynk API",
      "MJPEG Stream",
      "Cupertino",
      "Firebase",
    ],
    year: "2026",
    status: "Completed",
    repo: "https://github.com/556bhonemyathein/plant_monitoring",
    icon: "/projects/plant_monitoring/icon.png",
    images: [
      "/projects/plant_monitoring/hardware-prototype-1.png",
      "/projects/plant_monitoring/hardware-prototype-2.png",
    ],
  },
  {
    tag: "Flutter · Offline-First",
    accent: "#F59E0B",
    title: "Offline Inventory Logger",
    summary: "Track stock and suppliers even when the network drops.",
    description:
      "Offline-first mobile inventory management system that stores and manages stock locally in SQLite while fetching suppliers from a remote REST API. Features full CRUD with swipe actions, strict form validation, robust network error handling, and a clean layered architecture powered by Riverpod.",
    highlights: [
      "SQLite offline-first local storage",
      "REST supplier sync with Dio",
      "Full CRUD with Slidable swipe actions",
      "Layered Clean Architecture (UI → Provider → Repo → Service)",
      "Form validation & network error handling",
    ],
    tech: [
      "Flutter",
      "Riverpod",
      "Sqflite",
      "Dio",
      "Slidable",
      "Clean Architecture",
    ],
    year: "2026",
    status: "Completed",
    repo: "https://github.com/556bhonemyathein/offline_inventory_logger",
    icon: "/projects/offline_inventory_logger/icon.png",
    images: [
      "/projects/offline_inventory_logger/screenshot-1.png",
      "/projects/offline_inventory_logger/screenshot-2.png",
      "/projects/offline_inventory_logger/screenshot-3.png",
      "/projects/offline_inventory_logger/screenshot-4.png",
      "/projects/offline_inventory_logger/screenshot-5.png",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "B.C.Sc — Bachelor of Computer Science",
    school: "University of Computer Studies (Meiktila)",
    period: "Dec 2022 – April 2025",
    graduated: "Jan 2026",
    focus: "Completed 2.5 years of study alongside online classes & freelance development",
    thesis: "Airline Ticket Reservation System (Flutter + Laravel)",
  },
];

export const LANGUAGES = [
  {
    lang: "Burmese",
    level: "Native",
  },
  {
    lang: "English",
    level: "Proficient",
  },
  {
    lang: "Japanese",
    level: "JLPT N5",
  },
];
