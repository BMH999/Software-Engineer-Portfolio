import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import {
  Github,
  Gitlab,
  Mail,
  ArrowUpRight,
  ChevronDown,
  Download,
  MapPin,
  ExternalLink,
  Code2,
  Database,
  Smartphone,
  Check,
  ArrowRight,
  Star,
  Server,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
  Globe,
  Cpu,
  CheckCircle2,
} from "lucide-react";

// ─── Theme accent ─────────────────────────────────────────────────────────────
const A = "var(--accent)"; // primary accent — violet, warmer in light mode
const A2 = "var(--accent-2)"; // secondary accent
const BG = "var(--canvas)";

// ─── Tints ───────────────────────────────────────────────────────────────────
// A colour at 8% alpha reads as a soft chip over a near-black canvas and as
// nothing at all over a near-white one. These mix each accent against a
// theme-driven percentage (see the --tint-* tokens in theme.css) so every
// chip, hairline and label keeps the same visual weight in both themes.
const mix = (c: string, pct: string, into = "transparent") =>
  `color-mix(in srgb, ${c} var(${pct}), ${into})`;

const tintBg = (c: string) => mix(c, "--tint-bg");
const tintLine = (c: string) => mix(c, "--tint-line");
const tintLineSoft = (c: string) => mix(c, "--tint-line-soft");
const tintFill = (c: string) => mix(c, "--tint-fill");
const tintText = (c: string) => mix(c, "--tint-text", "var(--tint-text-into)");
const tintTextSoft = (c: string) =>
  mix(c, "--tint-text-soft", "var(--tint-text-into)");

// ─── Constants ────────────────────────────────────────────────────────────────

const PROFILE = {
  name: "Bhone Myat Hein",
  role: "Senior Software Engineer",
  tagline:
    "I founded Blessing Dot Else, a digital top-up platform for web and Android. I designed the database, automated payment checks, and published the Android app on APKPure.",
  location: "Mayangone, Yangon, Myanmar",
  email: "bhonemyathein999@gmail.com",
  viber: "+959775386728",
  github: "https://github.com/BMH999",
  gitlab: "https://gitlab.com/BMH999",
  photo: "/profile.jpg?v=3",
};

const ABOUT_PILLARS = [
  {
    eyebrow: "Product & Store",
    title: "Web & APKPure",
    detail: "I published Blessing Dot Else, Pocket Pilot, and Quick Puz on APKPure.",
    accent: A,
  },
  {
    eyebrow: "Offline & POS",
    title: "SQLite · Isar · Excel",
    detail: "Zero-latency offline POS & inventory systems like ZayMate POS.",
    accent: "#0284C7",
  },
  {
    eyebrow: "Backend & Cloud",
    title: "Prisma · Neon · EC2",
    detail: "Automated slip checks, tx locking, Laravel REST APIs & Docker.",
    accent: "#059669",
  },
];

const AI_TOOLS = [
  "Copilot",
  "Claude",
  "Gemini",
  "Codex",
];

const SKILLS: {
  icon: React.ReactNode;
  title: string;
  color: string;
  items: { name: string; note?: string }[];
}[] = [
    {
      icon: <Smartphone size={15} />,
      title: "Mobile Development",
      color: A2,
      items: [
        { name: "Flutter & Dart", note: "Primary stack" },
        { name: "React Native", note: "Cross-platform" },
        { name: "Riverpod, BLoC, Provider & GetX", note: "State management" },
        { name: "SQLite, Isar & Hive", note: "Offline-first" },
        { name: "APKPure Partner Releases", note: "Keystore & R8" },
      ],
    },
    {
      icon: <Code2 size={15} />,
      title: "Frontend & Full-Stack Web",
      color: "#EC4899",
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
      color: "#06B6D4",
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
      color: "#3B82F6",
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
      color: "#F97316",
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
      color: "#8B5CF6",
      items: [
        { name: "Clean Architecture", note: "Layer separation" },
        { name: "Feature-first & MVVM", note: "Scalable structure" },
        { name: "Dio & Retrofit", note: "Interceptors & retry" },
        { name: "Widget & Unit Testing", note: "38 tests (Quick Puz)" },
        { name: "Flutter Lints & Talker", note: "Diagnostics" },
      ],
    },
  ];

const EXPERIENCE = [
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
    role: "Senior Developer",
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
        app: "Enterprise & Delivery Android APKs",
        detail:
          "Developed and maintained KH PAS IDMS, MM PAS IDMS, Shining Star SR, and location-based Delivery Android APKs.",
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
    role: "Junior Developer",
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

type Project = {
  featured: boolean;
  tag: string;
  accent: string;
  title: string;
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

const PROJECTS: Project[] = [
  {
    featured: true,
    tag: "Next.js · Flutter · Full-Stack",
    accent: "#1E74FF",
    title: "Blessing Dot Else — Digital Top-Up Platform",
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
    featured: true,
    tag: "Flutter · Offline-First · POS",
    accent: "#06B6D4",
    title: "ZayMate POS — Offline POS & Inventory",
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
    featured: true,
    tag: "Flutter · Healthcare · Video Call",
    accent: "#10B981",
    title: "Telehealth — Patient & Doctor Platform",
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
    featured: true,
    tag: "Flutter · Offline-First · Store Release",
    accent: "#3B82F6",
    title: "PocketPilot — Finance Tracker",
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
    featured: true,
    tag: "Flutter · Full-Stack · Laravel",
    accent: "#2563EB",
    title: "Airline Ticket System",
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
    featured: true,
    tag: "Flutter · Game Engine · Store Release",
    accent: "#4F46E5",
    title: "Quick Puz — 6-in-1 Puzzle Games",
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
    featured: false,
    tag: "Next.js · React Native · PostgreSQL · AWS",
    accent: "#EC4899",
    title: "Social Media Automation — Web, Backend & Mobile",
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
    featured: false,
    tag: "Flutter · IoT & AI",
    accent: "#10B981",
    title: "Plant Monitoring — Rice Paddy Monitor",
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
    featured: false,
    tag: "Flutter · Firebase · Web & Mobile",
    accent: "#8B5CF6",
    title: "Guitar Chords — Library & Admin",
    description:
      "Cross-platform guitar chord library and lyrics viewer with real-time Firebase backend. Features role-based access control (Admin CMS for publishing songs, artists, chord sheets & lyrics vs. User explorer), Google Sign-In & Firebase Auth, offline favorites via SharedPreferences, Android 12+ Splash Screen API, animated in-app splash, adaptive launcher icons, and live PWA deployment on Firebase Hosting.",
    highlights: [
      "Role-based auth (Admin CMS vs User)",
      "Real-time Firestore song & artist catalog",
      "Android 12+ Splash API & in-app splash",
      "Adaptive launcher icons (cross-platform)",
      "Offline favorites & dark / light theming",
      "Live web PWA on Firebase Hosting",
    ],
    tech: [
      "Flutter",
      "Firebase Auth",
      "Firestore",
      "Provider",
      "Web / PWA",
      "Firebase Hosting",
    ],
    year: "2026",
    status: "Live Web & Mobile",
    repo: "https://github.com/556bhonemyathein/guitercord",
    live: "https://cord-library.web.app",
    icon: "/projects/guitercord/icon.png",
    images: [
      "/projects/guitercord/splash-preview.png",
      "/projects/guitercord/splash-dark-preview.png",
    ],
  },
  {
    featured: false,
    tag: "Flutter · Offline-First",
    accent: "#F59E0B",
    title: "Offline Inventory Logger",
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

const EDUCATION = [
  {
    degree: "B.C.Sc — Bachelor of Computer Science",
    school: "University of Computer Studies (Meiktila)",
    period: "Dec 2022 – April 2025",
    graduated: "Jan 2026",
    focus: "Completed 2.5 years of study alongside online classes & freelance development",
    thesis: "Airline Ticket Reservation System (Flutter + Laravel)",
  },
];

const LANGUAGES = [
  {
    lang: "Burmese",
    level: "Native",
    pct: 100,
  },
  {
    lang: "English",
    level: "Proficient",
    pct: 80,
  },
  {
    lang: "Japanese",
    level: "JLPT N5",
    pct: 25,
  },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────

function GitLabIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.49a.42.42 0 0 1 .11-.18.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z" />
    </svg>
  );
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

function useCount(
  target: number,
  trigger: boolean,
  duration = 1200,
) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration]);
  return val;
}

/** Height of the fixed header — sections must clear it. */
const NAV_H = 60;

/*
 * scrollIntoView() scrolls the nearest *scroll container*, and any ancestor
 * with a non-visible overflow on either axis counts as one. Driving the
 * viewport directly keeps this working no matter what the tree above does.
 */
function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_H;
  window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
}

// ─── Animation presets ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = (delay = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
});

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Atoms ────────────────────────────────────────────────────────────────────

function Pill({
  color = A,
  children,
  className = "",
}: {
  color?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center text-[10px] font-mono px-2 py-[3px] rounded-full border ${className}`}
      style={{
        borderColor: tintLine(color),
        color: tintText(color),
        background: tintBg(color),
      }}
    >
      {children}
    </span>
  );
}

function SectionLabel({
  index,
  title,
  sub,
}: {
  index: string;
  title: string;
  sub?: string;
}) {
  return (
    <FadeUp className="mb-12">
      <p
        className="font-mono text-[10px] tracking-[0.3em] uppercase mb-3"
        style={{ color: "var(--accent-soft)" }}
      >
        {index}
      </p>
      <h2
        className="font-bold leading-tight mb-3 text-ink"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
        }}
      >
        {title}
      </h2>
      {sub && (
        <p className="text-sm text-ink-dim max-w-xl leading-relaxed">
          {sub}
        </p>
      )}
    </FadeUp>
  );
}

function HR() {
  return <div className="border-t border-hair" />;
}

// ─── Local time ──────────────────────────────────────────────────────────────

const TZ = "Asia/Yangon";

// h23 rather than hour12:false — some engines render midnight as "24:00:00".
const clockFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** "UTC+6:30", read off the zone itself so it can never drift out of date. */
function offsetLabel(d: Date) {
  const part = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    timeZoneName: "shortOffset",
  })
    .formatToParts(d)
    .find((p) => p.type === "timeZoneName");
  return part ? part.value.replace("GMT", "UTC") : "UTC+6:30";
}

/** Wall-clock time in Yangon, whatever timezone the visitor is reading from. */
function LocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // Line the first tick up with the wall clock, then run on the second.
    let interval = 0;
    const align = window.setTimeout(
      () => {
        setNow(new Date());
        interval = window.setInterval(() => setNow(new Date()), 1000);
      },
      1000 - (Date.now() % 1000),
    );
    return () => {
      window.clearTimeout(align);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="w-1 h-1 rounded-full animate-pulse"
        style={{ background: A }}
        aria-hidden
      />
      <time
        dateTime={now.toISOString()}
        className="tabular-nums text-ink-dim"
        title={`Current local time in ${PROFILE.location}`}
      >
        {clockFmt.format(now)}
      </time>
      <span>{offsetLabel(now)}</span>
    </span>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

// ─── Scroll chrome ────────────────────────────────────────────────────────────

/**
 * Reading progress across the whole document. `scaleX` on a
 * transform-origin-left bar stays on the compositor, so this never costs a
 * layout pass on scroll the way animating `width` would.
 */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 inset-x-0 h-[2px] origin-left z-[60]"
      style={{
        scaleX: x,
        background: `linear-gradient(90deg, ${A}, ${A2})`,
      }}
    />
  );
}

/**
 * Which section owns the viewport right now. rootMargin pins the trigger line
 * just under the fixed header, so a section counts as active from the moment
 * its heading clears the nav rather than when it happens to be centred.
 */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          seen.set(e.target.id, e.intersectionRatio);
        }
        let best = "";
        let ratio = 0;
        for (const [id, r] of seen) {
          if (r > ratio) {
            ratio = r;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      {
        rootMargin: `-${NAV_H + 8}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids.join(",")]);

  return active;
}

/** Jump back to the top once the hero is well out of sight. */
function BackToTop() {
  const y = useScrollY();
  const reduce = useReducedMotion();
  const show = y > 700;

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: reduce ? "auto" : "smooth",
            })
          }
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-50 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md"
          style={{
            background: "var(--nav-bg)",
            border: `1px solid ${tintLine(A)}`,
            color: tintText(A),
          }}
        >
          <ChevronDown size={15} className="rotate-180" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Nav() {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const past = y > 80;

  // Collapse the sheet first, then scroll on the next frame so the height
  // animation and the smooth scroll never contend for the same tick.
  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollTo(id));
  };

  const links = [
    "About",
    "Experience",
    "Skills",
    "Projects",
    "Credentials",
    "Contact",
  ];

  const active = useActiveSection(links.map((l) => l.toLowerCase()));

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: past ? "var(--nav-bg)" : "transparent",
        backdropFilter: past ? "blur(20px)" : "none",
        borderBottom: past
          ? "1px solid var(--nav-line)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10 h-[46px] flex items-center justify-end">
        <nav className="hidden md:flex items-center gap-0.5">
          {links.map((l) => {
            const on = active === l.toLowerCase();
            return (
              <button
                key={l}
                onClick={() => scrollTo(l.toLowerCase())}
                aria-current={on ? "true" : undefined}
                className="relative px-3.5 py-1.5 text-xs font-mono rounded-lg transition-colors duration-150"
                style={{
                  color: on ? tintText(A) : "var(--ink-dim)",
                }}
              >
                {/* one shared element slides between tabs instead of six
                    independent fades */}
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg -z-10"
                    style={{
                      background: tintBg(A),
                      border: `1px solid ${tintLine(A)}`,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}
                {l}
              </button>
            );
          })}
        </nav>

        <div className="md:hidden flex items-center gap-3">
          <button
            type="button"
            className="text-ink-dim hover:text-ink-soft p-1"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <div className="space-y-[5px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`block h-px w-5 bg-current transition-all duration-200
                  ${i === 0 && open ? "rotate-45 translate-y-[6px]" : ""}
                  ${i === 1 && open ? "opacity-0 scale-x-0" : ""}
                  ${i === 2 && open ? "-rotate-45 -translate-y-[6px]" : ""}`}
                />
              ))}
            </div>
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="md:hidden overflow-hidden"
        style={{
          background: "var(--nav-solid)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="px-5 pt-2 pb-5 border-t border-hair flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => go(l.toLowerCase())}
              className="text-left py-2.5 px-3 text-xs font-mono text-ink-dim hover:text-ink-soft rounded-lg hover:bg-elevate transition-all"
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              {l}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function StatCounter({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const val = useCount(target, inView);
  return (
    <div ref={ref} className="text-center px-2 py-1">
      <p
        className="font-bold text-ink-strong tabular-nums"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.35rem, 2.5vw, 1.65rem)",
          lineHeight: 1,
        }}
      >
        {val}
        {suffix}
      </p>
      <p className="text-[10px] font-mono text-ink-dim mt-1 truncate">
        {label}
      </p>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-[44px] pb-10 md:pt-[46px] md:pb-14 overflow-hidden"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 20% 40%, var(--hero-glow-1) 0%, transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 80% 60%, var(--hero-glow-2) 0%, transparent 60%)",
        }}
      />

      {/* subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: "var(--grid-opacity)",
          backgroundImage:
            "radial-gradient(circle, var(--dot) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 md:px-10 w-full pt-0 pb-4 sm:pt-0 sm:pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* LEFT — editorial intro + metrics strip + actions */}
          <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger(0.08)}
              className="flex flex-col items-center lg:items-start"
            >
              {/* role eyebrow */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-2.5 mb-3.5"
              >
                <div
                  className="w-6 h-px"
                  style={{ background: A }}
                />
                <span
                  className="font-mono text-xs sm:text-sm font-semibold tracking-wide"
                  style={{ color: A }}
                >
                  {PROFILE.role}
                </span>
              </motion.div>

              {/* editorial display statement */}
              <motion.h1
                variants={fadeUp}
                className="text-ink-strong font-bold tracking-tight leading-[0.95] mb-4 max-w-xl"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.25rem, 4.6vw, 4.1rem)",
                }}
              >
                Shipping live{" "}
                <span style={{ color: "var(--accent-dim)" }}>
                  Web &amp; Mobile
                </span>{" "}
                systems end to end.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-sm sm:text-[15px] text-ink-mute leading-relaxed mb-6 max-w-lg"
              >
                {PROFILE.tagline}
              </motion.p>

              {/* hairline-divided metrics strip */}
              <motion.div
                variants={fadeUp}
                className="w-full max-w-md grid grid-cols-3 divide-x divide-hair rounded-2xl border border-hair bg-surface py-2.5 px-2 mb-6"
              >
                <StatCounter
                  target={2022}
                  suffix=""
                  label="started"
                />
                <StatCounter
                  target={4}
                  suffix=""
                  label="roles & ventures"
                />
                <StatCounter
                  target={10}
                  suffix="+"
                  label="projects"
                />
              </motion.div>

              {/* core stack pills */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap justify-center lg:justify-start gap-1.5 mb-7"
              >
                {[
                  "Flutter & Dart",
                  "React Native",
                  "Next.js & TS",
                  "PHP Laravel",
                  "PostgreSQL",
                  "Docker & AWS",
                ].map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </motion.div>

              {/* Resume CTA + social links */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5"
              >
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="/556_resume.pdf"
                  download="BhoneMyatHein_Resume.pdf"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border bg-surface text-ink-soft text-sm font-medium hover:text-ink-strong hover:border-hair-2 transition-all"
                  style={{
                    borderColor: "var(--hair-2)",
                  }}
                >
                  <Download size={14} /> {"Download Resume"}
                </motion.a>
                <div className="flex items-center gap-4">
                  {[
                    {
                      href: PROFILE.github,
                      icon: <Github size={14} />,
                      label: "GitHub",
                    },
                    {
                      href: PROFILE.gitlab,
                      icon: <GitLabIcon size={14} />,
                      label: "GitLab",
                    },
                    {
                      href: `mailto:${PROFILE.email}`,
                      icon: <Mail size={14} />,
                      label: "Email",
                    },
                  ].map((s) => (
                    <motion.a
                      key={s.label}
                      whileHover={{ y: -2 }}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-ink-dim hover:text-ink-soft transition-colors"
                    >
                      {s.icon}
                      <span>{s.label}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT — framed portrait card */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <ProfileCard />
          </div>
        </div>

        {/* scroll hint */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.45 }}
          whileHover={{ y: 2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => scrollTo("about")}
          className="mt-8 mx-auto lg:mx-0 flex items-center gap-2 text-xs text-ink-dim hover:text-ink-soft transition-colors font-mono group"
        >
          <motion.span
            animate={{ y: [0, 4, 0], opacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex items-center"
            style={{ color: A }}
          >
            <ChevronDown size={14} />
          </motion.span>
          <motion.span
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {"scroll to explore"}
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}

function ProfileCard() {
  const [tick, setTick] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setTick((b) => !b), 540);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay: 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full max-w-[280px] sm:max-w-[310px] lg:max-w-[325px]"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="rounded-2xl border overflow-hidden shadow-2xl"
          style={{
            borderColor: tintLine(A),
            background: "var(--surface)",
          }}
        >
          {/* photo */}
          <div className="relative w-full aspect-[4/4.2] bg-surface-3 overflow-hidden">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, var(--surface) 0%, transparent 45%)",
              }}
            />
            {/* online dot */}
            <div
              className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-sm"
              style={{
                background: "var(--scrim)",
                border: "1px solid var(--hair)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "#10B981",
                  opacity: tick ? 1 : 0.3,
                  transition: "opacity 0.15s",
                }}
              />
              <span className="text-[10px] font-mono text-ink-mute">
                {"online"}
              </span>
            </div>
          </div>

          {/* identity + location + current focus */}
          <div className="px-5 pt-1 pb-7 -mt-2">
            <h2
              className="text-ink-strong font-bold leading-tight mb-1.5"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
              }}
            >
              {PROFILE.name}
            </h2>
            <p className="flex items-center gap-1.5 font-mono text-[11px] text-ink-dim mb-5">
              <MapPin size={11} style={{ color: A }} />
              {PROFILE.location}
            </p>

            <div className="pt-4 pb-1 border-t border-hair flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-ink-faint uppercase tracking-wider shrink-0">
                Local Time
              </span>
              <span className="text-ink-dim">
                <LocalTime />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Published Apps & Websites Showcase ───────────────────────────────────────

function PublishedShowcase() {
  const published = PROJECTS.filter(
    (p) => p.apkPure || p.live || p.status.toLowerCase().includes("live"),
  );

  return (
    <div
      className="rounded-2xl border border-hair bg-surface overflow-hidden"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div
        className="h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${A}, #10B981, transparent)`,
        }}
      />

      <div className="p-5 border-b border-hair flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-faint">
            Shipped &amp; Live
          </p>
          <p className="text-sm font-bold text-ink-strong mt-0.5">
            Published Apps &amp; Websites
          </p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-full border shrink-0"
          style={{
            borderColor: tintLine("#10B981"),
            background: tintBg("#10B981"),
            color: tintText("#10B981"),
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          APKPure · Web
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-2.5">
        {published.map((p) => {
          const href = p.apkPure ?? p.live;
          const shortTitle = p.title.replace(/\s*[—–-].*$/, "");
          const subLabel = p.apkPure
            ? p.releaseMeta ?? "APKPure · Android"
            : p.live
              ? p.live.replace(/^https?:\/\//, "")
              : "Web (Vercel + Neon) · Android (APKPure)";

          return (
            <div
              key={p.title}
              className="flex items-center gap-3.5 p-3 rounded-xl border border-hair bg-surface-2 hover:border-hair-2 transition-colors group"
            >
              <ProjectIcon project={p} size={46} />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-xs sm:text-sm font-semibold text-ink-strong truncate">
                    {shortTitle}
                  </p>
                  <span
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded-full border shrink-0"
                    style={{
                      borderColor: tintLine(p.accent),
                      background: tintBg(p.accent),
                      color: tintText(p.accent),
                    }}
                  >
                    {p.apkPure ? "APKPure" : p.live ? "Live Web" : "Live"}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-ink-dim truncate mt-0.5">
                  {subLabel}
                </p>
              </div>

              {href ? (
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${shortTitle}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-hair bg-surface text-[11px] font-mono text-ink-dim hover:text-ink-strong hover:border-hair-2 transition-colors shrink-0"
                >
                  {p.apkPure ? <Smartphone size={12} /> : <Globe size={12} />}
                  <span className="hidden xs:inline">
                    {p.apkPure ? "APK" : "Visit"}
                  </span>
                  <ArrowUpRight size={11} />
                </motion.a>
              ) : (
                <span className="text-[10px] font-mono text-ink-faint shrink-0 px-2">
                  2026
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-5 pb-4 pt-1 flex items-center justify-between text-[10px] font-mono text-ink-faint">
        <span>{published.filter((p) => p.apkPure).length} APKPure releases · {published.filter((p) => p.live || p.status.includes("Live Web")).length} web platforms</span>
        <span>{published.length} shipped</span>
      </div>
    </div>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="py-14 md:py-20">
      <HR />
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
        <SectionLabel
          index={"01 — About"}
          title={"Who I am"}
          sub={"Building reliable software across Web, Android, and cloud infrastructure."}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {/* Editorial bio card */}
            <FadeUp>
              <div className="rounded-2xl border border-hair bg-surface p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hair">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-faint">
                    Background &amp; Focus
                  </span>
                  <span
                    className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: tintLine(A),
                      background: tintBg(A),
                      color: tintText(A),
                    }}
                  >
                    B.C.S.C. · UCS Meiktila (Jan 2026)
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-ink-soft leading-relaxed">
                  I&apos;m a <span className="font-semibold text-ink-strong">{PROFILE.role}</span> specializing in full-stack web and mobile development. I work with Flutter, React Native, Next.js, Laravel, and PostgreSQL.
                </p>
                <p className="text-sm text-ink-mute leading-relaxed">
                  I build offline point-of-sale systems, enterprise Android apps, and social media tools at{" "}
                  <span className="font-medium text-ink-soft">FutureHub Myanmar</span>{" "}
                  and run{" "}
                  <span className="font-medium text-ink-soft">Blessing Dot Else</span>, a 24/7 digital top-up platform for web and Android.
                </p>
              </div>
            </FadeUp>

            {/* 3-pillar bento grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ABOUT_PILLARS.map((p, i) => (
                <FadeUp key={p.eyebrow} delay={0.08 + i * 0.06}>
                  <div className="rounded-2xl border border-hair bg-surface p-4 h-full flex flex-col">
                    <span
                      className="text-[10px] font-mono uppercase tracking-wider mb-1.5"
                      style={{ color: tintText(p.accent) }}
                    >
                      {p.eyebrow}
                    </span>
                    <p
                      className="font-bold text-ink-strong mb-2 leading-snug"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.2rem",
                      }}
                    >
                      {p.title}
                    </p>
                    <p className="text-xs text-ink-dim leading-relaxed mt-auto">
                      {p.detail}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* AI workflow bar */}
            <FadeUp delay={0.25}>
              <div className="p-4 sm:p-5 rounded-2xl border border-hair bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p
                    className="text-[10px] font-mono tracking-widest uppercase mb-0.5"
                    style={{ color: "var(--accent-dim)" }}
                  >
                    AI-Assisted Workflow
                  </p>
                  <p className="text-xs text-ink-dim">
                    Accelerates iteration — every line reviewed &amp; verified before shipping.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {AI_TOOLS.map((t) => (
                    <Pill key={t} color={A2}>
                      {t}
                    </Pill>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          <FadeUp className="lg:col-span-5 lg:sticky lg:top-24 self-start w-full" delay={0.15}>
            <PublishedShowcase />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

// ─── Experience ───────────────────────────────────────────────────────────────

function ExperienceSection() {
  return (
    <section id="experience" className="py-14 md:py-20">
      <HR />
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
        <SectionLabel
          index={"02 — Experience"}
          title={"Where I've worked"}
          sub={"Full-stack venture building, production mobile engineering, and enterprise delivery."}
        />

        <div className="space-y-5">
          {EXPERIENCE.map((exp, ei) => (
            <FadeUp key={exp.company} delay={ei * 0.1}>
              <div className="rounded-xl border border-hair bg-surface overflow-hidden">
                {/* header bar */}
                <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-hair">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: tintBg(exp.accent), border: `1px solid ${tintLine(exp.accent)}` }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={exp.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="7" width="20" height="14" rx="2" />
                        <path d="M16 3H8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">{exp.company}</p>
                      <p className="text-xs font-mono" style={{ color: tintText(exp.accent) }}>{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                    <span className="text-xs font-mono text-ink-dim">{exp.period}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                      style={{ background: tintBg(exp.accent), color: tintTextSoft(exp.accent), border: `1px solid ${tintLine(exp.accent)}` }}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* body */}
                <div className="px-6 py-5">
                  <p className="text-xs text-ink-dim leading-relaxed mb-5">{exp.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exp.highlights.map((h, hi) => (
                      <SlideIn key={h.app} delay={hi * 0.08}>
                        <div className="rounded-lg border border-hair bg-elevate p-4 hover:border-hair-2 hover:bg-elevate transition-all duration-200">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: exp.accent }} />
                            <p className="text-xs font-semibold text-ink-soft">{h.app}</p>
                          </div>
                          <p className="text-xs text-ink-dim leading-relaxed mb-3">{h.detail}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {h.tags.map((t) => <Pill key={t} color={exp.accent}>{t}</Pill>)}
                          </div>
                        </div>
                      </SlideIn>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Neon board ─────────────────────────────────────────────────────────────

/** Brand colours — a neon tube reads as the language it names. */
const OTHER_TECH: { name: string; neon: string }[] = [
  { name: "Flutter & Dart", neon: "#02569B" },
  { name: "React Native", neon: "#0284C7" },
  { name: "Next.js", neon: "#18181B" },
  { name: "TypeScript", neon: "#3178C6" },
  { name: "PHP / Laravel", neon: "#FF2D20" },
  { name: "PostgreSQL", neon: "#336791" },
  { name: "MySQL", neon: "#4479A1" },
  { name: "Prisma ORM", neon: "#2D3748" },
  { name: "Vercel", neon: "#A855F7" },
  { name: "AWS EC2", neon: "#FF9900" },
  { name: "Docker", neon: "#2496ED" },
  { name: "Java", neon: "#F89820" },
  { name: "Kotlin", neon: "#A97BFF" },
  { name: "Swift", neon: "#F05138" },
  { name: "Python", neon: "#4B8BBE" },
];

function NeonBoard() {
  return (
    <FadeUp delay={0.35}>
      <div className="mt-4 rounded-xl overflow-hidden neon-board">
        <div className="px-5 pt-5 pb-1 flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "#4ADE80",
              boxShadow: "0 0 8px #4ADE80",
            }}
          />
          <p className="neon-label text-[10px] font-mono tracking-widest uppercase text-ink-dim">
            {"Also worked with"}
          </p>
        </div>

        {/* Full-bleed marquee: the row spans the whole card edge to edge and
            scrolls continuously. The list is rendered twice; the second copy
            is what the first scrolls into and is hidden from screen readers. */}
        <div className="neon-mask">
          <div className="neon-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex items-center gap-3 pr-3"
                aria-hidden={copy === 1 || undefined}
              >
                {OTHER_TECH.map((t) => (
                  <span
                    key={t.name}
                    className="neon-item shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-mono tracking-wide"
                    style={{ "--neon": t.neon } as React.CSSProperties}
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeUp>
  );
}

function SkillsSection() {

  return (
    <section id="skills" className="py-14 md:py-20">
      <HR />
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
        <SectionLabel
          index={"03 — Skills"}
          title={"What I know"}
          sub={"I pick the right tool for each project — not just the familiar one."}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((group, i) => (
            <FadeUp key={group.title} delay={i * 0.07}>
              <SkillCard group={group} />
            </FadeUp>
          ))}
        </div>

        {/* arch strip */}
        <FadeUp delay={0.3}>
          <div className="mt-4 p-5 rounded-xl bg-surface border border-hair">
            <p className="text-[10px] font-mono tracking-widest uppercase mb-4 text-ink-faint">
              {"Architecture patterns"}
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "MVC",
                "MVP",
                "MVVM",
                "Clean Architecture",
                "Feature-first",
                "Layer-first",
              ].map((a) => (
                <motion.div
                  key={a}
                  whileHover={{ scale: 1.04 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-hair text-xs text-ink-dim font-mono bg-elevate cursor-default"
                >
                  <Star
                    size={9}
                    style={{ color: "var(--accent-dim)" }}
                    className="shrink-0"
                  />{" "}
                  {a}
                </motion.div>
              ))}
            </div>
          </div>
        </FadeUp>

        <NeonBoard />
      </div>
    </section>
  );
}

function SkillCard({
  group,
}: {
  group: (typeof SKILLS)[number];
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-xl border border-hair hover:border-hair-2 bg-surface p-5 h-full transition-colors duration-200"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{
            background: tintBg(group.color),
            border: `1px solid ${tintLine(group.color)}`,
          }}
        >
          <span style={{ color: tintTextSoft(group.color) }}>
            {group.icon}
          </span>
        </div>
        <p className="text-xs font-semibold text-ink-mute">
          {group.title}
        </p>
      </div>
      <ul className="space-y-2">
        {group.items.map((item) => (
          <li
            key={item.name}
            className="flex items-start justify-between gap-2"
          >
            <div className="flex items-center gap-2 text-xs text-ink-dim">
              <span
                className="w-1 h-1 rounded-full shrink-0 mt-[5px]"
                style={{ background: tintFill(group.color) }}
              />
              {item.name}
            </div>
            {item.note && (
              <span className="text-[9px] font-mono text-ink-faint shrink-0 text-right">
                {item.note}
              </span>
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

/*
 * Filter groups rather than raw tech strings: a chip per library would give
 * fifteen chips, several matching a single project. Each group collects the
 * tech names that answer the same question a visitor is actually asking —
 * "has he done offline storage?", "has he touched Firebase?".
 */
const PROJECT_FILTERS: { label: string; tech: string[] }[] = [
  { label: "Published & Live", tech: ["APKPure", "Firebase Hosting", "Web / PWA", "Vercel"] },
  { label: "Full-Stack Web", tech: ["Next.js", "TypeScript", "Laravel", "PHP / MySQL", "PostgreSQL", "Prisma ORM", "Web / PWA"] },
  { label: "Mobile & Flutter", tech: ["Flutter", "Dart", "React Native"] },
  { label: "Offline-first", tech: ["Isar", "Sqflite", "Offline-First"] },
  { label: "IoT & AI", tech: ["ESP32 / IoT", "Gemini AI", "Blynk API"] },
  { label: "Games & Logic", tech: ["OOP Game Engine", "Custom Animations"] },
  { label: "REST API", tech: ["Dio", "Retrofit", "REST API", "Laravel"] },
  {
    label: "Firebase",
    tech: ["Firebase", "Firestore", "Firebase Auth", "Firebase Hosting"],
  },
];

const ALL = "All";

function ProjectsSection() {
  const [active, setActive] = useState(ALL);
  const [open, setOpen] = useState<Project | null>(null);

  // Count once per filter so a chip can show its tally and a group that
  // matches nothing never renders.
  const chips = PROJECT_FILTERS.map((f) => ({
    ...f,
    count: PROJECTS.filter((p) =>
      p.tech.some((t) => f.tech.includes(t)),
    ).length,
  })).filter((f) => f.count > 0);

  const shown =
    active === ALL
      ? PROJECTS
      : PROJECTS.filter((p) =>
        p.tech.some((t) =>
          PROJECT_FILTERS.find(
            (f) => f.label === active,
          )!.tech.includes(t),
        ),
      );

  const featured = shown.filter((p) => p.featured);
  const others = shown.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-14 md:py-20">
      <HR />
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
        <SectionLabel
          index={"04 — Projects"}
          title={"What I've built"}
          sub={"Real projects with real functionality — still building."}
        />

        {/* filter chips */}
        <FadeUp className="mb-6">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by technology"
          >
            <FilterChip
              label={ALL}
              count={PROJECTS.length}
              active={active === ALL}
              onClick={() => setActive(ALL)}
            />
            {chips.map((f) => (
              <FilterChip
                key={f.label}
                label={f.label}
                count={f.count}
                active={active === f.label}
                onClick={() => setActive(f.label)}
              />
            ))}
          </div>
        </FadeUp>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"
        >
          <AnimatePresence mode="popLayout">
            {featured.map((p) => (
              <CardShell key={p.title}>
                <ProjectCardLarge project={p} onOpen={() => setOpen(p)} />
              </CardShell>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"
        >
          <AnimatePresence mode="popLayout">
            {others.map((p) => (
              <CardShell key={p.title}>
                <ProjectCardSmall project={p} onOpen={() => setOpen(p)} />
              </CardShell>
            ))}
          </AnimatePresence>
        </motion.div>

        <FadeUp>
          <div className="flex items-center justify-between p-4 rounded-xl border border-dashed border-hair">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-ink-faint">
                <Github size={14} />
                <GitLabIcon size={14} />
              </div>
              <p className="text-sm text-ink-dim">
                {"More repos and experiments on GitHub & GitLab"}
              </p>
            </div>
            <motion.a
              whileHover={{ x: 3 }}
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono transition-colors"
              style={{ color: "var(--accent-soft)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = A)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--accent-soft)")
              }
            >
              {"View all"} <ArrowRight size={11} />
            </motion.a>
          </div>
        </FadeUp>
      </div>

      <AnimatePresence>
        {open && (
          <ProjectDetails project={open} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/** One card's entry/exit wrapper — `layout` keeps the re-flow continuous. */
function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function FilterChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="flex items-center gap-1.5 text-[11px] font-mono px-3 py-1.5 rounded-full border transition-colors duration-200"
      style={{
        borderColor: active ? tintLine(A) : "var(--hair)",
        background: active ? tintBg(A) : "transparent",
        color: active ? tintText(A) : "var(--ink-dim)",
      }}
    >
      {label}
      <span
        className="text-[9px]"
        style={{ color: active ? tintText(A) : "var(--ink-faint)" }}
      >
        {count}
      </span>
    </button>
  );
}

type CardProps = { project: Project; onOpen: () => void };

/** Two-letter monogram for projects that ship no icon ("Data Explorer" → DE). */
const monogram = (title: string) =>
  title
    .replace(/[—–-].*$/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

/**
 * A project's app icon. Missing files (or projects without one) render an
 * accent-tinted monogram tile so every card has an image of its own.
 */
function ProjectIcon({
  project,
  size,
  className = "",
}: {
  project: Project;
  size: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [project.icon]);
  const radius = Math.round(size * 0.22);
  if (!project.icon || failed) {
    return (
      <div
        className={`flex items-center justify-center font-bold shrink-0 ${className}`}
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          fontFamily: "var(--font-display)",
          fontSize: size * 0.4,
          letterSpacing: "0.02em",
          color: "#fff",
          background: `linear-gradient(135deg, ${project.accent}, color-mix(in srgb, ${project.accent} 60%, #000))`,
          boxShadow: `0 8px 24px -8px ${project.accent}`,
        }}
        aria-hidden
      >
        {monogram(project.title)}
      </div>
    );
  }
  return (
    <img
      src={project.icon}
      alt={`${project.title} app icon`}
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className={`shrink-0 object-cover ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        boxShadow: `0 8px 24px -8px ${project.accent}`,
      }}
    />
  );
}

/** A gallery screenshot; a missing file collapses to a soft placeholder. */
function Screenshot({
  src,
  alt,
  accent,
  className = "",
}: {
  src: string;
  alt: string;
  accent: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center text-[10px] font-mono ${className}`}
        style={{
          background: `linear-gradient(135deg, ${tintBg(accent)}, var(--surface))`,
          color: tintTextSoft(accent),
        }}
      >
        screenshot missing
      </div>
    );
  }
  const fitClass = className.includes("object-")
    ? ""
    : "object-cover object-top";
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${fitClass} ${className}`}
    />
  );
}

function CardActions({
  project,
  onOpen,
  size,
}: CardProps & { size: number }) {
  return (
    <div className="flex items-center gap-2">
      {project.apkPure && (
        <motion.a
          whileHover={{ scale: 1.15 }}
          href={project.apkPure}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on APKPure`}
          onClick={(e) => e.stopPropagation()}
          className="text-emerald-500 hover:text-emerald-400 transition-colors"
          title="Download on APKPure"
        >
          <Smartphone size={size} />
        </motion.a>
      )}
      {project.live && (
        <motion.a
          whileHover={{ scale: 1.15 }}
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} Live Demo`}
          onClick={(e) => e.stopPropagation()}
          className="text-indigo-400 hover:text-indigo-300 transition-colors"
          title="Live Web Demo"
        >
          <Globe size={size} />
        </motion.a>
      )}
      <motion.a
        whileHover={{ scale: 1.15 }}
        href={project.repo ?? PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} on ${project.repo?.includes("gitlab") ? "GitLab" : "GitHub"}`}
        onClick={(e) => e.stopPropagation()}
        className="text-ink-faint hover:text-ink-mute transition-colors"
        title={project.repo?.includes("gitlab") ? "GitLab Repository" : "GitHub Repository"}
      >
        {project.repo?.includes("gitlab") ? (
          <Gitlab size={size} />
        ) : (
          <Github size={size} />
        )}
      </motion.a>
      <motion.button
        type="button"
        whileHover={{ scale: 1.15 }}
        aria-label={`View ${project.title} details`}
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="text-ink-faint transition-colors"
        onMouseEnter={(e) => (e.currentTarget.style.color = project.accent)}
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = "var(--ink-faint)")
        }
      >
        <ExternalLink size={size} />
      </motion.button>
    </div>
  );
}

/** Keyboard affordance shared by both clickable cards. */
const openOnKey =
  (onOpen: () => void) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

function ProjectCardLarge({ project, onOpen }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={openOnKey(onOpen)}
      className="rounded-xl border border-hair bg-surface overflow-hidden h-full transition-colors duration-200 hover:border-hair-2 cursor-pointer"
    >
      <div
        className="h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${project.accent}, transparent)`,
        }}
      />
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <ProjectIcon project={project} size={56} />
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <p
                  className="text-[10px] font-mono"
                  style={{ color: tintText(project.accent) }}
                >
                  {project.tag}
                </p>
                {project.apkPure && (
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono border"
                    style={{
                      borderColor: "rgba(16, 185, 129, 0.4)",
                      background: "rgba(16, 185, 129, 0.12)",
                      color: "#10B981",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {"Live on APKPure"}
                  </span>
                )}
                {project.live && !project.apkPure && (
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono border"
                    style={{
                      borderColor: "rgba(124, 58, 237, 0.4)",
                      background: "rgba(124, 58, 237, 0.12)",
                      color: "#A78BFA",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                    {"Live Web App"}
                  </span>
                )}
              </div>
              <h3
                className="font-bold text-ink"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                }}
              >
                {project.title}
              </h3>
            </div>
          </div>
          <CardActions project={project} onOpen={onOpen} size={14} />
        </div>
        <p className="text-xs text-ink-dim leading-relaxed mb-5">
          {project.description}
        </p>
        <div className="grid grid-cols-2 gap-1.5 mb-5">
          {project.highlights.map((h) => (
            <div
              key={h}
              className="flex items-center gap-1.5 text-[11px] text-ink-dim font-mono"
            >
              <span
                className="w-1 h-1 rounded-full shrink-0"
                style={{ background: tintFill(project.accent) }}
              />{" "}
              {h}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-hair mt-auto">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <Pill key={t} color={project.accent}>
                {t}
              </Pill>
            ))}
          </div>
          <span className="text-[10px] font-mono text-ink-faint">
            {project.year}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCardSmall({ project, onOpen }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={openOnKey(onOpen)}
      className="rounded-xl border border-hair bg-surface p-5 hover:border-hair-2 transition-colors duration-200 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <ProjectIcon project={project} size={44} />
          <div>
            <p
              className="text-[10px] font-mono mb-1.5"
              style={{ color: tintTextSoft(project.accent) }}
            >
              {project.tag}
            </p>
            <h3
              className="font-bold text-ink-soft"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
              }}
            >
              {project.title}
            </h3>
          </div>
        </div>
        <CardActions project={project} onOpen={onOpen} size={13} />
      </div>
      <p className="text-xs text-ink-dim leading-relaxed mb-4">
        {project.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((t) => (
            <Pill key={t} color={project.accent}>
              {t}
            </Pill>
          ))}
        </div>
        <span className="text-[10px] font-mono text-ink-faint">
          {project.status}
        </span>
      </div>
    </motion.div>
  );
}

/** Full details in a modal: icon + screenshot gallery on the left, write-up on the right. */
function ProjectDetails({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const images = project.images ?? [];
  const total = images.length;
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  // Escape / arrows drive the modal; page scroll is locked while it is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (total > 1 && e.key === "ArrowLeft") prev();
      if (total > 1 && e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 backdrop-blur-xs"
      style={{ background: "rgba(28, 22, 34, 0.42)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-hair bg-surface"
      >
        <div
          className="h-[3px]"
          style={{
            background: `linear-gradient(90deg, ${project.accent}, transparent)`,
          }}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full border border-hair bg-surface flex items-center justify-center text-ink-faint hover:text-ink transition-colors"
        >
          <X size={14} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* media */}
          <div className="p-5 md:p-6 md:border-r border-hair flex flex-col items-center">
            <div
              className="w-full rounded-xl border border-hair flex flex-col items-center justify-center gap-4 py-8 px-5"
              style={{
                background: `radial-gradient(120% 90% at 50% 0%, ${tintBg(project.accent)}, var(--canvas))`,
              }}
            >
              <ProjectIcon project={project} size={112} />
              <div className="text-center">
                <p
                  className="font-bold text-ink"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.1rem",
                  }}
                >
                  {project.title.replace(/\s*[—–-].*$/, "")}
                </p>
                <p className="text-[10px] font-mono text-ink-faint mt-1">
                  {project.tag}
                </p>
              </div>
            </div>

            {total > 0 && (
              <div className="w-full mt-4">
                <div className="relative rounded-xl overflow-hidden border border-hair aspect-[9/16] max-h-[52vh] mx-auto bg-canvas flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={images[idx]}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.18 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Screenshot
                        src={images[idx]}
                        alt={`${project.title} screenshot ${idx + 1} of ${total}`}
                        accent={project.accent}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  </AnimatePresence>
                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous screenshot"
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-hair bg-surface flex items-center justify-center text-ink-dim hover:text-ink transition-colors"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        aria-label="Next screenshot"
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-hair bg-surface flex items-center justify-center text-ink-dim hover:text-ink transition-colors"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </>
                  )}
                </div>
                {total > 1 && (
                  <div className="flex justify-center gap-2 mt-3">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setIdx(i)}
                        aria-label={`Screenshot ${i + 1}`}
                        aria-current={i === idx}
                        className="w-12 aspect-[9/16] rounded-md overflow-hidden border transition-all flex items-center justify-center bg-canvas"
                        style={{
                          borderColor:
                            i === idx ? project.accent : "var(--hair)",
                          opacity: i === idx ? 1 : 0.55,
                        }}
                      >
                        <Screenshot
                          src={src}
                          alt=""
                          accent={project.accent}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* details */}
          <div className="p-5 md:p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <p
                className="text-[10px] font-mono"
                style={{ color: tintText(project.accent) }}
              >
                {project.tag}
              </p>
              {project.apkPure && (
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono border"
                  style={{
                    borderColor: "rgba(16, 185, 129, 0.4)",
                    background: "rgba(16, 185, 129, 0.12)",
                    color: "#10B981",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {"Live on APKPure"}
                </span>
              )}
              {project.live && !project.apkPure && (
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono border"
                  style={{
                    borderColor: "rgba(124, 58, 237, 0.4)",
                    background: "rgba(124, 58, 237, 0.12)",
                    color: "#A78BFA",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                  {"Live Web App"}
                </span>
              )}
            </div>
            <h3
              className="font-bold text-ink mb-3 pr-8"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.8rem",
                lineHeight: 1.1,
              }}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-3 text-[10px] font-mono text-ink-faint mb-5 flex-wrap">
              <span>{project.year}</span>
              <span className="w-1 h-1 rounded-full bg-current" />
              <span>{project.status}</span>
              {project.apkPure && (
                <>
                  <span className="w-1 h-1 rounded-full bg-current" />
                  <span className="text-emerald-500 font-medium">
                    {project.releaseMeta ?? "v1.0.0 · Android 7.0+"}
                  </span>
                </>
              )}
              {project.live && (
                <>
                  <span className="w-1 h-1 rounded-full bg-current" />
                  <span className="text-violet-400 font-medium">
                    {"Live on Firebase Hosting"}
                  </span>
                </>
              )}
            </div>

            {project.apkPure && (
              <div
                className="mb-5 p-3.5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                style={{
                  borderColor: "rgba(16, 185, 129, 0.35)",
                  background: "rgba(16, 185, 129, 0.08)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Smartphone size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-ink">Official APKPure Release</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Partner Developer
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-ink-dim">
                      {project.packageName && (
                        <>Package: <span className="text-ink font-medium">{project.packageName}</span> · </>
                      )}
                      {project.releaseMeta ?? "Verified Release"}
                    </p>
                  </div>
                </div>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={project.apkPure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-sm shrink-0"
                >
                  <Download size={12} />
                  {"Download APK"}
                  <ArrowUpRight size={10} />
                </motion.a>
              </div>
            )}

            <p className="text-sm text-ink-dim leading-relaxed mb-6">
              {project.description}
            </p>

            <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-faint mb-3">
              {"Highlights"}
            </p>
            <ul className="space-y-2 mb-6">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-xs text-ink-dim font-mono"
                >
                  <span
                    className="mt-[6px] w-1 h-1 rounded-full shrink-0"
                    style={{ background: tintFill(project.accent) }}
                  />
                  {h}
                </li>
              ))}
            </ul>

            <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-faint mb-3">
              {"Tech stack"}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tech.map((t) => (
                <Pill key={t} color={project.accent}>
                  {t}
                </Pill>
              ))}
            </div>

            <div className="mt-auto pt-5 border-t border-hair flex flex-wrap gap-3">
              {project.apkPure && (
                <motion.a
                  whileHover={{ y: -2 }}
                  href={project.apkPure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono px-4 py-2 rounded-full border transition-colors font-semibold"
                  style={{
                    borderColor: "rgba(16, 185, 129, 0.5)",
                    background: "rgba(16, 185, 129, 0.15)",
                    color: "#10B981",
                  }}
                >
                  <Download size={13} /> {"Download APK"}
                  <ArrowUpRight size={11} />
                </motion.a>
              )}
              {project.live && (
                <motion.a
                  whileHover={{ y: -2 }}
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono px-4 py-2 rounded-full border transition-colors font-semibold"
                  style={{
                    borderColor: "rgba(124, 58, 237, 0.5)",
                    background: "rgba(124, 58, 237, 0.15)",
                    color: "#A78BFA",
                  }}
                >
                  <Globe size={13} /> {"Live Demo"}
                  <ArrowUpRight size={11} />
                </motion.a>
              )}
              {project.repo && (
                <motion.a
                  whileHover={{ y: -2 }}
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono px-4 py-2 rounded-full border transition-colors"
                  style={{
                    borderColor: tintLine(project.accent),
                    background: tintBg(project.accent),
                    color: tintText(project.accent),
                  }}
                >
                  {project.repo.includes("gitlab") ? (
                    <Gitlab size={13} />
                  ) : (
                    <Github size={13} />
                  )}{" "}
                  {project.repo.includes("gitlab") ? "View on GitLab" : "View source"}
                  <ArrowUpRight size={11} />
                </motion.a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center text-xs font-mono px-4 py-2 rounded-full border border-hair text-ink-dim hover:text-ink transition-colors"
              >
                {"Close"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

// ─── Credentials ──────────────────────────────────────────────────────────────

function CredentialsSection() {
  return (
    <section id="credentials" className="py-14 md:py-20">
      <HR />
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
        <SectionLabel
          index={"05 — Credentials"}
          title={"Education & Languages"}
          sub={"Academic background and language proficiency."}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Education */}
          <FadeUp className="lg:col-span-1">
            <div className="rounded-xl border border-hair bg-surface p-6 h-full">
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{
                    background: tintBg(A),
                    border: `1px solid ${tintLine(A)}`,
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={A}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-ink-mute">
                  {"Education"}
                </p>
              </div>
              {EDUCATION.map((e, i) => (
                <div key={e.school} className={i > 0 ? "mt-5" : ""}>
                  {e.degree && (
                    <p className="text-sm font-semibold text-ink-soft leading-snug mb-1">
                      {e.degree}
                    </p>
                  )}
                  <p className="text-xs text-ink-dim mb-4">
                    {e.school}
                  </p>
                  <div className="space-y-2">
                    {[
                      {
                        label: "Study Period",
                        value: e.period && e.period,
                      },
                      {
                        label: "Graduated",
                        value: e.graduated && e.graduated,
                      },
                    ]
                      .filter((row) => row.value)
                      .map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-ink-dim uppercase tracking-wider">
                            {row.label}
                          </span>
                          <span
                            className="text-xs font-mono"
                            style={{ color: "var(--accent-soft)" }}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                  </div>
                  {e.focus && (
                    <p className="mt-3 text-xs text-ink-dim leading-relaxed">
                      {e.focus}
                    </p>
                  )}
                  {e.thesis && (
                    <div className="mt-5 pt-4 border-t border-hair">
                      <p className="text-[10px] font-mono text-ink-faint uppercase tracking-wider mb-1">
                        {"Capstone Thesis"}
                      </p>
                      <p className="text-xs text-ink-dim leading-relaxed">
                        {e.thesis}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Languages */}
          <FadeUp delay={0.1} className="lg:col-span-1">
            <div className="rounded-xl border border-hair bg-surface p-6 h-full">
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{
                    background: tintBg("#06B6D4"),
                    border: `1px solid ${tintLine("#06B6D4")}`,
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-ink-mute">
                  {"Languages"}
                </p>
              </div>
              <div className="space-y-6">
                {LANGUAGES.map((l, i) => (
                  <FadeUp key={l.lang} delay={0.15 + i * 0.1}>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-sm text-ink-soft font-medium">
                          {l.lang}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-ink-dim">
                            {l.level}
                          </span>
                          <span
                            className="text-[10px] font-mono font-semibold"
                            style={{ color: i === 0 ? A : "#06B6D4" }}
                          >
                            {l.pct}%
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 rounded-full bg-elevate overflow-hidden">
                        <ProgressBar
                          pct={l.pct}
                          color={i === 0 ? A : "#06B6D4"}
                        />
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function ProgressBar({
  pct,
  color,
}: {
  pct: number;
  color: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ width: 0 }}
      animate={inView ? { width: `${pct}%` } : {}}
      transition={{
        duration: 0.9,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full rounded-full"
      style={{
        background: `linear-gradient(90deg, color-mix(in srgb, ${color} 56%, transparent), ${color})`,
      }}
    />
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contact" className="py-14 md:py-20">
      <HR />
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
        <SectionLabel
          index={"06 — Contact"}
          title={"Get in touch"}
          sub={"Open to senior full-stack and mobile roles, collaborations, and interesting projects."}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: <Mail size={14} />,
              label: "Email",
              value: PROFILE.email,
              href: `mailto:${PROFILE.email}`,
              color: A,
            },
            {
              icon: <Phone size={14} />,
              label: "Viber",
              value: "+95 9 775 386 728",
              href: `viber://chat?number=${encodeURIComponent(PROFILE.viber)}`,
              color: "#7360F2",
            },
            {
              icon: <Github size={14} />,
              label: "GitHub",
              value: "github.com/BMH999",
              href: PROFILE.github,
              color: A2,
            },
            {
              icon: <GitLabIcon size={14} />,
              label: "GitLab",
              value: "gitlab.com/BMH999",
              href: PROFILE.gitlab,
              color: "#FC6D26",
            },
          ].map((c) => (
            <FadeUp key={c.label}>
              <motion.a
                whileHover={{ y: -2 }}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-hair bg-surface hover:border-hair-2 transition-colors group h-full"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: tintBg(c.color),
                    border: `1px solid ${tintLine(c.color)}`,
                  }}
                >
                  <span style={{ color: tintTextSoft(c.color) }}>
                    {c.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono tracking-widest uppercase text-ink-faint">
                    {c.label}
                  </p>
                  <p className="text-xs text-ink-mute truncate">
                    {c.value}
                  </p>
                </div>
                <ArrowUpRight
                  size={12}
                  className="ml-auto shrink-0 text-ink-faint group-hover:text-ink-dim transition-colors"
                />
              </motion.a>
            </FadeUp>
          ))}

          {/* Resume download card */}
          <FadeUp delay={0.1}>
            <motion.a
              whileHover={{ y: -2 }}
              href="/556_resume.pdf"
              download="BhoneMyatHein_Resume.pdf"
              className="flex items-center gap-4 p-4 rounded-xl border border-hair bg-surface hover:border-hair-2 transition-colors group h-full"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: tintBg(A),
                  border: `1px solid ${tintLine(A)}`,
                }}
              >
                <Download
                  size={14}
                  style={{ color: "var(--accent-soft)" }}
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono tracking-widest uppercase text-ink-faint">
                  Resume
                </p>
                <p className="text-xs text-ink-mute truncate">
                  BhoneMyatHein_Resume.pdf
                </p>
              </div>
              <ArrowUpRight
                size={12}
                className="ml-auto shrink-0 text-ink-faint group-hover:text-ink-dim transition-colors"
              />
            </motion.a>
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <p className="mt-6 flex items-center gap-1.5 text-[11px] font-mono text-ink-faint px-1">
            <MapPin size={10} /> {PROFILE.location} ·
            <LocalTime />
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  return <Shell />;
}

function Shell() {
  return (
    <div
      className="min-h-screen antialiased"
      style={{
        background: BG,
        color: "var(--foreground)",
        fontFamily: "var(--font-body)",
      }}
    >
      <ScrollProgress />
      <Nav />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <CredentialsSection />
      <ContactSection />
      <BackToTop />
      <footer className="border-t border-hair py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div
              className="w-5 h-5 rounded-md flex items-center justify-center"
              style={{
                background: tintBg(A),
                border: `1px solid ${tintLine(A)}`,
              }}
            >
              <Smartphone size={10} style={{ color: A }} />
            </div>
            <p className="text-[11px] font-mono text-ink-faint">
              {PROFILE.name} · {PROFILE.role}
            </p>
          </div>
          <p
            className="text-[11px] font-mono"
            style={{ color: "var(--hair-2)" }}
          >
            {PROFILE.location} · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
