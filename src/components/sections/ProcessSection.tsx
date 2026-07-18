import React from "react";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Layers, GitBranch, Database, FlaskConical } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Layers,
    title: "Architecture first",
    body: "I start by splitting the app into features, each with its own data, domain, and presentation layers. Dependencies resolve through injection so the pieces stay decoupled and testable.",
  },
  {
    n: "02",
    icon: Database,
    title: "Offline-first data",
    body: "Local persistence is the default, not an afterthought. Drift/SQLite or Hive holds the source of truth so the app keeps working when the network doesn't.",
  },
  {
    n: "03",
    icon: GitBranch,
    title: "State with intent",
    body: "BLoC and Cubit model state as explicit transitions. Navigation uses go_router with real guards, so invalid flows are impossible rather than merely discouraged.",
  },
  {
    n: "04",
    icon: FlaskConical,
    title: "Tested where it counts",
    body: "Unit, widget, and integration tests cover the logic that matters — guards, DAOs, and state machines — and run in GitHub Actions on every push.",
  },
];

export function ProcessSection() {
  return (
    <SectionContainer id="process">
      <SectionHeading
        label="How I build"
        heading="A repeatable way of working"
        subheading="The same four principles run through every project here — from a party game to a desktop dashboard."
      />

      <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <Reveal key={step.n} width="100%" delay={i * 0.06}>
              <li className="flex h-full flex-col gap-4 bg-surface/60 p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm text-ink-faint">{step.n}</span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{step.body}</p>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </SectionContainer>
  );
}
