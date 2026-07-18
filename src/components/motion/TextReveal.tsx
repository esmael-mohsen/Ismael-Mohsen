"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

interface TextRevealProps {
    /** Each string is a line; lines animate up from behind a clip mask. */
    lines: string[];
    className?: string;
    lineClassName?: string;
    delay?: number;
    stagger?: number;
    as?: "h1" | "h2" | "p" | "span" | "div";
}

/**
 * Masked line reveal — each line rises from behind an overflow-clipped row.
 * The signature type motion. Reduced motion renders lines statically.
 */
export function TextReveal({
    lines,
    className,
    lineClassName,
    delay = 0,
    stagger = 0.09,
    as = "div",
}: TextRevealProps) {
    const shouldReduceMotion = useReducedMotion();
    const Wrapper = motion[as];

    const container: Variants = {
        hidden: {},
        visible: {
            transition: {
                delayChildren: shouldReduceMotion ? 0 : delay,
                staggerChildren: shouldReduceMotion ? 0 : stagger,
            },
        },
    };

    const line: Variants = {
        hidden: { y: shouldReduceMotion ? 0 : "110%" },
        visible: {
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0.001 : 0.8,
                ease: [0.16, 1, 0.3, 1],
            },
        },
    };

    return (
        <Wrapper
            className={className}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {lines.map((text, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                    <motion.span
                        variants={line}
                        className={`block ${lineClassName ?? ""}`}
                    >
                        {text}
                    </motion.span>
                </span>
            ))}
        </Wrapper>
    );
}
