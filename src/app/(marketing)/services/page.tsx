import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "SoftBuilders covers the full product lifecycle — strategy, design, engineering, testing, and growth. Explore our 12 services.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="// Services"
        title="What we do"
        intro="SoftBuilders covers the full product lifecycle — strategy, design, engineering, testing, and growth. Whether you need a complete product team or a specialist to close a gap, here's how we can help. Every engagement is scoped to your goals, with senior people on the work from day one."
      />
      <ServicesGrid withHeading={false} withCta={false} tone="paper" />
      <CTABand />
    </>
  );
}
