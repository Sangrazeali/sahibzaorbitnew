import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
}

/** Consistent hero for inner pages. Clears the fixed header and draws the grid. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  align = "left",
}: PageHeroProps) {
  const centered = align === "center";
  return (
    <section className="relative overflow-hidden border-b border-line pb-14 pt-32 sm:pb-20 sm:pt-44">
      <BlueprintGrid />
      <div className="accent-mesh pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <Container className="relative">
        <div className={cn("max-w-4xl", centered && "mx-auto text-center")}>
          <Reveal>
            <Eyebrow className={cn(centered && "justify-center")}>{eyebrow}</Eyebrow>
          </Reveal>
          <RevealText
            as="h1"
            className="mt-6 font-display text-display font-semibold tracking-tight text-ink"
            stagger={0.1}
          >
            {title}
          </RevealText>
          {intro && (
            <Reveal delay={0.12}>
              <p
                className={cn(
                  "mt-6 max-w-2xl text-lead leading-relaxed text-ink-muted",
                  centered && "mx-auto",
                )}
              >
                {intro}
              </p>
            </Reveal>
          )}
          {children && <div className="mt-9">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
