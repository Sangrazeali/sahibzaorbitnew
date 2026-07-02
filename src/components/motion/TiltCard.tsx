"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
}

/** Cursor-driven 3D tilt, capped to a few degrees. Off on touch / reduced motion. */
export function TiltCard({ children, className, max = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = useMediaQuery("(pointer: fine)");
  const enabled = !reduced && fine;

  useGSAP(
    () => {
      const el = ref.current;
      if (!enabled || !el) return;
      const rotX = gsap.quickTo(el, "rotateX", { duration: 0.5, ease: "power3.out" });
      const rotY = gsap.quickTo(el, "rotateY", { duration: 0.5, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rotY(px * max * 2);
        rotX(-py * max * 2);
      };
      const onLeave = () => {
        rotX(0);
        rotY(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { dependencies: [enabled, max], scope: ref },
  );

  return (
    <div
      ref={ref}
      className={cn("[transform-style:preserve-3d] [perspective:900px]", className)}
    >
      {children}
    </div>
  );
}
