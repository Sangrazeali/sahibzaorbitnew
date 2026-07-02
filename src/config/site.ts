export const siteConfig = {
  name: "SoftBuilders",
  legalName: "SoftBuilders Software Design LLC",
  // Used for canonical URLs, sitemap, OG. Override with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://softbuilders.com",
  shortDescription: "Software Design & Engineering · Dubai",
  description:
    "SoftBuilders is the design-led engineering partner for teams who want products that look world-class and work even better. Web, mobile, Web3, and AI — designed and built to ship.",
  tagline: "We design and build software that ships.",
  location: "Dubai, UAE",
  foundedYear: 2018,
  email: "hello@softbuilders.com",
  careersEmail: "careers@softbuilders.com",
  phone: "+971 4 000 0000",
  address: {
    street: "Business Bay",
    city: "Dubai",
    country: "United Arab Emirates",
  },
  timezone: "Asia/Dubai", // GST (UTC+4)
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/softbuilders" },
    { label: "X", href: "https://x.com/softbuilders" },
    { label: "GitHub", href: "https://github.com/softbuilders" },
    { label: "Dribbble", href: "https://dribbble.com/softbuilders" },
    { label: "Instagram", href: "https://instagram.com/softbuilders" },
  ],
  telemetry: {
    status: "OPERATIONAL",
    shippingSince: 2018,
  },
} as const;

export type SiteConfig = typeof siteConfig;
