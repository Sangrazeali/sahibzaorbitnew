import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { processSteps } from "@/content/process";

export const metadata: Metadata = buildMetadata({
  title: "Process",
  description:
    "How we turn ideas into shipped products — a clear, proven way of working that keeps you informed and the product moving, step by step.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />
      <PageHero
        eyebrow="// Process"
        title="How we turn ideas into shipped products."
        intro="No mystery, no chaos — just a clear, proven way of working that keeps you informed and the product moving. Here's what working with SoftBuilders looks like, step by step."
      />

      <Section spacing="lg">
        <Container>
          <div className="border-t border-line">
            {processSteps.map((step) => (
              <Reveal key={step.n}>
                <article className="grid grid-cols-1 gap-8 border-b border-line py-12 lg:grid-cols-[0.5fr_1fr] lg:gap-16">
                  <div className="flex items-start gap-5">
                    <span className="font-display text-5xl font-semibold tracking-tight text-accent/30">
                      {step.n}
                    </span>
                    <div>
                      <h2 className="font-display text-h3 font-semibold tracking-tight text-ink">
                        {step.title}
                      </h2>
                      <span className="mt-2 inline-block font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                        {step.duration}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-lead leading-relaxed text-ink-muted">
                      {step.detail}
                    </p>
                    <div className="mt-6 rounded-md border border-line bg-surface p-5">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                        You get
                      </span>
                      <p className="mt-2 font-medium text-ink">{step.youGet}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
