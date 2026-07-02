import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";

interface CTABandProps {
  heading?: string;
  body?: string;
  cta?: { label: string; href: string };
}

/** Reusable closing call-to-action band. Paper panel with a drawn-in grid. */
export function CTABand({
  heading = "Have a product to build? Let's start.",
  body = "Tell us what you're working on. We'll come back with honest next steps within one business day.",
  cta = { label: "Start a project", href: "/contact" },
}: CTABandProps) {
  return (
    <Section spacing="md">
      <Container>
        <div className="relative overflow-hidden rounded-card border border-line bg-surface px-6 py-16 text-center shadow-card sm:px-12 sm:py-24">
          <BlueprintGrid />
          <div className="accent-mesh pointer-events-none absolute inset-0 opacity-70" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <RevealText
              as="h2"
              className="font-display text-display font-semibold tracking-tight text-ink"
            >
              {heading}
            </RevealText>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-5 max-w-xl text-lead leading-relaxed text-ink-muted">
                {body}
              </p>
            </Reveal>
            <Reveal delay={0.18} className="mt-9 flex justify-center">
              <MagneticButton href={cta.href} variant="accentSolid" size="lg">
                {cta.label}
                <ArrowRight size={18} />
              </MagneticButton>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
