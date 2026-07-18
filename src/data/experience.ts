export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export const experience: Experience[] = [
  {
    role: "Flutter Developer & Mobile Software Engineer",
    company: "Freelance & Independent Projects",
    duration: "2024 — Present",
    description: [
      "Design and ship cross-platform mobile and desktop apps in Flutter, using Drift (SQLite), Hive, and BLoC/Cubit for state.",
      "Build offline-first workflows with local caching so apps stay usable without a connection.",
      "Implement responsive, RTL-aware UIs with proper Arabic typography and accessibility in mind.",
      "Write unit, widget, and integration tests, and run them in CI on every push.",
    ],
  },
  {
    role: "Embedded Systems Developer (Graduation Project)",
    company: "Electronic Glasses for the Blind (EGB)",
    duration: "2023 — 2024",
    description: [
      "Wrote C/C++ firmware for microcontrollers to sample ultrasonic and infrared sensor data.",
      "Built a serial communication bridge relaying hardware events to a host interface in near real time.",
      "Added fail-safe power-loss handling that backs up active state to microcontroller registers.",
    ],
  },
];
