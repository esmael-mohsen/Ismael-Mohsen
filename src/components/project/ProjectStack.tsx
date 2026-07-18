import React from "react";
import { Project } from "@/data/projects";
import { AlertTriangle, Lightbulb } from "lucide-react";

interface ProjectStackProps {
  project: Project;
}

export function ProjectStack({ project }: ProjectStackProps) {
  const isSystems = project.type === "engineering-highlight";
  const accentText = isSystems ? "text-systems" : "text-brand";

  return (
    <div className="space-y-10">
      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
        Technical approach
      </h2>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Stack */}
        <div className="space-y-4 lg:col-span-5">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
            Stack
          </h3>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-hairline bg-surface/50 px-3 py-1.5 text-sm text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Architecture tree */}
        {project.architecture && (
          <div className="space-y-4 lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
              Architecture
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              <span className={`font-semibold ${accentText}`}>
                {project.architecture.pattern}
              </span>{" "}
              — {project.architecture.description}
            </p>
            <pre className="overflow-x-auto rounded-xl border border-hairline bg-background/60 p-5 font-mono text-[12px] leading-relaxed text-ink-muted">
              {project.architecture.structure}
            </pre>
          </div>
        )}
      </div>

      {/* Challenge + learning */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {project.challenges && (
          <div className="space-y-3 rounded-xl border border-hairline bg-surface/50 p-6">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4.5 w-4.5 text-amber-400" />
              <h3 className="font-display text-base font-semibold text-ink">
                The hard part
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              {project.challenges}
            </p>
          </div>
        )}
        {project.learnings && (
          <div className="space-y-3 rounded-xl border border-hairline bg-surface/50 p-6">
            <div className="flex items-center gap-2.5">
              <Lightbulb className={`h-4.5 w-4.5 ${accentText}`} />
              <h3 className="font-display text-base font-semibold text-ink">
                What I took away
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              {project.learnings}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
