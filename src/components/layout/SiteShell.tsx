import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { NoiseOverlay } from "@/components/shared/NoiseOverlay";
import { AmbientBackground } from "@/components/motion/AmbientBackground";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CircuitCursor } from "@/components/motion/CircuitCursor";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-transparent text-foreground">
      {/* Ambient depth — one disciplined layer, reduced-motion aware */}
      <AmbientBackground />
      <NoiseOverlay />

      <ScrollProgress />
      <CircuitCursor />
      <Navbar />

      <main id="main-content" className="relative z-10 flex-grow">
        {children}
      </main>

      <Footer />
    </div>
  );
}
