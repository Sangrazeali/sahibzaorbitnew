import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getIndustry, industries } from "@/content/industries";
import { getWorkByIndustry } from "@/content/work";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { WorkCard } from "@/components/cards/WorkCard";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return buildMetadata({
    title: `${industry.name} software`,
    description: industry.blurb,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related = getWorkByIndustry(slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${slug}` },
        ])}
      />

      <PageHero
        eyebrow="// Industry"
        title={industry.name}
        intro={industry.blurb}
      />

      {/* Use cases */}
      <Section spacing="lg">
        <Container>
          <SectionHeading eyebrow="// Where we help" title="What we build here." />
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {industry.useCases.map((u, i) => (
              <Reveal key={u} delay={(i % 3) * 0.05}>
                <div className="flex items-center gap-4 bg-surface p-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <Check size={16} />
                  </span>
                  <span className="font-medium text-ink">{u}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Related work */}
      {related.length > 0 && (
        <Section spacing="lg" tone="deep">
          <Container>
            <SectionHeading eyebrow="// Related work" title="Work in this space." />
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((study, i) => (
                <Reveal key={study.slug} delay={(i % 3) * 0.06}>
                  <WorkCard study={study} className="h-full" />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <CTABand />
    </>
  );
}
