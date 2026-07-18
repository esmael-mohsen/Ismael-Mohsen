import React from "react";
import { Project } from "@/data/projects";
import { ArrowRight } from "lucide-react";

interface ProjectOutcomesProps {
  project: Project;
}

/**
 * Honest outcomes — verifiable results only, drawn from project.outcomes.
 * (Replaces the previous decorative "blueprint" mock artifacts.)
 */
export function ProjectGallery({ project }: ProjectOutcomesProps) {
  if (!project.outcomes || project.outcomes.length === 0) return null;

  const isSystems = project.type === "engineering-highlight";
  const accentText = isSystems ? "text-systems" : "text-brand";

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
        Outcomes
      </h2>
      <ul className="divide-y divide-hairline border-y border-hairline">
        {project.outcomes.map((outcome) => (
          <li key={outcome} className="flex items-start gap-4 py-4">
            <ArrowRight className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${accentText}`} />
            <span className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {outcome}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
