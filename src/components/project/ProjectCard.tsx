"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

interface ProjectCardProps {
  project: Project;
  index?: number;
  /** Large lead layout vs. compact. */
  variant?: "lead" | "compact";
}

export function ProjectCard({ project, index, variant = "compact" }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isSystems = project.type === "engineering-highlight";
  const accentText = isSystems ? "text-systems" : "text-brand";
  const accentBorder = isSystems ? "hover:border-systems/40" : "hover:border-brand/40";
  const isLead = variant === "lead";

  return (
    <motion.article
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="card"
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface/50 transition-[transform,border-color,box-shadow] duration-300 will-change-transform hover:-translate-y-1",
          accentBorder,
          isSystems
            ? "hover:shadow-[0_20px_60px_-30px_oklch(0.62_0.2_290/0.5)]"
            : "hover:shadow-[0_20px_60px_-30px_oklch(0.72_0.17_195/0.5)]",
          isLead ? "lg:flex-row" : "",
        )}
        aria-label={`${project.title} — ${project.subtitle}`}
      >
        {/* Accent top-edge highlight on hover */}
        <span
          aria-hidden
          className={cn(
            "absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
            isSystems ? "bg-systems" : "bg-brand",
          )}
        />
        {/* Cover */}
        <div
          className={cn(
            "relative overflow-hidden bg-surface-raised",
            isLead ? "aspect-[16/10] lg:aspect-auto lg:w-[52%]" : "aspect-[16/10]",
          )}
        >
          <img
            src={asset(project.images.cover)}
            alt=""
            aria-hidden
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full border border-hairline bg-background/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted backdrop-blur-sm">
              {project.category}
            </span>
          </div>
          {index !== undefined && (
            <span className="absolute right-4 top-4 font-mono text-xs text-ink-faint">
              {String(index).padStart(2, "0")}
            </span>
          )}
        </div>

        {/* Body */}
        <div className={cn("flex flex-1 flex-col p-6 sm:p-7", isLead && "lg:justify-center lg:p-10")}>
          <div className="flex items-center gap-3 text-xs text-ink-faint">
            <span>{project.year}</span>
            <span aria-hidden>·</span>
            <span>{project.platforms.join(" / ")}</span>
          </div>

          <h3
            className={cn(
              "mt-2 font-display font-semibold tracking-[-0.02em] text-ink",
              isLead ? "text-3xl sm:text-4xl" : "text-2xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>

          <p className={cn("mt-4 text-sm leading-relaxed text-ink-muted", isLead ? "" : "line-clamp-3")}>
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
            {project.stack.slice(0, isLead ? 6 : 4).map((tech) => (
              <span key={tech} className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                {tech}
              </span>
            ))}
            {project.stack.length > (isLead ? 6 : 4) && (
              <span className="font-mono text-[11px] text-ink-faint">
                +{project.stack.length - (isLead ? 6 : 4)}
              </span>
            )}
          </div>

          <div className={cn("mt-6 inline-flex items-center gap-2 text-sm font-semibold", accentText)}>
            View case study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
