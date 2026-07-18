"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

/**
 * Thin top-of-viewport scroll progress. A single brand-to-systems line
 * that reads as a build/progress indicator, not decoration.
 */
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden
            className="fixed inset-x-0 top-0 z-[90] h-px origin-left bg-gradient-to-r from-brand via-brand to-systems"
            style={{ scaleX }}
        />
    );
}
