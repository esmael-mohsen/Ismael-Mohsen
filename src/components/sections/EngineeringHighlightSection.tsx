import React from "react";
import Link from "next/link";
import { getEngineeringHighlights } from "@/lib/projects";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/asset";
import { ArrowUpRight, Cpu } from "lucide-react";

export function EngineeringHighlightSection() {
  const highlight = getEngineeringHighlights()[0];
  if (!highlight) return null;

  return (
    <SectionContainer id="systems-highlight">
      <SectionHeading
        label="Beyond mobile"
        heading="A low-level foundation"
        subheading="Before Flutter, I built embedded systems. It's secondary to the mobile work — but it's why I think the way I do about reliability."
        accent="systems"
      />

      <Reveal width="100%" className="mt-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-hairline lg:grid-cols-12">
          {/* Documentation side */}
          <div className="flex flex-col gap-8 border-b border-hairline p-8 sm:p-10 lg:col-span-6 lg:border-b-0 lg:border-r">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-systems/30 text-systems">
                  <Cpu className="h-4.5 w-4.5" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-systems">
                  Embedded systems
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                {highlight.title}
              </h3>
              <p className="text-sm text-ink-muted">{highlight.subtitle}</p>
            </div>

            <p className="text-sm leading-relaxed text-ink-muted">
              {highlight.overview}
            </p>

            <ul className="space-y-2.5">
              {highlight.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm text-ink-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-systems" aria-hidden />
                  <span className="leading-relaxed">{feat}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/projects/${highlight.slug}`}
              className="group mt-auto inline-flex items-center gap-2 text-sm font-semibold text-systems"
            >
              Read the full breakdown
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Visual side */}
          <div className="relative min-h-[280px] overflow-hidden lg:col-span-6">
            <img
              src={asset(highlight.images.cover)}
              alt={highlight.title}
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="blueprint-grid absolute inset-0 opacity-40" />

            <dl className="relative z-10 flex h-full flex-col justify-end gap-4 p-8 sm:p-10">
              {highlight.stats?.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between border-b border-hairline pb-3 last:border-0"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-lg font-semibold text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
