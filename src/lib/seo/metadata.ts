import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetaInput {
  title?: string;
  description?: string;
  path?: string; // e.g. "/services/web-development"
  /** Override the OG image; defaults to the dynamic opengraph-image route. */
  ogImage?: string;
}

const baseUrl = siteConfig.url;

/** Centralised metadata builder. Per-page calls pass overrides; defaults here. */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  ogImage,
}: PageMetaInput = {}): Metadata {
  const fullTitle = title ? `${title} — ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.shortDescription} · Dubai`;
  const url = new URL(path, baseUrl).toString();
  const images = ogImage ? [{ url: ogImage }] : undefined;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url,
      locale: "en_US",
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images ? { images } : {}),
    },
  };
}

/** Root-level metadata (used by app/layout.tsx). */
export const rootMetadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.shortDescription} · Dubai`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "software development company Dubai",
    "Web3 development agency UAE",
    "custom software development",
    "UI UX design Dubai",
    "AI development",
    "mobile app development",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    url: baseUrl,
  },
  twitter: { card: "summary_large_image" },
};
