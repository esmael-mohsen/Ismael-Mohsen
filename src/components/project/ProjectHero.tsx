import React from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import { ArrowLeft } from "lucide-react";

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const isSystems = project.type === "engineering-highlight";
  const accentText = isSystems ? "text-systems" : "text-brand";
  const dotBg = isSystems ? "bg-systems" : "bg-brand";

  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink-faint transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          All projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1 text-xs font-medium text-ink-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${dotBg}`} aria-hidden />
            {project.category}
          </span>
          <span className="font-mono text-xs text-ink-faint">
            {project.year} · {project.platforms.join(" / ")}
          </span>
        </div>

        <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
          {project.title}
        </h1>
        <p className={`mt-3 max-w-2xl text-lg font-medium ${accentText}`}>
          {project.subtitle}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">
          {project.summary}
        </p>
      </div>
    </section>
  );
}
