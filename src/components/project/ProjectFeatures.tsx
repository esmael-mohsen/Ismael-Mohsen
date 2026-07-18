import React from "react";
import { Project } from "@/data/projects";
import { Check } from "lucide-react";

interface ProjectFeaturesProps {
  project: Project;
}

export function ProjectFeatures({ project }: ProjectFeaturesProps) {
  const isSystems = project.type === "engineering-highlight";
  const accentText = isSystems ? "text-systems" : "text-brand";

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
        Key features
      </h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {project.features.map((feat) => (
          <li
            key={feat}
            className="flex items-start gap-3 rounded-xl border border-hairline bg-surface/50 p-4 text-sm leading-relaxed text-ink-muted"
          >
            <Check className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${accentText}`} />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
