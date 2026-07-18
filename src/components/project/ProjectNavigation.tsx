import React from "react";
import Link from "next/link";
import { getVisibleProjectsSorted } from "@/lib/projects";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";

interface ProjectNavigationProps {
  currentSlug: string;
}

export function ProjectNavigation({ currentSlug }: ProjectNavigationProps) {
  const visible = getVisibleProjectsSorted();
  const idx = visible.findIndex((p) => p.slug === currentSlug);
  const prev = idx > 0 ? visible[idx - 1] : null;
  const next = idx < visible.length - 1 ? visible[idx + 1] : null;

  return (
    <nav
      className="flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Project navigation"
    >
      {prev ? (
        <Link
          href={`/projects/${prev.slug}`}
          className="group flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              Previous
            </span>
            {prev.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block sm:w-40" />
      )}

      <Link
        href="/projects"
        className="inline-flex items-center gap-2 self-start rounded-full border border-hairline px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-brand/40 hover:text-ink sm:self-auto"
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        All projects
      </Link>

      {next ? (
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center gap-3 text-sm text-ink-muted transition-colors hover:text-brand sm:text-right"
        >
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              Next
            </span>
            {next.title}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <span className="hidden sm:block sm:w-40" />
      )}
    </nav>
  );
}
