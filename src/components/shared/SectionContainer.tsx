import React from "react";
import { cn } from "@/lib/utils";

interface SectionContainerProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** Vertical rhythm — sections vary intentionally. */
  spacing?: "tight" | "normal" | "loose";
  as?: "section" | "div";
  "aria-label"?: string;
}

const spacingMap = {
  tight: "py-14 sm:py-16",
  normal: "py-20 sm:py-24",
  loose: "py-24 sm:py-32",
};

export function SectionContainer({
  id,
  className,
  children,
  spacing = "normal",
  as = "section",
  ...rest
}: SectionContainerProps) {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-6xl px-5 sm:px-8",
        spacingMap[spacing],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
