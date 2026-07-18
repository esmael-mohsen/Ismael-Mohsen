"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { TextReveal } from "@/components/motion/TextReveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { asset } from "@/lib/asset";
import { ArrowUpRight, Download, ArrowDown } from "lucide-react";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0.01 : 0.7,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-20 pb-16 lg:pt-24"
      aria-labelledby="hero-heading"
    >
      {/* Blueprint construction lines behind the hero only */}
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div {...fade(0)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-ink-muted backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(2.25rem,6.5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
          >
            <TextReveal
              lines={["Flutter developer", "building apps that"]}
              delay={0.15}
            />
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block text-brand"
                initial={{ y: shouldReduceMotion ? 0 : "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.8,
                  delay: shouldReduceMotion ? 0 : 0.33,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                stay working offline.
              </motion.span>
            </span>
          </h1>

          <motion.p
            {...fade(0.5)}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            {...fade(0.62)}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-[oklch(0.05_0.02_220)] transition-transform hover:-translate-y-0.5"
            >
              View projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={asset(socials.cv)}
              download="Ismael-Mohsen-Flutter-Engineer-CV.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand/40 hover:text-brand"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download CV
            </a>
          </motion.div>

          {/* Verified facts — honest, each maps to real data */}
          <motion.dl
            {...fade(0.74)}
            className="mt-9 grid max-w-lg grid-cols-2 gap-x-8 gap-y-5 border-t border-hairline pt-6 sm:grid-cols-4"
          >
            {profile.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                  {fact.label}
                </dt>
                <dd className="font-display text-lg font-semibold text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Editorial portrait with offset blueprint frame */}
        <motion.div
          {...fade(0.4)}
          className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-md"
        >
          <Spotlight tilt={5} className="relative aspect-[4/5] w-full">
            <motion.div
              className="absolute -right-4 -top-4 h-full w-full rounded-2xl border border-brand/25"
              aria-hidden
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -12, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ transform: "translateZ(-40px)" }}
            />
            <div
              className="relative h-full w-full overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_40px_120px_-40px_oklch(0.72_0.17_195/0.35)]"
              style={{ transform: "translateZ(30px)" }}
            >
              <img
                src={asset("/images/profile.png")}
                alt="Ismael Mohsen"
                className="h-full w-full object-cover object-top opacity-95 grayscale-[0.15]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />

              {/* Blueprint corner markers — interface framing */}
              <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-brand/50" aria-hidden />
              <span className="absolute right-3 top-3 h-4 w-4 border-r border-t border-brand/50" aria-hidden />
              <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-brand/50" aria-hidden />
              <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-brand/50" aria-hidden />

              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-semibold leading-none text-ink">
                    Ismael Mohsen
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                    {profile.role}
                  </p>
                </div>
              </div>
            </div>
          </Spotlight>
        </motion.div>
      </div>

      {/* Scroll cue — signals more content below without pushing the fold */}
      <motion.a
        href="#projects"
        aria-label="Scroll to featured work"
        {...fade(0.9)}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint transition-colors hover:text-brand lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
          Scroll
        </span>
        <motion.span
          aria-hidden
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
