import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WorkCard } from "@/components/cards/WorkCard";
import { SectionHeading } from "./SectionHeading";
import { work } from "@/content/work";

export function WorkTeaser() {
  const featured = work.slice(0, 3);
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="// 05 — Selected work"
          title="Products we're proud of."
          aside={
            <Button href="/work" variant="outline" size="lg">
              View all work
              <ArrowRight size={18} />
            </Button>
          }
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((study, i) => (
            <Reveal key={study.slug} delay={(i % 3) * 0.06}>
              <WorkCard study={study} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
