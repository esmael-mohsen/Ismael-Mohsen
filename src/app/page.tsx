import { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { EngineeringHighlightSection } from "@/components/sections/EngineeringHighlightSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Ismael Mohsen — Flutter Developer & Mobile Software Engineer",
  description:
    "Flutter developer building clean, offline-first, cross-platform apps in Dart — feature-first architecture, local SQLite/Drift persistence, and real test coverage.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturedProjects />
      <SkillsSection />
      <ProcessSection />
      <EngineeringHighlightSection />
      <ContactSection />
    </div>
  );
}
