import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SectionHeading } from "./SectionHeading";
import { services } from "@/content/services";

interface ServicesGridProps {
  withHeading?: boolean;
  withCta?: boolean;
  tone?: "paper" | "deep";
}

export function ServicesGrid({
  withHeading = true,
  withCta = true,
  tone = "deep",
}: ServicesGridProps) {
  return (
    <Section spacing="lg" tone={tone}>
      <Container>
        {withHeading && (
          <SectionHeading
            eyebrow="// 02 — What we do"
            title="Everything it takes to get from idea to launch — and beyond."
            className="max-w-3xl"
          />
        )}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.05}>
              <ServiceCard service={service} index={i} className="h-full" />
            </Reveal>
          ))}
        </div>
        {withCta && (
          <Reveal className="mt-12 flex justify-center">
            <Button href="/services" variant="outline" size="lg">
              Explore all services
              <ArrowRight size={18} />
            </Button>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
