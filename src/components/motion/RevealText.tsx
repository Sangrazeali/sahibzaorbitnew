"use client";

import { createElement, useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RevealTextProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  start?: string;
  /** Stagger between lines (seconds). */
  stagger?: number;
}

/**
 * Masked, line-by-line text reveal via SplitText. Each line rises from behind a
 * mask. `.from()` applies the hidden start state in the layout effect (before
 * paint), so there's no flash. Under reduced motion: no split, text as-is.
 */
export function RevealText({
  children,
  as = "h2",
  className,
  delay = 0,
  start = "top 85%",
  stagger = 0.12,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      const split = new SplitText(el, { type: "lines", mask: "lines" });
      gsap.from(split.lines, {
        yPercent: 115,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      });

      return () => split.revert();
    },
    { dependencies: [reduced, delay, start, stagger], scope: ref },
  );

  return createElement(as, { ref, className }, children);
}
