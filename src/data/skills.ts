export interface Skill {
  name: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skills: SkillCategory[] = [
  {
    title: "Flutter Development",
    skills: [
      { name: "Flutter" },
      { name: "Dart" },
      { name: "Responsive UI" },
      { name: "Custom Widgets" },
      { name: "Animations" },
      { name: "Mobile UX" }
    ]
  },
  {
    title: "State Management & Architecture",
    skills: [
      { name: "BLoC" },
      { name: "Cubit" },
      { name: "Clean Architecture" },
      { name: "Repository Pattern" },
      { name: "Dependency Injection" }
    ]
  },
  {
    title: "Backend Integration",
    skills: [
      { name: "Firebase" },
      { name: "Supabase" },
      { name: "REST APIs" },
      { name: "Authentication" },
      { name: "Realtime Data" }
    ]
  },
  {
    title: "Local Data & Offline",
    skills: [
      { name: "SQLite" },
      { name: "Local Storage" },
      { name: "Offline-first flows" }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Figma" },
      { name: "CI/CD basics" }
    ]
  },
  {
    title: "Engineering Extras",
    skills: [
      { name: "Python" },
      { name: "OCR basics" },
      { name: "Computer Vision basics" },
      { name: "Raspberry Pi" }
    ]
  }
];
