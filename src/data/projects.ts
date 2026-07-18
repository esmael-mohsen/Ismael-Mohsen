export interface ProjectLinks {
  github?: string;
  demo?: string;
  caseStudy?: string;
}

export interface ProjectImages {
  cover: string;
  gallery: string[];
}

export interface ProjectArchitecture {
  pattern: string;
  description: string;
  structure: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: "completed" | "draft";
  type: "flutter" | "management" | "game" | "engineering-highlight";
  featured: boolean;
  priority: number;
  summary: string;
  overview: string;
  /** The problem the project set out to solve, in plain terms. */
  problem: string;
  role: string;
  stack: string[];
  features: string[];
  challenges: string;
  learnings: string;
  /** Honest, verifiable outcomes — no invented metrics. */
  outcomes: string[];
  links: ProjectLinks;
  images: ProjectImages;
  year: number;
  platforms: string[];
  visibility: "public" | "hidden";
  stats?: { label: string; value: string }[];
  architecture?: ProjectArchitecture;
}

export const projects: Project[] = [
  {
    slug: "mafmof",
    title: "Mafmof",
    subtitle: "Offline-first Arabic host-led social deduction game",
    category: "Mobile Application",
    status: "completed",
    type: "game",
    featured: true,
    priority: 1,
    summary:
      "An offline-first, single-device party game for 5–8 players with Arabic-first RTL design, seeded SQLite data, and navigation guards that keep secret roles secret.",
    overview:
      "Mafmof is an offline host-led social deduction game for local multiplayer (5–8 players). A single device is passed around the group to reveal roles, share clues, and run voting rounds. It's built with Drift/SQLite for local data and go_router guards to enforce role secrecy and session safety — no internet, no cloud latency.",
    problem:
      "Pass-and-play games leak secrets: a player can swipe back into someone else's private role screen and break the whole round. Mafmof needed to make that structurally impossible while running fully offline.",
    role: "Sole mobile architect — designed the BLoC state transitions, the database seeding on first boot, and the router guards that block illegal back-navigation.",
    stack: [
      "Flutter",
      "Dart",
      "BLoC / Cubit",
      "Drift (SQLite)",
      "go_router",
      "get_it / injectable",
      "audioplayers",
      "GitHub Actions",
    ],
    features: [
      "Arabic-first RTL layouts set in the Cairo and Amiri typefaces",
      "Structured game stages: role reveal, clue rounds, and voting",
      "go_router guards that block back-navigation to prevent role exposure",
      "Local database pre-seeded from bundled JSON assets on first launch",
      "38 automated test cases covering guards, DAOs, and state transitions",
    ],
    challenges:
      "Enforcing navigation rules so a player can never back-swipe into another player's secret reveal during pass-and-play, all while keeping the flow fast and fully offline.",
    learnings:
      "Building declarative router guards as a first-class part of the architecture, and writing repeatable, safe SQLite seeding scripts.",
    outcomes: [
      "Runs 100% offline with zero network dependencies",
      "38 automated tests kept the game-state logic verifiable through changes",
      "Role secrecy enforced at the router level, not by convention",
    ],
    links: {
      github: "https://github.com/esmael-mohsen/mafmof-offline-mystery-game",
    },
    images: {
      cover: "/images/projects/mafmof-cover.jpg",
      gallery: [],
    },
    year: 2024,
    platforms: ["Android", "iOS"],
    visibility: "public",
    stats: [
      { label: "Automated tests", value: "38" },
      { label: "Network calls", value: "0" },
      { label: "Layout", value: "RTL-native" },
    ],
    architecture: {
      pattern: "Feature-first clean architecture",
      description:
        "Split by domain feature. The gameplay feature separates data, domain, and presentation into fully decoupled layers, with dependencies resolved statically through get_it.",
      structure: `lib/
├── app/               # Routing, config & themes
├── core/              # Shared widgets, database & audio services
└── features/
    └── game/
        ├── data/         # Repositories, DTOs & seed scripts
        ├── domain/       # Entities, contracts & use cases
        └── presentation/ # Widgets, pages & BLoC state`,
    },
  },
  {
    slug: "gym-manager",
    title: "Gym Manager",
    subtitle: "Windows desktop facility management dashboard",
    category: "Desktop Application",
    status: "completed",
    type: "management",
    featured: true,
    priority: 2,
    summary:
      "A Windows desktop app for gym operations — barcode member check-in, subscriptions, attendance, and PDF invoicing — running entirely on a local SQLite database.",
    overview:
      "Gym Manager is a local Windows client for running a gym facility. It handles barcode-based member check-in, tracks attendance and subscriptions, prints PDF receipts, and runs automatic local backups. Built with Flutter desktop and Drift/SQLite over FFI for reliable local data.",
    problem:
      "A gym front desk needs instant, reliable member lookups and billing that keep working with no internet and no monthly SaaS fees — on the Windows machines they already own.",
    role: "Desktop software engineer — designed the local SQLite schema and migrations, the barcode input routing, and the PDF print layout adapters.",
    stack: [
      "Flutter Desktop",
      "Dart",
      "Drift / SQLite FFI",
      "PDF printing",
      "intl (AR/EN)",
      "BLoC / Riverpod",
    ],
    features: [
      "Barcode reader integration for instant member check-in",
      "PDF receipt generation wired to direct thermal printing",
      "Bilingual Arabic / English interface",
      "Local SQL migrations with scheduled backup routines",
    ],
    challenges:
      "Keeping SQLite FFI access reliable and non-blocking on Windows so the desk stays responsive under real front-of-house use.",
    learnings:
      "Native desktop window integration and building clean, repeatable database migration paths.",
    outcomes: [
      "Full front-desk workflow runs offline on local hardware",
      "Bilingual AR/EN interface with correct layout in both directions",
      "Direct-to-thermal PDF receipts with no external print service",
    ],
    links: {
      github: "https://github.com/esmael-mohsen",
    },
    images: {
      cover: "/images/projects/gym-manager-cover.jpg",
      gallery: [],
    },
    year: 2024,
    platforms: ["Windows"],
    visibility: "public",
    stats: [
      { label: "Platform", value: "Windows" },
      { label: "Local DB", value: "Drift FFI" },
      { label: "Locales", value: "AR / EN" },
    ],
    architecture: {
      pattern: "Layered clean architecture",
      description:
        "Decoupled layers over a Windows SQLite FFI connection, with separate concerns for print templates and hardware (barcode) input.",
      structure: `lib/
├── common/            # Themes, styles & translations
├── core/              # Windows SQLite FFI connection
├── data/              # Barcode listeners & table mappings
├── domain/            # Membership use cases & tables
└── presentation/      # Desktop grids, sidebar & charts`,
    },
  },
  {
    slug: "ecommerce-app",
    title: "E-Commerce App",
    subtitle: "Cross-platform storefront client",
    category: "Mobile Application",
    status: "completed",
    type: "flutter",
    featured: true,
    priority: 3,
    summary:
      "A cross-platform shopping client with catalog browsing, search and filters, a persistent cart, and a checkout flow wired to backend APIs.",
    overview:
      "A storefront mobile app built in Flutter: users register, browse products, filter and search, manage a cart, and move through a checkout flow backed by REST APIs. Session tokens and cart contents persist locally so nothing is lost when a session drops.",
    problem:
      "Shoppers lose trust when a flaky connection wipes their cart or logs them out mid-checkout. The client needed to stay usable and stateful through unreliable networks.",
    role: "Mobile developer — set up the state management, the REST client adapters, and the local cache that backs up cart and session data.",
    stack: [
      "Flutter",
      "Dart",
      "BLoC",
      "Firebase Auth",
      "REST client",
      "Local cache",
    ],
    features: [
      "Category grids with search and dynamic filtering",
      "Cart that persists items across app sessions",
      "REST integration pulling the catalog dynamically",
      "Login, registration, and session token persistence",
    ],
    challenges:
      "Keeping search responsive under network latency and making sure cart data survives locally when a session drops mid-flow.",
    learnings:
      "Clean data modeling with typed serializers and robust retry handling for remote requests.",
    outcomes: [
      "Cart and session survive dropped connections via local cache",
      "Typed serializers kept the API layer predictable and testable",
      "Retry handling smoothed over unreliable network conditions",
    ],
    links: {
      github: "https://github.com/esmael-mohsen",
    },
    images: {
      cover: "/images/projects/ecommerce-cover.png",
      gallery: [],
    },
    year: 2024,
    platforms: ["Android", "iOS"],
    visibility: "public",
    stats: [
      { label: "State", value: "BLoC" },
      { label: "Auth", value: "Firebase" },
      { label: "Data", value: "REST" },
    ],
    architecture: {
      pattern: "Layered clean architecture",
      description:
        "Presentation, domain, and data layers kept separate so the REST client and local cache can evolve independently of the UI.",
      structure: `lib/
├── core/              # Network client, cache & constants
├── data/              # DTOs, serializers & repositories
├── domain/            # Entities & use cases
└── presentation/      # BLoC, pages & widgets`,
    },
  },
  {
    slug: "egb-glasses-for-blind",
    title: "Electronic Glasses for the Blind",
    subtitle: "Embedded assistive hardware & serial bridge",
    category: "Systems Engineering",
    status: "completed",
    type: "engineering-highlight",
    featured: false,
    priority: 4,
    summary:
      "An embedded assistive device: ultrasonic and infrared sensors driving distance feedback, with a custom serial bridge syncing hardware events to a host interface.",
    overview:
      "Electronic Glasses for the Blind (EGB) is an embedded engineering project. Ultrasonic and infrared sensor arrays feed a microcontroller that triggers distance indicators, and a custom serial communication bridge relays those hardware events to a host dashboard. It's the secondary, low-level counterpart to the mobile work.",
    problem:
      "Assistive distance feedback has to be immediate and dependable — a laggy or dropped signal isn't a bug, it's a safety issue. The firmware and serial link had to stay tight under continuous input.",
    role: "Embedded developer — wrote the C/C++ firmware, routed the hardware buses, and designed the serial communication bridge to the host.",
    stack: [
      "C / C++",
      "Embedded systems",
      "Hardware bus routing",
      "Serial protocols",
      "Microcontroller I/O",
    ],
    features: [
      "Ultrasonic distance sensing with threshold triggers",
      "Microcontroller firmware logging hardware status",
      "Low-latency serial link syncing events to a host interface",
      "Register backups to recover state on power loss",
    ],
    challenges:
      "Framing serial packets to avoid buffer overflow while keeping sync latency low enough for real-time distance feedback.",
    learnings:
      "Hardware synchronization techniques and reliable serial buffer protocols — a foundation that informs how I reason about reliability in software.",
    outcomes: [
      "Real-time distance feedback from sensor to indicator",
      "Serial bridge kept hardware and host state in sync",
      "State recovery on power loss via register backups",
    ],
    links: {
      github: "https://github.com/esmael-mohsen",
    },
    images: {
      cover: "/images/projects/egb-cover.png",
      gallery: [],
    },
    year: 2023,
    platforms: ["Embedded"],
    visibility: "public",
    stats: [
      { label: "Firmware", value: "C / C++" },
      { label: "Link", value: "Serial" },
      { label: "Role", value: "Graduation" },
    ],
    architecture: {
      pattern: "Firmware + serial bridge",
      description:
        "A sensing loop on the microcontroller feeds a framed serial protocol; the host reads events and reflects device state, with register backups guarding against power loss.",
      structure: `firmware/
├── sensors/           # Ultrasonic & IR sampling
├── triggers/          # Distance threshold logic
├── serial/            # Framed packet protocol
└── recovery/          # Register backup on power drop`,
    },
  },
  {
    slug: "cinematy",
    title: "Cinematy",
    subtitle: "Cinema ticketing and scheduling application",
    category: "Mobile Application",
    status: "draft",
    type: "flutter",
    featured: false,
    priority: 6,
    summary: "An in-progress cinema ticketing and scheduling app on Supabase.",
    overview:
      "Cinematy is an ongoing project for movie scheduling, ticket booking, seat selection, and food orders, backed by Supabase and go_router.",
    problem: "Draft project — not published.",
    role: "Mobile developer — foundational features (auth, routing, localization, data structures).",
    stack: ["Flutter", "Dart", "BLoC / Cubit", "Supabase", "go_router", "intl (AR/EN)"],
    features: [
      "Cinema schedule listings",
      "Supabase authentication",
      "Arabic and English localization",
    ],
    challenges: "Real-time seat-booking state.",
    learnings: "go_router auth-state guards.",
    outcomes: [],
    links: {},
    images: {
      cover: "/images/projects/cinematy-cover.png",
      gallery: [],
    },
    year: 2024,
    platforms: ["Android", "iOS"],
    visibility: "hidden",
  },
];
