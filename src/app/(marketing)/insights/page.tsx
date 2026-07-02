import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PostCard } from "@/components/cards/PostCard";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { posts } from "@/content/insights";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description:
    "Practical thinking on design, engineering, Web3, AI, and shipping products — from the people doing the work.",
  path: "/insights",
});

export default function InsightsIndexPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <PageHero
        eyebrow="// Insights"
        title="Notes on building software well."
        intro="Practical thinking on design, engineering, Web3, AI, and shipping products — from the people doing the work."
      />
      <Section spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.06}>
                <PostCard post={post} className="h-full" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
