import type { FooterColumn, NavGroup } from "@/types";
import { services } from "@/content/services";
import { siteConfig } from "@/config/site";

/** Primary header navigation. Services renders as a mega-menu. */
export const mainNav: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
      description: s.shortLine,
    })),
  },
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Services",
    links: [
      ...services.slice(0, 6).map((s) => ({
        label: s.name,
        href: `/services/${s.slug}`,
      })),
      { label: "View all services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/process" },
      { label: "Work", href: "/work" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
      { label: "Start a project", href: "/contact" },
    ],
  },
  {
    title: "Social",
    links: siteConfig.socials.map((s) => ({ label: s.label, href: s.href })),
  },
];
