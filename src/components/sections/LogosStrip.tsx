import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { clients } from "@/content/clients";

export function LogosStrip() {
  return (
    <Section spacing="sm" className="border-y border-line">
      <Container>
        <Reveal>
          <p className="text-center font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Trusted by teams building the next thing
          </p>
        </Reveal>
      </Container>
      <Reveal className="mt-8">
        <Marquee duration={36}>
          {clients.map((name) => (
            <span
              key={name}
              className="font-display text-xl font-medium tracking-tight text-ink/35 transition-colors hover:text-ink/70 sm:text-2xl"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </Reveal>
    </Section>
  );
}
