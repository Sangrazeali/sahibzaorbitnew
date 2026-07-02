import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getCaseStudy, work } from "@/content/work";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, caseStudyJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return buildMetadata({
    title: `${study.client} — ${study.title}`,
    description: study.summary,
    path: `/work/${slug}`,
  });
}

function Block({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 border-t border-line py-12 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2 className="mt-4 font-display text-h3 font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>
      <Reveal>
        <p className="text-lead leading-relaxed text-ink-muted">{children}</p>
      </Reveal>
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const industry = getIndustry(study.industry);
  const serviceNames = study.services
    .map((s) => getService(s)?.name)
    .filter(Boolean) as string[];

  const index = work.findIndex((w) => w.slug === slug);
  const next = work[(index + 1) % work.length];
  const coral = study.accent === "coral";

  return (
    <>
      <JsonLd data={caseStudyJsonLd(study)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: study.title, path: `/work/${slug}` },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pb-12 pt-32 sm:pt-44">
        <BlueprintGrid />
        <Container className="relative">
          <Reveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
            >
              <ArrowLeft size={16} /> All work
            </Link>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            <span>{study.client}</span>
            <span aria-hidden>·</span>
            <span>{study.year}</span>
            {industry && (
              <>
                <span aria-hidden>·</span>
                <span>{industry.name}</span>
              </>
            )}
          </div>
          <RevealText
            as="h1"
            className="mt-5 max-w-4xl font-display text-display font-semibold tracking-tight text-ink"
          >
            {study.title}
          </RevealText>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-lead leading-relaxed text-ink-muted">
              {study.summary}
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-6 flex flex-wrap gap-2">
            {serviceNames.map((n) => (
              <Tag key={n} variant="mono">
                {n}
              </Tag>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Lead visual */}
      <Container className="-mt-px">
        <Reveal>
          <div
            className={cn(
              "relative mt-12 aspect-[21/9] overflow-hidden rounded-card border border-line",
              coral
                ? "bg-[radial-gradient(120%_120%_at_15%_0%,#fff_0%,#ffe9e2_45%,#ffd2c4_100%)]"
                : "bg-[radial-gradient(120%_120%_at_15%_0%,#fff_0%,#ecebff_45%,#d6d1ff_100%)]",
            )}
          >
            <div className="blueprint-grid-fine absolute inset-0 opacity-40" aria-hidden />
            <span className="absolute bottom-8 left-8 font-display text-5xl font-semibold tracking-tight text-ink/70 sm:text-7xl">
              {study.client}
            </span>
          </div>
        </Reveal>
      </Container>

      {/* Narrative */}
      <Section spacing="lg">
        <Container>
          <Block label="// The challenge" title="The problem we set out to solve.">
            {study.challenge}
          </Block>
          <Block label="// Our approach" title="How we worked.">
            {study.approach}
          </Block>
          <Block label="// What we built" title="The product we shipped.">
            {study.build}
          </Block>
        </Container>
      </Section>

      {/* Results */}
      <Section spacing="lg" tone="ink">
        <Container>
          <Eyebrow invert>{`// Results`}</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 max-w-2xl font-display text-h2 font-semibold tracking-tight text-paper"
          >
            {study.results}
          </RevealText>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-white/10 bg-white/10 sm:grid-cols-3">
            {study.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.06}>
                <div className="bg-ink p-8">
                  <div
                    className={cn(
                      "font-display text-display font-semibold tracking-tight",
                      coral ? "text-accent-2" : "text-accent",
                    )}
                  >
                    {m.value}
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
                    {m.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Tech used */}
      <Section spacing="md">
        <Container>
          <Eyebrow>{`// Tech used`}</Eyebrow>
          <Reveal className="mt-6 flex flex-wrap gap-3">
            {study.tech.map((t) => (
              <Tag key={t} className="text-base">
                {t}
              </Tag>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Next project */}
      <Section spacing="md" tone="deep">
        <Container>
          <Link
            href={`/work/${next.slug}`}
            data-cursor
            data-cursor-label="Next"
            className="group flex flex-col gap-2 rounded-card border border-line bg-surface p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                Next project
              </span>
              <div className="mt-2 font-display text-h3 font-semibold tracking-tight text-ink">
                {next.title}
              </div>
            </div>
            <ArrowRight
              size={28}
              className="text-accent transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
