import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { work } from "@/content/work";

export const metadata: Metadata = buildMetadata({
  title: "Work",
  description:
    "A look at products we've designed and built — each started as a conversation and shipped as something real.",
  path: "/work",
});

export default function WorkIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <PageHero
        eyebrow="// Work"
        title="Selected work"
        intro="A look at products we've designed and built. Each one started as a conversation and shipped as something real."
      />
      <Section spacing="lg">
        <Container>
          <WorkGrid studies={work} />
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
