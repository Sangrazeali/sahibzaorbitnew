"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  /** Fade the edges into the background. */
  fade?: boolean;
}

/**
 * Seamless marquee. Content is duplicated and translated -50% so the loop is
 * gapless. Pauses on hover; honors reduced motion (stops moving).
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
  fade = true,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden",
        fade &&
          "[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className="flex shrink-0 items-center gap-10 pr-10 [animation:var(--animate-marquee)] group-hover:[animation-play-state:paused] motion-reduce:[animation:none]"
          style={{
            // @ts-expect-error custom property
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
