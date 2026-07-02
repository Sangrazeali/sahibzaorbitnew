import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ApproachStep {
  n: string;
  title: string;
}

export interface Service {
  slug: string;
  name: string;
  /** Short label for the home grid (one line). */
  shortLine: string;
  tagline: string;
  /** 1–3 paragraphs. */
  overview: string;
  icon: LucideIcon;
  capabilities: string[];
  approach: ApproachStep[];
  tech: string[];
  deliverables: string[];
  outcomes: string[];
  faqs: FaqItem[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  summary: string;
  services: string[]; // service slugs
  industry: string; // industry slug
  year: number;
  role: string;
  challenge: string;
  approach: string;
  build: string;
  results: string;
  metrics: CaseStudyMetric[];
  tech: string[];
  accent?: "indigo" | "coral";
}

export interface Industry {
  slug: string;
  name: string;
  blurb: string;
  icon: LucideIcon;
  useCases: string[];
}

export interface ProcessStep {
  n: string;
  title: string;
  short: string;
  detail: string;
  youGet: string;
  duration: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Post {
  slug: string;
  title: string;
  category: "Engineering" | "Design" | "Web3" | "AI" | "Product" | "Studio";
  date: string; // ISO
  readTime: number;
  excerpt: string;
  author: string;
  content: string[];
}
