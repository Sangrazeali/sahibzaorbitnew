import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
  as?: "h1" | "h2";
  /** Slot for a CTA or aside, right-aligned on wide screens. */
  aside?: ReactNode;
}

/** Eyebrow + masked heading + optional intro. Used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  invert,
  className,
  as = "h2",
  aside,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        aside && "md:flex-row md:items-end md:justify-between md:gap-12",
        className,
      )}
    >
      <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
        {eyebrow && (
          <Reveal>
            <Eyebrow invert={invert} className={cn(centered && "justify-center")}>
              {eyebrow}
            </Eyebrow>
          </Reveal>
        )}
        <RevealText
          as={as}
          className={cn(
            "mt-5 font-display font-semibold tracking-tight",
            as === "h1" ? "text-display" : "text-h2",
            invert ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </RevealText>
        {intro && (
          <Reveal as="div" delay={0.1}>
            <p
              className={cn(
                "mt-5 text-lead leading-relaxed",
                invert ? "text-paper/70" : "text-ink-muted",
              )}
            >
              {intro}
            </p>
          </Reveal>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
