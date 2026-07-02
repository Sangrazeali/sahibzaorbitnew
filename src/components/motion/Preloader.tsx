"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap/register";
import { useGSAP } from "@gsap/react";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { siteConfig } from "@/config/site";

const FLAG = "sb_preloaded";

/**
 * First-visit preloader: mono counter 000→100, wordmark reveal, clip wipe.
 * Shown once per session. Skipped entirely under reduced motion. A <noscript>
 * style hides it when JS is unavailable so content is never trapped behind it.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  // Decide before paint whether to skip (repeat visit or reduced motion).
  useIsomorphicLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(FLAG);
    if ((reduced || seen) && rootRef.current) {
      gsap.set(rootRef.current, { display: "none" });
    }
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || sessionStorage.getItem(FLAG)) return;

      document.body.style.overflow = "hidden";
      const counter = { n: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(FLAG, "1");
          document.body.style.overflow = "";
          gsap.set(root, { display: "none" });
        },
      });

      tl.to(counter, {
        n: 100,
        duration: 1.4,
        ease: "power2.inOut",
        onUpdate: () => {
          if (countRef.current)
            countRef.current.textContent = String(Math.round(counter.n)).padStart(3, "0");
        },
      })
        .from(markRef.current, { yPercent: 110, duration: 0.7, ease: "power3.out" }, 0.2)
        .to({}, { duration: 0.15 })
        .to(root, { yPercent: -100, duration: 0.8, ease: "power4.inOut" });

      return () => {
        document.body.style.overflow = "";
        tl.kill();
      };
    },
    { scope: rootRef },
  );

  return (
    <>
      <noscript>
        <style>{`.sb-preloader{display:none!important}`}</style>
      </noscript>
      <div
        ref={rootRef}
        className="sb-preloader fixed inset-0 z-[300] flex flex-col items-center justify-center bg-paper"
        aria-hidden
      >
        <span className="line-mask">
          <span
            ref={markRef}
            className="block font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl"
          >
            {siteConfig.name}
          </span>
        </span>
        <span className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">
          <span ref={countRef}>000</span> — designing &amp; engineering software
        </span>
      </div>
    </>
  );
}
