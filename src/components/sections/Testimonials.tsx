import { Quote } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  return (
    <Section spacing="lg" tone="deep">
      <Container>
        <SectionHeading eyebrow="// 09 — Words from clients" title="What it's like to work with us." />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.06}>
              <figure className="flex h-full flex-col rounded-card border border-line bg-surface p-7 shadow-card sm:p-9">
                <Quote className="text-accent/30" size={32} aria-hidden />
                <blockquote className="mt-4 flex-1 text-lead leading-relaxed text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <div className="font-medium text-ink">{t.name}</div>
                  <div className="text-sm text-ink-muted">
                    {t.role}, {t.company}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
