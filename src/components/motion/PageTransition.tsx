"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Persists across template remounts so we can skip the wipe on the very first load.
let firstLoad = true;

/**
 * Route enter transition. On client navigations an accent panel covers the new
 * route (set before paint, so no flash) then wipes up, and the content rises in.
 * On first load and under reduced motion the wipe is skipped.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const pathname = usePathname();

  useGSAP(
    () => {
      const content = contentRef.current;
      const overlay = overlayRef.current;
      if (!content) return;

      if (reduced) {
        gsap.set(content, { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline();
      if (!firstLoad && overlay) {
        tl.set(overlay, { yPercent: 0, autoAlpha: 1 })
          .to(overlay, { yPercent: -100, duration: 0.55, ease: "power4.inOut" })
          .set(overlay, { autoAlpha: 0 });
      }
      tl.from(
        content,
        { opacity: 0, y: 18, duration: 0.6, ease: "power3.out" },
        firstLoad ? 0 : "-=0.25",
      );
      firstLoad = false;
    },
    { dependencies: [pathname], scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <div
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[150] bg-accent"
        style={{ transform: "translateY(-100%)", visibility: "hidden" }}
      />
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
