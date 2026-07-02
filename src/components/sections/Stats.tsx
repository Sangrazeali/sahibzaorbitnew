import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/content/stats";

export function Stats({ withEyebrow = true }: { withEyebrow?: boolean }) {
  return (
    <Section spacing="md" tone="deep">
      <Container>
        {withEyebrow && (
          <Reveal>
            <Eyebrow>{`// 06 — By the numbers`}</Eyebrow>
          </Reveal>
        )}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="flex h-full flex-col bg-surface p-7 sm:p-9">
                <div className="font-display text-display font-semibold tracking-tight text-ink">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
