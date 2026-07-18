"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Route transition: a fast, spatial fade-rise. App Router remounts this
 * template on every navigation, so it animates page entry without delaying
 * the click. Reduced motion renders instantly.
 */
export default function Template({ children }: { children: React.ReactNode }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: shouldReduceMotion ? 0.01 : 0.5,
                ease: [0.16, 1, 0.3, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
