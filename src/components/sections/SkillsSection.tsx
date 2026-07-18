"use client";

import React from "react";
import { skills } from "@/data/skills";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function SkillsSection() {
  return (
    <SectionContainer id="skills">
      <SectionHeading
        label="Capabilities"
        heading="The stack I reach for"
        subheading="Focused on cross-platform Flutter, offline data layers, and clean, testable architecture — not a laundry list of everything."
      />

      <div className="mt-12 divide-y divide-hairline border-y border-hairline">
        {skills.map((category, idx) => (
          <Reveal key={category.title} width="100%" delay={idx * 0.05}>
            <div className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8">
              <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink md:col-span-4">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-2 md:col-span-8">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-md border border-hairline bg-surface/50 px-3 py-1.5 text-sm text-ink-muted transition-colors duration-200 hover:border-brand/40 hover:bg-brand/5 hover:text-ink"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
