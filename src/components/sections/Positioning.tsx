import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

export function Positioning() {
  return (
    <Section spacing="lg">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>{`// 01 — Who we are`}</Eyebrow>
            </Reveal>
            <RevealText
              as="h2"
              className="mt-5 font-display text-h2 font-semibold tracking-tight text-ink"
            >
              A design studio and an engineering team, under one roof.
            </RevealText>
          </div>
          <Reveal as="div" delay={0.1} className="lg:pt-2">
            <p className="text-lead leading-relaxed text-ink-muted">
              Most agencies are great at one half of the job — beautiful design
              that&rsquo;s hard to ship, or solid code that no one enjoys using.
              SoftBuilders does both. Our designers and engineers work in the same
              room, on the same goals, so what we draw is what we build, and what we
              build performs. We&rsquo;ve shipped Web3 platforms, AI tools, gaming and
              creator ecosystems, SaaS dashboards, and e-commerce — and we treat every
              project like it has our name on it. Because it does.
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
