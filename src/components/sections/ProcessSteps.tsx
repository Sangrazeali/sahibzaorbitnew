import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { processSteps } from "@/content/process";

export function ProcessSteps() {
  return (
    <Section spacing="lg" tone="ink">
      <Container>
        <SectionHeading
          invert
          eyebrow="// 04 — How we work"
          title="A process built for clarity and speed."
          aside={
            <Button href="/process" variant="outline" size="lg" className="border-white/20 text-paper hover:border-paper hover:bg-white/5">
              See the full process
              <ArrowRight size={18} />
            </Button>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.06}>
              <div className="flex h-full flex-col bg-ink p-6 lg:p-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm text-accent-2">{step.n}</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">
                  {step.short}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
