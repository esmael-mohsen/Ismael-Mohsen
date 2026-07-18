"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getPublicProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

type FilterId = "all" | "flutter" | "management" | "game" | "engineering-highlight";

const filters: { label: string; id: FilterId }[] = [
  { label: "All", id: "all" },
  { label: "Flutter apps", id: "flutter" },
  { label: "Management tools", id: "management" },
  { label: "Games", id: "game" },
  { label: "Systems", id: "engineering-highlight" },
];

export function ProjectsCatalog() {
  const [active, setActive] = useState<FilterId>("all");
  const all = getPublicProjects().sort((a, b) => a.priority - b.priority);

  const filtered =
    active === "all" ? all : all.filter((p) => p.type === active);

  return (
    <div className="pt-28">
      <SectionContainer spacing="tight">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
          <TextReveal lines={["Projects &", "case studies"]} />
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">
          Cross-platform Flutter apps and a systems highlight — each written up
          with the problem, my role, the architecture, and honest outcomes.
        </p>

        {/* Filters */}
        <div
          className="mt-10 flex flex-wrap gap-2 border-t border-hairline pt-8"
          role="tablist"
          aria-label="Filter projects"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={active === f.id}
              onClick={() => setActive(f.id)}
              className={cn(
                "relative rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === f.id
                  ? "border-brand text-brand"
                  : "border-hairline text-ink-muted hover:border-ink-faint hover:text-ink",
              )}
            >
              {active === f.id && (
                <motion.span
                  layoutId="filter-active"
                  className="absolute inset-0 -z-10 rounded-full bg-brand/10"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {f.label}
            </button>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer spacing="loose" className="pt-0">
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProjectCard project={project} index={i + 1} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-hairline bg-surface/50 py-20 text-center">
            <p className="font-mono text-sm uppercase tracking-[0.15em] text-ink-faint">
              No projects in this category yet.
            </p>
          </div>
        )}
      </SectionContainer>
    </div>
  );
}
