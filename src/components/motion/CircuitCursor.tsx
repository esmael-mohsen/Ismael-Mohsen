"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
    AnimatePresence,
} from "motion/react";

type CursorState = "default" | "link" | "button" | "card" | "external" | "text" | "down";

/**
 * Subscribes to the fine-pointer + hover media query so `enabled` is derived
 * external state — no setState-in-effect, and it reacts if the user plugs in a
 * mouse. Returns false during SSR so hydration is stable.
 */
function useFinePointer(): boolean {
    const query = "(pointer: fine) and (hover: hover)";
    return useSyncExternalStore(
        (onChange) => {
            const mql = window.matchMedia(query);
            mql.addEventListener("change", onChange);
            return () => mql.removeEventListener("change", onChange);
        },
        () => window.matchMedia(query).matches,
        () => false,
    );
}

/**
 * A circuit-instrument cursor: a precise center node, a segmented outer dial
 * with slight inertia, and state-driven transforms for interactive targets.
 *
 * Enabled only on fine-pointer + hover devices with motion allowed. Everywhere
 * else the native cursor is preserved (this component renders nothing).
 */
export function CircuitCursor() {
    const shouldReduceMotion = useReducedMotion();
    const finePointer = useFinePointer();
    const enabled = finePointer && !shouldReduceMotion;
    const [state, setState] = useState<CursorState>("default");
    const [visible, setVisible] = useState(false);
    const [label, setLabel] = useState<string | null>(null);

    // Raw pointer position → springs give the ring gentle inertia.
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 });
    const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 });
    const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.3 });
    const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.3 });

    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        if (!enabled) return;

        document.documentElement.classList.add("circuit-cursor-active");

        const resolveState = (el: Element | null): { state: CursorState; label: string | null } => {
            if (!el) return { state: "default", label: null };

            const interactive = el.closest(
                'a, button, [role="button"], input, textarea, select, label, [data-cursor]',
            ) as HTMLElement | null;

            if (!interactive) return { state: "default", label: null };

            const explicit = interactive.getAttribute("data-cursor");
            if (explicit) {
                const explicitLabel = interactive.getAttribute("data-cursor-label");
                return { state: explicit as CursorState, label: explicitLabel };
            }

            const tag = interactive.tagName.toLowerCase();

            if (tag === "input" || tag === "textarea" || tag === "select") {
                const type = (interactive as HTMLInputElement).type;
                if (type === "text" || type === "email" || type === "search" || type === "tel" || type === "url" || type === "password" || tag === "textarea") {
                    return { state: "text", label: null };
                }
                return { state: "button", label: null };
            }

            // External link?
            if (tag === "a") {
                const href = interactive.getAttribute("href") || "";
                const isExternal =
                    interactive.getAttribute("target") === "_blank" ||
                    /^https?:\/\//.test(href) ||
                    href.startsWith("mailto:");
                if (isExternal) return { state: "external", label: null };
            }

            if (tag === "button") return { state: "button", label: null };

            return { state: "link", label: null };
        };

        const onMove = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            if (!visible) setVisible(true);

            if (rafRef.current) return;
            rafRef.current = requestAnimationFrame(() => {
                rafRef.current = null;
                const target = document.elementFromPoint(e.clientX, e.clientY);
                const next = resolveState(target);
                setState((prev) => (prev === "down" ? prev : next.state));
                setLabel(next.label);
            });
        };

        const onDown = () => setState("down");
        const onUp = (e: MouseEvent) => {
            const target = document.elementFromPoint(e.clientX, e.clientY);
            setState(resolveState(target).state);
        };
        const onLeave = () => setVisible(false);
        const onEnter = () => setVisible(true);

        window.addEventListener("mousemove", onMove, { passive: true });
        window.addEventListener("mousedown", onDown);
        window.addEventListener("mouseup", onUp);
        document.addEventListener("mouseleave", onLeave);
        document.addEventListener("mouseenter", onEnter);

        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mousedown", onDown);
            window.removeEventListener("mouseup", onUp);
            document.removeEventListener("mouseleave", onLeave);
            document.removeEventListener("mouseenter", onEnter);
            document.documentElement.classList.remove("circuit-cursor-active");
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
        // x/y/visible are stable refs or intentionally read once; enabled gates the effect.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled]);

    if (!enabled) return null;

    const isActive = state !== "default";
    const isText = state === "text";
    const accent = state === "external" ? "var(--systems)" : "var(--brand)";

    // Ring sizing per state.
    const ringSize = isText ? 4 : isActive ? 46 : 34;
    const ringOpacity = isText ? 0 : 1;

    return (
        <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
            style={{ contain: "layout size style" }}
        >
            {/* Outer segmented dial with inertia */}
            <motion.div
                className="fixed left-0 top-0"
                style={{ x: ringX, y: ringY }}
            >
                <motion.div
                    className="relative -translate-x-1/2 -translate-y-1/2"
                    animate={{
                        width: ringSize,
                        height: ringSize,
                        opacity: visible ? ringOpacity : 0,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                >
                    {/* Rotating segmented ring */}
                    <motion.svg
                        viewBox="0 0 100 100"
                        className="absolute inset-0 h-full w-full"
                        animate={{ rotate: isActive ? 0 : 360 }}
                        transition={
                            isActive
                                ? { type: "spring", stiffness: 200, damping: 20 }
                                : { duration: 8, repeat: Infinity, ease: "linear" }
                        }
                    >
                        {/* Four dial segments — snap into a full ring on active */}
                        {[0, 90, 180, 270].map((deg) => (
                            <motion.circle
                                key={deg}
                                cx="50"
                                cy="50"
                                r="44"
                                fill="none"
                                stroke={accent}
                                strokeWidth={isActive ? 4 : 3}
                                strokeLinecap="round"
                                pathLength={1}
                                strokeDasharray="0.17 0.08"
                                initial={{ opacity: 0.7 }}
                                animate={{
                                    strokeDasharray: isActive ? "0.23 0.02" : "0.17 0.08",
                                    opacity: isActive ? 0.95 : 0.7,
                                }}
                                transform={`rotate(${deg} 50 50)`}
                            />
                        ))}
                    </motion.svg>

                    {/* State glyph: arrow for links/external, brackets for buttons */}
                    <AnimatePresence>
                        {(state === "link" || state === "card" || state === "external") && (
                            <motion.svg
                                viewBox="0 0 24 24"
                                className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2"
                                initial={{ opacity: 0, scale: 0.4 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.4 }}
                                transition={{ duration: 0.16 }}
                                style={{ color: accent }}
                            >
                                <path
                                    d="M7 17 17 7M17 7H9M17 7v8"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </motion.svg>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>

            {/* Center precision node — near-instant tracking */}
            <motion.div className="fixed left-0 top-0" style={{ x: dotX, y: dotY }}>
                <motion.div
                    className="-translate-x-1/2 -translate-y-1/2 rounded-full"
                    animate={{
                        width: isText ? 2 : state === "down" ? 5 : 6,
                        height: isText ? 22 : state === "down" ? 5 : 6,
                        opacity: visible ? 1 : 0,
                        backgroundColor: accent,
                        borderRadius: isText ? 2 : 999,
                    }}
                    transition={{ type: "spring", stiffness: 600, damping: 30 }}
                />
            </motion.div>

            {/* Press pulse */}
            <AnimatePresence>
                {state === "down" && (
                    <motion.div className="fixed left-0 top-0" style={{ x: dotX, y: dotY }}>
                        <motion.span
                            className="block -translate-x-1/2 -translate-y-1/2 rounded-full border"
                            style={{ borderColor: accent, opacity: 0.7 }}
                            initial={{ width: 8, height: 8, opacity: 0.7 }}
                            animate={{ width: 44, height: 44, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Optional contextual label */}
            <AnimatePresence>
                {label && visible && (
                    <motion.div className="fixed left-0 top-0" style={{ x: ringX, y: ringY }}>
                        <motion.span
                            className="ml-6 mt-3 block whitespace-nowrap rounded-full border border-hairline bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink backdrop-blur-sm"
                            initial={{ opacity: 0, x: -4 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -4 }}
                            transition={{ duration: 0.18 }}
                        >
                            {label}
                        </motion.span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
