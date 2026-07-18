"use client";

import React, { useEffect, useState, useRef } from "react";
import { animate, useReducedMotion, useInView } from "motion/react";

interface AnimatedCounterProps {
  value: string;
}

export function AnimatedCounter({ value }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const numberMatch = value.match(/(\d+)/);
    if (!numberMatch || !isInView) {
      requestAnimationFrame(() => {
        setDisplayValue(value);
      });
      return;
    }

    const targetNumber = parseInt(numberMatch[1], 10);
    const suffix = value.replace(numberMatch[1], "");

    const controls = animate(0, targetNumber, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(`${Math.floor(latest)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [value, shouldReduceMotion, isInView]);

  if (shouldReduceMotion) {
    return <span>{value}</span>;
  }

  return <span ref={ref}>{displayValue}</span>;
}
