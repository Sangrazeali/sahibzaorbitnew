import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/content/services";
import { getWorkByService } from "@/content/work";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CTABand } from "@/components/sections/CTABand";
import { WorkCard } from "@/components/cards/WorkCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.name,
    description: `${service.tagline} ${service.shortLine}`,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getWorkByService(slug);
  const Icon = service.icon;

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${slug}` },
        ])}
      />

      {/* 1 — Hero */}
      <section className="relative overflow-hidden border-b border-line pb-16 pt-32 sm:pt-44">
        <BlueprintGrid />
        <div className="accent-mesh pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Reveal>
                <Eyebrow>{`// Service`}</Eyebrow>
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 font-display text-display font-semibold tracking-tight text-ink"
              >
                {service.name}
              </RevealText>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-xl text-lead leading-relaxed text-ink-muted">
                  {service.tagline}
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-8">
                <MagneticButton href="/contact" variant="primary" size="lg">
                  Start a project
                  <ArrowRight size={18} />
                </MagneticButton>
              </Reveal>
            </div>
            <Reveal delay={0.25} className="hidden lg:block">
              <div className="relative rounded-card border border-line bg-surface/80 p-9 shadow-card-hover backdrop-blur">
                <span className="grid h-16 w-16 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Icon size={30} />
                </span>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tech.slice(0, 5).map((t) => (
                    <Tag key={t} variant="mono">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2 — Overview */}
      <Section spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.5fr_1fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{`// Overview`}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-h3 font-display font-medium leading-snug tracking-tight text-ink">
                {service.overview}
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 3 — What we do */}
      <Section spacing="lg" tone="deep">
        <Container>
          <SectionHeading eyebrow="// What we do" title="Capabilities" />
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-2">
            {service.capabilities.map((cap, i) => (
              <Reveal key={cap} delay={(i % 2) * 0.04}>
                <div className="flex items-center gap-4 bg-surface p-5 sm:p-6">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <Check size={16} />
                  </span>
                  <span className="font-medium text-ink">{cap}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4 — Our approach */}
      <Section spacing="lg">
        <Container>
          <SectionHeading eyebrow="// Our approach" title="How we deliver it." />
          <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.approach.map((step, i) => (
              <Reveal key={step.n} delay={(i % 3) * 0.05} as="li">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card">
                  <span className="font-mono text-sm text-accent">{step.n}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 5 — Tech & tools */}
      <Section spacing="md" tone="deep">
        <Container>
          <SectionHeading eyebrow="// Tech & tools" title="The toolkit for this work." />
          <Reveal className="mt-10 flex flex-wrap gap-3">
            {service.tech.map((t) => (
              <Tag key={t} variant="default" className="text-base">
                {t}
              </Tag>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* 6 — What you get */}
      <Section spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>{`// What you get`}</Eyebrow>
              <h2 className="mt-5 font-display text-h3 font-semibold tracking-tight text-ink">
                Deliverables
              </h2>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-ink-muted">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-line bg-ink p-8 text-paper sm:p-10">
              <Eyebrow invert>{`// Outcomes`}</Eyebrow>
              <h2 className="mt-5 font-display text-h3 font-semibold tracking-tight text-paper">
                What it adds up to
              </h2>
              <ul className="mt-6 space-y-3">
                {service.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-paper/80">
                    <ArrowRight size={18} className="mt-0.5 shrink-0 text-accent-2" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* 7 — Related work */}
      {related.length > 0 && (
        <Section spacing="lg" tone="deep">
          <Container>
            <SectionHeading eyebrow="// Related work" title="Where we've done this." />
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((study, i) => (
                <Reveal key={study.slug} delay={(i % 3) * 0.06}>
                  <WorkCard study={study} className="h-full" />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* 8 — FAQ */}
      <Section spacing="lg">
        <Container size="narrow">
          <SectionHeading eyebrow="// FAQ" title="Common questions." className="mb-10" />
          <FaqAccordion faqs={service.faqs} />
          <Reveal className="mt-10">
            <Button href="/services" variant="ghost">
              ← All services
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* 9 — CTA */}
      <CTABand />
    </>
  );
}
