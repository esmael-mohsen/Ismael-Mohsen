import React from "react";
import { cn } from "@/lib/utils";

interface DeviceFrameProps {
  type: "desktop" | "mobile";
  videoUrl?: string;
  className?: string;
  fallbackImage?: string;
  /** Accessible description of what's shown on screen. */
  label?: string;
}

export function DeviceFrame({
  type,
  videoUrl,
  className,
  fallbackImage,
  label = "Project screen",
}: DeviceFrameProps) {
  const media = videoUrl ? (
    <video
      src={videoUrl}
      className="h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
    />
  ) : fallbackImage ? (
    <img src={fallbackImage} className="h-full w-full object-cover" alt={label} />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-surface-raised font-mono text-xs text-ink-faint">
      No preview available
    </div>
  );

  if (type === "mobile") {
    return (
      <div
        className={cn(
          "relative mx-auto aspect-[9/19.5] w-[240px] overflow-hidden rounded-[2.5rem] border-[10px] border-zinc-900 bg-zinc-900 ring-1 ring-white/10 sm:w-[280px]",
          className,
        )}
      >
        <div
          className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black"
          aria-hidden
        />
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-zinc-950">
          {media}
        </div>
      </div>
    );
  }

  // Desktop
  return (
    <div className={cn("relative mx-auto w-full max-w-4xl", className)}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl border-[8px] border-zinc-900 bg-zinc-900 ring-1 ring-white/10 sm:rounded-t-2xl sm:border-[12px]">
        <div
          className="absolute left-1/2 top-2 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
          aria-hidden
        />
        <div className="relative h-full w-full overflow-hidden bg-zinc-950">
          {media}
        </div>
      </div>
      <div className="relative -left-[2%] flex h-3 w-[104%] items-start justify-center rounded-b-xl bg-zinc-800 ring-1 ring-white/10 sm:h-5 sm:rounded-b-2xl">
        <div className="h-1 w-16 rounded-b-md bg-zinc-700 sm:h-1.5 sm:w-24" />
      </div>
    </div>
  );
}
