"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Travel distance in px. */
  y?: number;
  delay?: number;
  /** When set, animates the wrapper's direct children with this stagger (seconds). */
  stagger?: number;
  start?: string;
}

/**
 * The workhorse scroll reveal: opacity 0→1 + y rise, expo-out, on enter.
 * Under reduced motion it renders the final state immediately (no transforms).
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  y = 24,
  delay = 0,
  stagger,
  start = "top 85%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets: gsap.TweenTarget =
        stagger !== undefined ? Array.from(el.children) : el;

      if (reduced) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay,
          stagger: stagger ?? 0,
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    },
    { dependencies: [reduced, delay, stagger, y, start], scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
