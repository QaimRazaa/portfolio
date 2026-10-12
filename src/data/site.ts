export const profile = {
  name: "Syed Qaim Raza",
  shortName: "Qaim Raza",
  role: "Flutter Developer",
  tagline: "iOS & Android · AI-Powered Production Apps",
  location: "Islamabad, Pakistan",
  email: "qaimr320@gmail.com",
  phone: "+92 304 000 1572",
  linkedin: "https://linkedin.com/in/syedqaimrazaa",
  github: "https://github.com/QaimRazaa",
  summary:
    "Most mobile apps break in the places nobody tested. I write Flutter code for the cases that don't make it into the spec — the offline states, the slow networks, the payment timeouts, the edge cases that only show up after launch.",
  about:
    "Flutter Developer with 1.5+ years of hands-on experience building cross-platform apps for Android and iOS. I own apps end-to-end: architecture, REST/Firebase integration, AI features, payment gateways, and polished animated UI. I work in Dart with Clean Architecture and MVVM, and ship to both the Play Store and the App Store.",
};

export const stats = [{ value: "1.5+", label: "Years shipping Flutter" }];

export const rotatingPhrases = [
  "AI-powered Flutter apps",
  "Clean Architecture at scale",
  "iOS & Android releases",
  "Payments & subscriptions",
];

export const marqueeItems = [
  "Flutter",
  "Dart",
  "Clean Architecture",
  "Riverpod",
  "Firebase",
  "REST APIs",
  "Stripe",
  "AI Integration",
  "iOS",
  "Android",
];

export const aboutCards = [
  {
    title: "Ships end-to-end",
    body: "Architecture, backend integration, animated UI and store deployment — I own the whole Flutter side.",
    icon: "layers" as const,
  },
  {
    title: "Built for the edge cases",
    body: "Offline states, slow networks, payment timeouts and retry logic handled before they hit production.",
    icon: "shield" as const,
  },
  {
    title: "AI-powered features",
    body: "Generative content, smart flows and subscription logic wired into real, shipped mobile apps.",
    icon: "brain" as const,
  },
  {
    title: "Teaches what he builds",
    body: "Trained a full cohort of beginners into deployable Flutter engineers over an 8-week live curriculum.",
    icon: "grad" as const,
  },
];

export const education = {
  school: "Virtual University of Pakistan",
  degree: "BS in Computer Science",
  period: "Jan 2023 — Expected 2027",
};

export const experience = [
  {
    company: "Wrapify Solutions",
    role: "Flutter Developer",
    period: "May 2026 — Present",
    mode: "Remote · Islamabad",
    points: [
      "Sole Flutter developer on Moonlight, an AI-powered manifestation & affirmation app — built end-to-end from architecture through UI.",
      "Implemented AI-driven content generation, subscription plans and secure in-app purchase flows with custom animations and micro-interactions.",
    ],
    stack: ["Flutter", "Dart", "AI Integration", "In-App Purchases"],
  },
  {
    company: "Orazone Technologies",
    role: "Flutter Developer",
    period: "Oct 2025 — May 2026",
    mode: "On-site · Islamabad",
    points: [
      "Resolved production bottlenecks — UI jank, API timeouts, state-rebuild loops — restoring smooth navigation on iOS and Android.",
      "Integrated payment gateways and third-party APIs under tight sprint deadlines without missing a release.",
      "Refactored screens into reusable widgets with Provider/Riverpod state, cutting duplicated code across the codebase.",
    ],
    stack: ["Flutter", "Firebase", "Stripe", "Riverpod", "REST APIs"],
  },
  {
    company: "Wrapify Labs",
    role: "Flutter Developer & Instructor",
    period: "Feb 2026 — Apr 2026",
    mode: "Remote (part-time)",
    points: [
      "Designed and delivered an 8-week live curriculum on Dart, Flutter, Clean Architecture, REST APIs and Git.",
      "Mentored beginners 1-on-1 through to a shipped, certified capstone app.",
    ],
    stack: ["Clean Architecture", "Teaching", "Git", "Firebase"],
  },
  {
    company: "Wrapify Solutions",
    role: "Flutter Developer Intern",
    period: "Sep 2025 — Dec 2025",
    mode: "Remote",
    points: [
      "Built a healthcare mobile app from scratch — frontend, UI/UX, REST integration and state architecture.",
      "Implemented scalable state management so new features could ship without rewriting existing screens.",
    ],
    stack: ["Flutter", "Firebase", "UI/UX", "REST APIs"],
  },
  {
    company: "Al Qaim International",
    role: "Flutter Developer Intern",
    period: "Apr 2025 — Jun 2025",
    mode: "On-site · Islamabad",
    points: [
      "Learned Flutter and Dart fundamentals — widgets, layouts, state management and REST basics — through guided practice.",
      "Debugged UI and logic-level issues to improve app stability on real production builds.",
    ],
    stack: ["Dart", "Flutter", "Android Studio", "Bug Fixing"],
  },
];

export const projects = [
  {
    title: "Moonlight",
    tag: "Product",
    image: "moonlight" as const,
    description:
      "AI manifestation app built solo — architecture, animated UI, and paid subscriptions in one product.",
    points: [
      "AI affirmation flows with custom prompts",
      "Secure in-app purchases and plans",
      "Micro-interactions throughout the UI",
    ],
    stack: ["Flutter", "AI", "IAP"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/moonlight-manifest/id6812325317", kind: "live" as const },
      { label: "GitHub", href: "https://github.com/QaimRazaa/moonlight", kind: "github" as const },
    ],
  },
  {
    title: "Sehat Ke Baat",
    tag: "Product",
    image: "sehat" as const,
    description:
      "Healthcare app for appointments, meds, labs and patient profiles — built with Firebase.",
    points: [
      "Booking, prescriptions and profiles",
      "Auth, realtime updates, offline use",
      "Reusable widgets for faster features",
    ],
    stack: ["Flutter", "Firebase", "Riverpod"],
    links: [{ label: "GitHub", href: "https://github.com/QaimRazaa/sehatalert", kind: "github" as const }],
  },
  {
    title: "Umrah App",
    tag: "Product",
    image: "umrah" as const,
    description:
      "Umrah booking app — browse packages, customize flights and pilgrims, then book visa, hotels and transfers.",
    points: [
      "Home search and Umrah package cards",
      "Package details, inclusions, reviews and pricing",
      "Customize departure, cabin class and rooms",
    ],
    stack: ["Flutter", "UI/UX", "Booking"],
    links: [{ label: "GitHub", href: "https://github.com/QaimRazaa/umrahhub", kind: "github" as const }],
  },
  {
    title: "Harmony Gym",
    tag: "Product",
    image: "harmony" as const,
    description:
      "Dark-mode fitness app for workouts, meal plans, trainers and progress tracking — from login to personal training orders.",
    points: [
      "Workout library, plans and exercise walkthroughs",
      "Calories, weight and client progress charts",
      "Meal plans, trainer packages and profiles",
    ],
    stack: ["Flutter", "Firebase", "UI/UX"],
    links: [{ label: "GitHub", href: "https://github.com/QaimRazaa", kind: "github" as const }],
  },
  {
    title: "GRIT",
    tag: "Product",
    image: "grit" as const,
    description:
      "Fitness training app to train, log and rise — athlete flows plus an admin panel for programs and exercises.",
    points: [
      "Onboarding, goals, login and Google sign-in",
      "Workout programs, sets, rest and progressive overload",
      "Admin panel to manage plans, exercises and users",
    ],
    stack: ["Flutter", "Firebase", "Admin"],
    links: [{ label: "GitHub", href: "https://github.com/QaimRazaa/grit_app", kind: "github" as const }],
  },
  {
    title: "Home Water System",
    tag: "UI Design",
    image: "water" as const,
    description:
      "Hydration tracking UI — log drinks, view history by day/week/month, and read water-wellness articles.",
    points: [
      "Custom glass, bottle and pitcher intake amounts",
      "History totals with day, week, month and year views",
      "Articles on drinking water and fasting",
    ],
    stack: ["Flutter", "UI/UX"],
    links: [{ label: "GitHub", href: "https://github.com/QaimRazaa/smart_home", kind: "github" as const }],
  },
  {
    title: "Crypto Tracker",
    tag: "Product",
    image: "crypto" as const,
    description:
      "Finance-style crypto tracker — portfolio balance, transfers, bills and weekly spend charts in a dark teal UI.",
    points: [
      "Onboarding, cards and personal balance dashboard",
      "Top up, transfer, bills and recent activity",
      "Expense vs income stats with daily charts",
    ],
    stack: ["Flutter", "REST APIs", "Charts"],
    links: [{ label: "GitHub", href: "https://github.com/QaimRazaa/crypto_trading_app", kind: "github" as const }],
  },
];

export const skillGroups = [
  {
    title: "Mobile Development",
    items: [
      "Flutter",
      "Dart",
      "OOP",
      "Clean Architecture",
      "MVVM",
      "Provider",
      "Riverpod",
      "GetX",
      "GoRouter",
      "Localization",
      "Flame Engine",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "Firebase",
      "REST APIs",
      "Dio",
      "AI Integration",
      "SQLite",
      "Hive",
      "Shared Preferences",
      "Payment Gateways",
      "Google Maps API",
      "Postman",
    ],
  },
  {
    title: "Testing & CI/CD",
    items: ["Flutter Test", "Unit Testing", "Widget Testing", "GitHub Actions", "CI/CD Concepts"],
  },
  {
    title: "Tools & Delivery",
    items: [
      "Responsive UI",
      "Animations",
      "Git & GitHub",
      "VS Code",
      "Android Studio",
      "Cursor",
      "Claude Code",
      "Swagger",
      "Play Store",
      "App Store",
    ],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
