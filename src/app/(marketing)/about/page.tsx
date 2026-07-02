import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Stats } from "@/components/sections/Stats";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "SoftBuilders is a design-led software company based in Dubai, building products for clients across the GCC and around the world.",
  path: "/about",
});

const values = [
  {
    title: "Craft is non-negotiable.",
    body: "Details are the difference between fine and unforgettable.",
  },
  {
    title: "Ship, then improve.",
    body: "Working software beats perfect plans.",
  },
  {
    title: "Honesty over hype.",
    body: "We tell you what's smart, even when it's not what you hoped to hear.",
  },
  {
    title: "Own the outcome.",
    body: "We're measured by your results, not our hours.",
  },
  {
    title: "Stay curious.",
    body: "The best tool for the job changes — so we keep learning.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="// About"
        title="We're a software studio that takes craft seriously."
        intro="SoftBuilders is a design-led software company based in Dubai, building products for clients across the GCC and around the world. We exist because too much software is either beautiful but broken, or functional but joyless. We make both halves great — and we've done it across Web3, AI, gaming, SaaS, and e-commerce."
      />

      {/* Our story */}
      <Section spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.5fr_1fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{`// Our story`}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-h3 font-display font-medium leading-snug tracking-tight text-ink">
                We started SoftBuilders with a simple conviction: design and
                engineering shouldn&rsquo;t live in separate buildings. When the people
                who imagine a product and the people who build it work shoulder to
                shoulder, the result is faster, sharper, and far better. Since then
                we&rsquo;ve grown into a tight team of senior designers and engineers
                who treat every client&rsquo;s product like our own — and have shipped
                real platforms that thousands of people use.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section spacing="lg" tone="deep">
        <Container>
          <SectionHeading eyebrow="// What we believe" title="The values we build on." />
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.05}>
                <div className="flex h-full flex-col bg-surface p-7">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* How we work + Where we are */}
      <Section spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-card border border-line bg-surface p-8 shadow-card sm:p-10">
                <Eyebrow>{`// How we work`}</Eyebrow>
                <RevealText
                  as="h2"
                  className="mt-5 font-display text-h3 font-semibold tracking-tight text-ink"
                >
                  A clear, proven way of working.
                </RevealText>
                <p className="mt-4 flex-1 leading-relaxed text-ink-muted">
                  No mystery, no chaos — just a process that keeps you informed and the
                  product moving, from discovery to scale.
                </p>
                <div className="mt-6">
                  <Button href="/process" variant="outline">
                    See the full process
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-card border border-line bg-ink p-8 text-paper sm:p-10">
                <div>
                  <Eyebrow invert>{`// Where we are`}</Eyebrow>
                  <RevealText
                    as="h2"
                    className="mt-5 font-display text-h3 font-semibold tracking-tight text-paper"
                  >
                    Dubai, UAE — working worldwide.
                  </RevealText>
                  <p className="mt-4 leading-relaxed text-paper/70">
                    Working with clients worldwide, across GCC and European time zones.
                  </p>
                </div>
                <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-accent-2">
                  Built in Dubai · Shipping worldwide.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Stats withEyebrow />
      <CTABand />
    </>
  );
}
