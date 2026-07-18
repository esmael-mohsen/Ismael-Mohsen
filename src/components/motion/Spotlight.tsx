"use client";

import React, { useRef, useState } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
    useMotionTemplate,
} from "motion/react";
import { cn } from "@/lib/utils";

interface SpotlightProps {
    children: React.ReactNode;
    className?: string;
    /** Max tilt in degrees. */
    tilt?: number;
    /** Show a pointer-tracked light sheen. */
    sheen?: boolean;
    /** Accent for the sheen. */
    accent?: "brand" | "systems";
}

/**
 * Pointer-reactive container: subtle 3D tilt plus an optional light sheen that
 * follows the cursor. Disabled under reduced motion — renders as a plain,
 * static wrapper (which also covers touch, where there's no hover).
 */
export function Spotlight({
    children,
    className,
    tilt = 6,
    sheen = false,
    accent = "brand",
}: SpotlightProps) {
    const ref = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const [hovering, setHovering] = useState(false);

    const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

    const sheenColor =
        accent === "systems"
            ? "oklch(0.62 0.2 290 / 0.14)"
            : "oklch(0.72 0.17 195 / 0.14)";
    const sheenX = useSpring(useMotionValue(50), { stiffness: 120, damping: 25 });
    const sheenY = useSpring(useMotionValue(50), { stiffness: 120, damping: 25 });
    const sheenBg = useMotionTemplate`radial-gradient(240px circle at ${sheenX}% ${sheenY}%, ${sheenColor}, transparent 65%)`;

    const handleMove = (e: React.MouseEvent) => {
        if (shouldReduceMotion || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        rotateY.set((x - 0.5) * tilt * 2);
        rotateX.set(-(y - 0.5) * tilt * 2);
        sheenX.set(x * 100);
        sheenY.set(y * 100);
    };

    const handleLeave = () => {
        setHovering(false);
        rotateX.set(0);
        rotateY.set(0);
        sheenX.set(50);
        sheenY.set(50);
    };

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            ref={ref}
            onMouseEnter={() => setHovering(true)}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className={cn("relative [transform-style:preserve-3d]", className)}
        >
            {children}
            {sheen && (
                <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
                    style={{ background: sheenBg, opacity: hovering ? 1 : 0 }}
                />
            )}
        </motion.div>
    );
}
