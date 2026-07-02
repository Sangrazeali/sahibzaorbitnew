import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    title: "Design-led, engineering-deep.",
    body: "One team owns the experience end to end — no handoff gaps, no “that can't be built.”",
  },
  {
    title: "Senior by default.",
    body: "You work with people who've shipped, not a junior bench learning on your budget.",
  },
  {
    title: "Built to scale.",
    body: "Clean architecture, real testing, and infrastructure that holds up when traffic does.",
  },
  {
    title: "Straight talk, on time.",
    body: "Clear scope, honest timelines, and weekly progress you can actually see.",
  },
];

export function WhyUs() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="// 03 — Why teams choose us"
          title="Reasons teams keep building with us."
        />
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06}>
              <div className="flex h-full flex-col bg-surface p-7 sm:p-9">
                <span className="font-mono text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-h3 font-semibold tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
