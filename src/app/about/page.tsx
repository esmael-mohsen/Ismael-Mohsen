import React from "react";
import { Metadata } from "next";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "About — Ismael Mohsen, Flutter Developer",
  description:
    "Background, focus, and technical strengths of Ismael Mohsen — a Flutter developer building offline-first, cross-platform apps in Dart.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pb-20 pt-28">
      {/* Intro */}
      <SectionContainer spacing="tight">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          About
        </p>
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
              A Flutter engineer who cares about what happens offline.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              {profile.longBio}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-8 sm:grid-cols-4">
              {profile.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-brand/25" aria-hidden />
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-hairline bg-surface">
                <img
                  src={asset("/images/profile.png")}
                  alt="Ismael Mohsen"
                  className="h-full w-full object-cover grayscale-[0.15]"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* Focus */}
      <SectionContainer spacing="tight">
        <SectionHeading
          label="What I focus on"
          heading="Day-to-day work"
          subheading="Where I spend most of my engineering time."
        />
        <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {profile.focus.map((item, i) => (
            <Reveal key={item} width="100%" delay={i * 0.04}>
              <li className="flex items-center gap-3 bg-surface/60 p-5 text-sm text-ink-muted">
                <span className="font-mono text-xs text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            </Reveal>
          ))}
        </ul>
      </SectionContainer>

      {/* Skills */}
      <SectionContainer spacing="tight">
        <SectionHeading
          label="Capabilities"
          heading="Technical strengths"
          subheading="Grouped by the layer of the stack they sit in."
        />
        <div className="mt-10 divide-y divide-hairline border-y border-hairline">
          {skills.map((category, idx) => (
            <Reveal key={category.title} width="100%" delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <h3 className="font-display text-base font-semibold text-ink md:col-span-4">
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2 md:col-span-8">
                  {category.skills.map((s) => (
                    <li
                      key={s.name}
                      className="rounded-md border border-hairline bg-surface/50 px-3 py-1.5 text-sm text-ink-muted"
                    >
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </SectionContainer>

      {/* Experience */}
      <ExperienceSection />
    </div>
  );
}
