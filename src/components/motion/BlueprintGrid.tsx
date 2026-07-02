"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/** Faint blueprint grid that draws itself in on scroll. Static under reduced motion. */
export function BlueprintGrid({
  className,
  fine = false,
}: {
  className?: string;
  fine?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (reduced) {
        gsap.set(el, { opacity: 0.6 });
        return;
      }
      gsap.fromTo(
        el,
        { opacity: 0, scale: 1.03 },
        {
          opacity: 0.6,
          scale: 1,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 opacity-0",
        fine ? "blueprint-grid-fine" : "blueprint-grid",
        className,
      )}
    />
  );
}
