import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { SectionHeading } from "./SectionHeading";
import { industries } from "@/content/industries";

export function IndustriesGrid({
  withHeading = true,
  tone = "paper",
}: {
  withHeading?: boolean;
  tone?: "paper" | "deep";
}) {
  return (
    <Section spacing="lg" tone={tone}>
      <Container>
        {withHeading && (
          <SectionHeading
            eyebrow="// 07 — Industries"
            title="Depth where it counts."
            intro="We've built across many sectors, and depth matters — knowing an industry's quirks, regulations, and users makes for better software."
          />
        )}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <Reveal key={industry.slug} delay={(i % 4) * 0.05}>
              <IndustryCard industry={industry} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
