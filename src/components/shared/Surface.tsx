import React from "react";
import { cn } from "@/lib/utils";

interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    /** Hover accent on the hairline border. */
    accent?: "none" | "brand" | "systems";
}

/**
 * Flat, disciplined surface primitive: one hairline border, subtle raised
 * background, optional accent on hover. No ghost drop shadows, radius ≤ 16px.
 */
export function Surface({
    children,
    accent = "none",
    className,
    ...rest
}: SurfaceProps) {
    const accentHover =
        accent === "brand"
            ? "hover:border-brand/40"
            : accent === "systems"
                ? "hover:border-systems/40"
                : "hover:border-hairline";

    return (
        <div
            className={cn(
                "rounded-xl border border-hairline bg-surface/60 backdrop-blur-sm transition-colors duration-300",
                accentHover,
                className,
            )}
            {...rest}
        >
            {children}
        </div>
    );
}
