import { socials } from "@/data/socials";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteConfig = {
  name: "Ismael Mohsen",
  title: "Ismael Mohsen — Flutter Developer & Mobile Software Engineer",
  description:
    "Ismael Mohsen is a Flutter developer and mobile software engineer building clean, offline-first, cross-platform apps in Dart — with feature-first architecture, local SQLite/Drift persistence, and real test coverage.",
  // Full canonical origin + project-site subpath so metadata resolves correctly.
  url: `https://esmael-mohsen.github.io${basePath}`,
  links: {
    github: socials.github,
    linkedin: socials.linkedin,
    email: socials.email,
    cv: socials.cv,
  },
};
