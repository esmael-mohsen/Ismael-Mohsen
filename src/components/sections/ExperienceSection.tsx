"use client";

import React, { useRef } from "react";
import { experience } from "@/data/experience";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <SectionContainer id="experience">
      <SectionHeading
        label="Timeline"
        heading="Where I've been"
        subheading="A short, honest track record — from an embedded graduation project to independent Flutter work."
      />

      <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-10">
        {/* Rail */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-hairline sm:left-[9px]" aria-hidden />
        <motion.div
          className="absolute left-[7px] top-2 w-px origin-top bg-gradient-to-b from-brand to-systems sm:left-[9px]"
          style={{ height: shouldReduceMotion ? "100%" : railHeight, bottom: 8 }}
          aria-hidden
        />

        <div className="flex flex-col gap-12">
          {experience.map((exp, idx) => (
            <Reveal key={`${exp.company}-${idx}`} width="100%" delay={0.05}>
              <div className="relative">
                {/* Node */}
                <span
                  className="absolute -left-8 top-1.5 h-4 w-4 rounded-full border-2 border-brand bg-background sm:-left-10"
                  aria-hidden
                />
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-brand">{exp.company}</p>
                  <ul className="mt-2 space-y-2">
                    {exp.description.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-faint" aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
