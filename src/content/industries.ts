import {
  Banknote,
  Bitcoin,
  Building2,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "fintech",
    name: "FinTech",
    icon: Banknote,
    blurb:
      "Secure, compliant financial products: payments, wallets, dashboards, and trading tools built for trust and uptime. We engineer for the realities of money — audit trails, regulation, and the kind of reliability customers never have to think about.",
    useCases: [
      "Payment & transfer platforms",
      "Digital wallets",
      "Trading & portfolio dashboards",
      "KYC / onboarding flows",
      "Compliance & audit tooling",
    ],
  },
  {
    slug: "web3-crypto",
    name: "Web3 & Crypto",
    icon: Bitcoin,
    blurb:
      "Token economies, dApps, wallets, and exchanges engineered with security front of mind. We've shipped real on-chain products and treat smart-contract correctness, gas, and user experience as one problem, not three.",
    useCases: [
      "Token & coin launches",
      "Decentralised apps (dApps)",
      "Wallets & wallet integrations",
      "DeFi & staking platforms",
      "NFT marketplaces",
    ],
  },
  {
    slug: "gaming-creator-economy",
    name: "Gaming & Creator Economy",
    icon: Gamepad2,
    blurb:
      "Streaming, monetisation, and engagement platforms designed for scale and delight. From creator payouts to live audiences of thousands, we build experiences that stay fast and fun under load.",
    useCases: [
      "Creator monetisation",
      "Live streaming platforms",
      "Community & engagement tools",
      "In-app economies",
      "Leaderboards & rewards",
    ],
  },
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    icon: ShoppingCart,
    blurb:
      "Conversion-focused storefronts and commerce systems that perform on peak days. Milliseconds and friction cost sales, so every decision serves more completed purchases and a store that holds up when traffic spikes.",
    useCases: [
      "Headless storefronts",
      "Checkout & payments",
      "Inventory & order management",
      "Subscriptions",
      "Multi-region & multi-currency",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    blurb:
      "Patient-facing and clinical tools that are usable, private, and reliable. We design for high-stakes contexts where clarity and data protection are non-negotiable.",
    useCases: [
      "Patient portals",
      "Telehealth & booking",
      "Clinical dashboards",
      "Secure records & data flows",
      "Care-team collaboration",
    ],
  },
  {
    slug: "edtech",
    name: "EdTech",
    icon: GraduationCap,
    blurb:
      "Learning platforms and academies that keep users engaged and progressing. We build the content, progress, and assessment systems that turn signups into real learning outcomes.",
    useCases: [
      "Course & learning platforms",
      "Assessments & quizzes",
      "Progress tracking",
      "Cohort & community tools",
      "Certification systems",
    ],
  },
  {
    slug: "real-estate-proptech",
    name: "Real Estate & PropTech",
    icon: Building2,
    blurb:
      "Listing platforms, portals, and tools that make property simpler. We turn fragmented data and slow processes into clean, searchable, conversion-ready experiences.",
    useCases: [
      "Listing & search portals",
      "Agent & broker tools",
      "Virtual tours & media",
      "Lead management",
      "Property management systems",
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    icon: Truck,
    blurb:
      "Tracking, fleet, and operations software that brings order to complexity. We build the visibility and automation that keep goods, vehicles, and teams moving.",
    useCases: [
      "Shipment tracking",
      "Fleet management",
      "Route optimisation",
      "Warehouse & inventory ops",
      "Operations dashboards",
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
