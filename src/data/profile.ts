export interface ProfileFact {
  label: string;
  value: string;
  detail: string;
}

export interface Profile {
  name: string;
  role: string;
  alternativeRole: string;
  positioning: string;
  summary: string;
  longBio: string;
  location: string;
  availability: string;
  /** Verified facts only — each maps to something real in the projects data. */
  facts: ProfileFact[];
  focus: string[];
}

export const profile: Profile = {
  name: "Ismael Mohsen",
  role: "Flutter Developer",
  alternativeRole: "Mobile Software Engineer",
  positioning:
    "Flutter developer building clean, offline-first, cross-platform apps in Dart.",
  summary:
    "I build cross-platform apps in Flutter — mobile, desktop, and web — with a focus on feature-first clean architecture, offline-first local databases, and code that's tested rather than hoped for.",
  longBio:
    "I'm a mobile software engineer specializing in Flutter and Dart. My work centers on feature-first clean architecture with BLoC and Cubit for state, Drift and SQLite for offline-first local persistence, and go_router for navigation with real guards. I care about type-safe code, RTL and Arabic layouts done properly, and test suites that cover the logic that matters. Alongside mobile, I have a low-level background from an embedded assistive-tech project (EGB), which shaped how I think about reliability, buffers, and the bridge between hardware and software.",
  location: "Egypt · Remote-ready",
  availability: "Open to Flutter roles and freelance contracts",
  facts: [
    {
      label: "Discipline",
      value: "Flutter",
      detail: "Cross-platform: mobile, desktop, and web from one Dart codebase.",
    },
    {
      label: "Architecture",
      value: "Feature-first",
      detail: "Clean layers — data, domain, presentation — with BLoC/Cubit.",
    },
    {
      label: "Persistence",
      value: "Offline-first",
      detail: "Drift / SQLite and Hive for local-first data that survives drops.",
    },
    {
      label: "Verified tests",
      value: "38",
      detail: "Automated test cases on Mafmof covering guards, DAOs, and state.",
    },
  ],
  focus: [
    "Flutter apps & Dart",
    "Feature-first clean architecture",
    "BLoC / Cubit state systems",
    "Offline-first SQLite / Drift",
    "RTL & Arabic localization",
    "Unit, widget & integration testing",
  ],
};
