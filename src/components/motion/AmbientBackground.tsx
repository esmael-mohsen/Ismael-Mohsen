"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * A single, restrained ambient layer: a faint blueprint dot field plus two
 * slow brand/systems glows. Static under reduced motion.
 */
export function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden bg-background"
    >
      <div className="blueprint-dots absolute inset-0 opacity-60" />

      {shouldReduceMotion ? (
        <>
          <div className="absolute -left-[10%] -top-[10%] h-[55%] w-[55%] rounded-full bg-brand/10 blur-[130px]" />
          <div className="absolute -bottom-[15%] -right-[10%] h-[60%] w-[60%] rounded-full bg-systems/10 blur-[150px]" />
        </>
      ) : (
        <>
          <motion.div
            className="absolute -left-[10%] -top-[10%] h-[55%] w-[55%] rounded-full bg-brand/10 blur-[130px]"
            animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-[15%] -right-[10%] h-[60%] w-[60%] rounded-full bg-systems/10 blur-[150px]"
            animate={{ x: [0, -70, 0], y: [0, -50, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  );
}
