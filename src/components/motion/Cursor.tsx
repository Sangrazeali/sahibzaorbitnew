"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Custom cursor: a precise dot + a trailing ring that grows over interactive
 * elements and shows a contextual label from `data-cursor` / `data-cursor-label`.
 * Desktop fine-pointer only; never rendered on touch or under reduced motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const reduced = useReducedMotion();
  const fine = useMediaQuery("(pointer: fine)");
  const enabled = !reduced && fine;

  useGSAP(
    () => {
      if (!enabled || !dotRef.current || !ringRef.current) return;
      const dot = dotRef.current;
      const ring = ringRef.current;

      const dotX = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3.out" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3.out" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

      gsap.set([dot, ring], { autoAlpha: 0 });
      let shown = false;

      const onMove = (e: PointerEvent) => {
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
        if (!shown) {
          shown = true;
          gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
        }

        const target = (e.target as HTMLElement)?.closest<HTMLElement>(
          "a, button, [data-cursor]",
        );
        const nextLabel = target?.dataset.cursorLabel ?? "";
        const active = Boolean(target);
        gsap.to(ring, {
          scale: active ? (nextLabel ? 2.6 : 1.7) : 1,
          borderColor: active
            ? "var(--color-accent)"
            : "color-mix(in srgb, var(--color-ink) 35%, transparent)",
          duration: 0.3,
          ease: "power3.out",
        });
        setLabel(nextLabel);
      };

      const onLeaveWindow = () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 });

      window.addEventListener("pointermove", onMove);
      document.documentElement.addEventListener("pointerleave", onLeaveWindow);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      };
    },
    { dependencies: [enabled] },
  );

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200] hidden lg:block">
      <div
        ref={ringRef}
        className="absolute -left-4 -top-4 flex h-8 w-8 items-center justify-center rounded-full border"
        style={{ borderColor: "color-mix(in srgb, var(--color-ink) 35%, transparent)" }}
      >
        {label ? (
          <span className="font-mono text-[7px] uppercase tracking-wider text-accent">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-ink"
      />
    </div>
  );
}
