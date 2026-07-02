import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";
import { techStack } from "@/content/clients";

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <Marquee duration={48} reverse={reverse}>
      {items.map((t) => (
        <span
          key={t}
          className="inline-flex items-center rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-sm text-ink-muted"
        >
          {t}
        </span>
      ))}
    </Marquee>
  );
}

export function TechStack() {
  const half = Math.ceil(techStack.length / 2);
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="// 08 — Our toolkit"
          title="Modern tools, chosen on merit."
          intro="We pick the right stack for the job, not the trendy one. Typical toolkit: React, Next.js, TypeScript, React Native, Node.js, Python, Solidity, PostgreSQL, AWS, Docker, and more."
        />
      </Container>
      <Reveal className="mt-12 flex flex-col gap-4">
        <Row items={techStack.slice(0, half)} />
        <Row items={techStack.slice(half)} reverse />
      </Reveal>
    </Section>
  );
}
