import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";
import { ContactForm } from "@/components/sections/ContactForm";
import { TelemetryStrip } from "@/components/layout/TelemetryStrip";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Tell us about your project — what you're building, where you are with it, and what success looks like. We reply within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="relative overflow-hidden pt-32 sm:pt-44">
        <BlueprintGrid />
        <div className="accent-mesh pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative">
          <Reveal>
            <Eyebrow>{`// Contact`}</Eyebrow>
          </Reveal>
          <RevealText
            as="h1"
            className="mt-6 max-w-3xl font-display text-display font-semibold tracking-tight text-ink"
          >
            Let&rsquo;s build something.
          </RevealText>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-lead leading-relaxed text-ink-muted">
              Tell us about your project — what you&rsquo;re building, where you are
              with it, and what success looks like. We read every message and reply
              within one business day with honest next steps.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={0.1} as="aside" className="flex flex-col gap-8">
              <div>
                <Eyebrow>{`// Direct`}</Eyebrow>
                <ul className="mt-5 space-y-4">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="group flex items-center gap-3 text-ink transition-colors hover:text-accent"
                    >
                      <Mail size={18} className="text-accent" />
                      <span className="font-mono text-sm">{siteConfig.email}</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-ink-muted">
                    <MapPin size={18} className="text-accent" />
                    <span className="text-sm">
                      {siteConfig.address.street}, {siteConfig.location}
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <Eyebrow>{`// Social`}</Eyebrow>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {siteConfig.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto rounded-card border border-line bg-surface p-6">
                <TelemetryStrip />
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Built in Dubai · Shipping worldwide.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
