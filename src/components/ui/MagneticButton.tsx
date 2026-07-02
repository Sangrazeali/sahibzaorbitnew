"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Button, type ButtonSize, type ButtonVariant } from "./Button";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Max travel in px. */
  strength?: number;
}

/** Button that drifts toward the cursor within a capped radius (desktop only). */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  strength = 14,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = useMediaQuery("(pointer: fine)");
  const enabled = !reduced && fine;

  useGSAP(
    () => {
      if (!enabled || !wrapRef.current || !innerRef.current) return;
      const wrap = wrapRef.current;
      const xTo = gsap.quickTo(innerRef.current, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(innerRef.current, "y", { duration: 0.5, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        const relX = e.clientX - (r.left + r.width / 2);
        const relY = e.clientY - (r.top + r.height / 2);
        xTo(gsap.utils.clamp(-strength, strength, relX * 0.4));
        yTo(gsap.utils.clamp(-strength, strength, relY * 0.4));
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      return () => {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
      };
    },
    { dependencies: [enabled, strength], scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className="inline-block">
      <div ref={innerRef} className="inline-block will-change-transform">
        {href ? (
          <Button href={href} variant={variant} size={size} className={className}>
            {children}
          </Button>
        ) : (
          <Button onClick={onClick} variant={variant} size={size} className={className}>
            {children}
          </Button>
        )}
      </div>
    </div>
  );
}
