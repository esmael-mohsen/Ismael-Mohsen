import React from "react";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ArrowUpRight } from "lucide-react";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().sort((a, b) => a.priority - b.priority);
  const [lead, ...rest] = featured;

  if (!lead) return null;

  return (
    <SectionContainer id="projects" spacing="loose">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          label="Selected work"
          heading="Projects built to hold up"
          subheading="Cross-platform apps and systems — each solving a concrete problem, with the architecture and trade-offs written down."
        />
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-brand"
        >
          All projects
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="mt-12 flex flex-col gap-6">
        <ProjectCard project={lead} index={1} variant="lead" />
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rest.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i + 2} />
            ))}
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
