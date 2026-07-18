import React from "react";
import { Project } from "@/data/projects";

interface ProjectOverviewProps {
  project: Project;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  const isSystems = project.type === "engineering-highlight";
  const accentText = isSystems ? "text-systems" : "text-brand";
  const accentBar = isSystems ? "bg-systems" : "bg-brand";

  return (
    <div className="space-y-10">
      {/* The problem */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <span className={`h-4 w-0.5 ${accentBar}`} aria-hidden />
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            The problem
          </h2>
        </div>
        <p className="text-lg leading-relaxed text-ink sm:text-xl">
          {project.problem}
        </p>
      </div>

      {/* Overview + role */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
            Overview
          </h3>
          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.overview}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-hairline bg-surface/50 p-6">
            <h3 className={`font-mono text-xs uppercase tracking-[0.16em] ${accentText}`}>
              My role
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {project.role}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      {project.stats && project.stats.length > 0 && (
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
          {project.stats.map((st) => (
            <div key={st.label} className="bg-surface/60 p-5 text-center">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                {st.label}
              </dt>
              <dd className={`mt-1.5 font-display text-lg font-semibold ${accentText}`}>
                {st.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
