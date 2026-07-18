"use client";

import React from "react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Optional short label — used sparingly, not on every section. */
  label?: string;
  heading: string;
  subheading?: string;
  align?: "start" | "center";
  accent?: "brand" | "systems";
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  subheading,
  align = "start",
  accent = "brand",
  className,
}: SectionHeadingProps) {
  const accentText = accent === "systems" ? "text-systems" : "text-brand";

  return (
    <Reveal
      width="100%"
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {label && (
        <div className="flex items-center gap-3">
          <motion.span
            className={cn(
              "block h-px origin-left",
              accent === "systems" ? "bg-systems/60" : "bg-brand/60",
            )}
            aria-hidden
            initial={{ width: 0 }}
            whileInView={{ width: 32 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />
          <span
            className={cn(
              "font-mono text-xs font-medium uppercase tracking-[0.2em]",
              accentText,
            )}
          >
            {label}
          </span>
        </div>
      )}

      <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl md:text-5xl">
        {heading}
      </h2>

      {subheading && (
        <p className="max-w-xl text-base leading-relaxed text-ink-muted">
          {subheading}
        </p>
      )}
    </Reveal>
  );
}
