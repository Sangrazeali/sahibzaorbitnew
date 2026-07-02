import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Build things you're proud of, with people who care. We're a small senior team that ships real products and respects each other's craft.",
  path: "/careers",
});

const whyJoin = [
  "Senior, autonomous work",
  "Real impact on real products",
  "Modern stack & tools",
  "Learning budget & growth",
  "Flexible, respectful culture",
  "Dubai base, global clients",
];

const hiringSteps = [
  { n: "01", title: "Intro chat", body: "A short, friendly conversation to see if there's a fit." },
  { n: "02", title: "Practical task or portfolio review", body: "Real work over whiteboard puzzles." },
  { n: "03", title: "Team conversation", body: "Meet the people you'd work with." },
  { n: "04", title: "Offer", body: "Clear terms, quick turnaround. We respect your time." },
];

/** No open roles right now — populate this array when hiring. */
const openRoles: { title: string; type: string; location: string }[] = [];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <PageHero
        eyebrow="// Careers"
        title="Build things you're proud of, with people who care."
        intro="We're a small senior team that ships real products and respects each other's craft. If you want ownership, hard problems, and teammates who hold a high bar, you'll fit in here."
      >
        <Button href={`mailto:${siteConfig.careersEmail}`} variant="primary" size="lg">
          Send us your work
          <ArrowUpRight size={18} />
        </Button>
      </PageHero>

      {/* Why join */}
      <Section spacing="lg">
        <Container>
          <SectionHeading eyebrow="// Why join" title="What it's like here." />
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {whyJoin.map((w, i) => (
              <Reveal key={w} delay={(i % 3) * 0.05}>
                <div className="flex h-full items-center gap-4 bg-surface p-7">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-ink">{w}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* How we hire */}
      <Section spacing="lg" tone="deep">
        <Container>
          <SectionHeading
            eyebrow="// How we hire"
            title="A short, honest process."
            intro="We respect your time — no endless rounds, no trick questions."
          />
          <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((s, i) => (
              <Reveal key={s.n} delay={(i % 4) * 0.05} as="li">
                <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card">
                  <span className="font-mono text-sm text-accent">{s.n}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Open roles */}
      <Section spacing="lg">
        <Container>
          <SectionHeading eyebrow="// Open roles" title="Where we're hiring." />
          <div className="mt-12">
            {openRoles.length > 0 ? (
              <ul className="border-t border-line">
                {openRoles.map((role) => (
                  <li key={role.title}>
                    <a
                      href={`mailto:${siteConfig.careersEmail}?subject=${encodeURIComponent(role.title)}`}
                      className="group flex items-center justify-between gap-4 border-b border-line py-6 transition-colors hover:text-accent"
                    >
                      <span className="font-display text-h3 font-semibold tracking-tight text-ink group-hover:text-accent">
                        {role.title}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        {role.type} · {role.location}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Reveal>
                <div className="rounded-card border border-dashed border-line-strong bg-surface p-10 text-center sm:p-14">
                  <h3 className="font-display text-h3 font-semibold tracking-tight text-ink">
                    No open roles right now
                  </h3>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-muted">
                    But we&rsquo;re always glad to meet talented people. Send your work
                    to{" "}
                    <a
                      href={`mailto:${siteConfig.careersEmail}`}
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {siteConfig.careersEmail}
                    </a>
                    .
                  </p>
                  <div className="mt-8 flex justify-center">
                    <Button
                      href={`mailto:${siteConfig.careersEmail}`}
                      variant="primary"
                      size="lg"
                    >
                      Send us your work
                      <ArrowUpRight size={18} />
                    </Button>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </Section>

      <CTABand
        heading="Don't see your role? Reach out anyway."
        body="We're always glad to meet talented designers and engineers who hold a high bar."
        cta={{ label: "Send us your work", href: `mailto:${siteConfig.careersEmail}` }}
      />
    </>
  );
}
