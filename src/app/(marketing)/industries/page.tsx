import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description:
    "We've built across many sectors — FinTech, Web3, gaming, e-commerce, healthcare, EdTech, PropTech, and logistics. Depth where it counts.",
  path: "/industries",
});

export default function IndustriesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <PageHero
        eyebrow="// Industries"
        title="Where we go deep"
        intro="We've built across many sectors, and depth matters — knowing an industry's quirks, regulations, and users makes for better software. These are areas where we bring real experience."
      />
      <IndustriesGrid withHeading={false} />
      <CTABand />
    </>
  );
}
