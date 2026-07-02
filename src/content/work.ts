import type { CaseStudy } from "@/types";

/** Sample case studies — replace with real, approved client work before launch. */
export const work: CaseStudy[] = [
  {
    slug: "meridian-pay-platform",
    client: "Meridian Pay",
    title: "A payments platform built for trust at scale",
    summary:
      "We designed and engineered a multi-currency payments platform — web and mobile — for a GCC fintech moving from spreadsheet operations to a product banks would integrate with.",
    services: [
      "custom-software-development",
      "web-development",
      "mobile-app-development",
    ],
    industry: "fintech",
    year: 2024,
    role: "Product design, full-stack engineering, mobile",
    challenge:
      "Meridian had product-market fit but a brittle MVP. Reconciliation was manual, the dashboard buckled past a few thousand transactions, and compliance reviews were painful. They needed a platform partners could trust — without a multi-year rebuild.",
    approach:
      "We ran a two-week discovery to map every money flow and compliance touchpoint, then designed an architecture with clean audit trails baked in. Designers and engineers worked in the same sprints so the dashboard was both beautiful and built around real reconciliation work.",
    build:
      "A multi-tenant platform with role-based access, a real-time transactions dashboard, automated reconciliation, and a React Native companion app. Every sensitive action is logged for audit out of the box.",
    results:
      "Meridian onboarded its first two banking partners within a quarter of launch, cut manual reconciliation time dramatically, and passed compliance review on the first pass.",
    metrics: [
      { label: "Reconciliation time", value: "-82%" },
      { label: "Banking partners onboarded", value: "2 in Q1" },
      { label: "Dashboard load", value: "<1.2s" },
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "React Native", "AWS"],
    accent: "indigo",
  },
  {
    slug: "vault-labs-staking-dapp",
    client: "Vault Labs",
    title: "A staking dApp that makes DeFi feel simple",
    summary:
      "Audit-ready smart contracts and a front-end that turns complex on-chain staking into a few clear taps — built for a Web3 team that takes security seriously.",
    services: ["web3-blockchain-development", "ui-ux-product-design"],
    industry: "web3-crypto",
    year: 2024,
    role: "Tokenomics support, smart contracts, dApp front-end",
    challenge:
      "Vault Labs had a staking concept but no production contracts and a UX that intimidated non-crypto users. In Web3, a small mistake is expensive and public — they needed correctness and clarity at once.",
    approach:
      "We specced the staking flows, wrote contracts test-first, and prepared the codebase for third-party audit. In parallel, we designed a front-end that hides on-chain complexity behind plain language and clear states.",
    build:
      "Audited-ready Solidity contracts with full test coverage, a viem-powered dApp with wallet integration, staking and reward flows, and honest gas and transaction feedback at every step.",
    results:
      "The contracts passed a third-party audit with no critical findings, and first-week deposits beat the team's target while support tickets stayed low.",
    metrics: [
      { label: "Critical audit findings", value: "0" },
      { label: "Test coverage", value: "97%" },
      { label: "Week-1 TVL vs target", value: "+140%" },
    ],
    tech: ["Solidity", "Foundry", "viem", "Next.js", "TypeScript", "The Graph"],
    accent: "coral",
  },
  {
    slug: "northwind-patient-portal",
    client: "Northwind Health",
    title: "A patient portal clinicians actually use",
    summary:
      "A redesign and rebuild of a patient portal that turned a confusing, slow tool into something patients and care teams reach for daily.",
    services: ["ui-ux-product-design", "web-development", "cloud-devops"],
    industry: "healthcare",
    year: 2023,
    role: "UX research, product design, web engineering, infrastructure",
    challenge:
      "Northwind's portal had grown messy: low adoption, high support load, and an environment that was risky to deploy to. Patients found it confusing and clinicians avoided it.",
    approach:
      "We started with research — sitting with patients and care teams — then redesigned the information architecture around real tasks. We modernised the infrastructure first so we could ship safely and often.",
    build:
      "An accessible, WCAG-conscious portal with clear appointment, records, and messaging flows, on a hardened cloud setup with CI/CD and monitoring so releases stopped being scary.",
    results:
      "Portal adoption climbed, support tickets dropped, and the team moved from monthly nervous deploys to confident weekly releases.",
    metrics: [
      { label: "Portal adoption", value: "+61%" },
      { label: "Support tickets", value: "-38%" },
      { label: "Release cadence", value: "Weekly" },
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "AWS", "Docker", "Terraform"],
    accent: "indigo",
  },
  {
    slug: "atelier-goods-storefront",
    client: "Atelier Goods",
    title: "A headless storefront that converts",
    summary:
      "A fast, conversion-focused headless commerce build for a design-led retail brand that needed to perform on its busiest sale days.",
    services: ["ecommerce-development", "web-development"],
    industry: "ecommerce-retail",
    year: 2023,
    role: "Commerce engineering, performance, CRO setup",
    challenge:
      "Atelier's themed store was slow, hard to customise, and stumbled during promotions. Cart abandonment was high and the team couldn't ship changes quickly.",
    approach:
      "We moved them to headless commerce, rebuilt the storefront for speed, and optimised the checkout around the friction points the analytics revealed. We wired A/B testing so improvements could be proven, not guessed.",
    build:
      "A headless Shopify storefront on Next.js with an optimised checkout, multi-currency support, and analytics and CRO instrumentation built in.",
    results:
      "Conversion rose, average order value grew, and the store handled its biggest sale day without a hitch.",
    metrics: [
      { label: "Conversion rate", value: "+34%" },
      { label: "Average order value", value: "+19%" },
      { label: "Peak-day uptime", value: "100%" },
    ],
    tech: ["Next.js", "Shopify (headless)", "TypeScript", "Stripe", "Tailwind"],
    accent: "coral",
  },
  {
    slug: "orbit-studios-creator-app",
    client: "Orbit Studios",
    title: "A creator monetisation app, zero to launch in 9 weeks",
    summary:
      "A credible, investor-ready MVP for a creator-economy startup — designed, built, and launched fast, on a foundation that wouldn't need a rewrite.",
    services: ["mvp-product-engineering", "mobile-app-development"],
    industry: "gaming-creator-economy",
    year: 2025,
    role: "Product scoping, design, mobile engineering",
    challenge:
      "Orbit needed to validate a creator payouts and engagement idea before its next raise — fast — without shipping something investors and users would dismiss as a toy.",
    approach:
      "We scoped ruthlessly to the one assumption worth testing, designed quickly, and built the core on scale-ready foundations. We told them what to build now and what to wait on.",
    build:
      "A React Native app with creator profiles, an in-app economy, payouts, and analytics — plus an investor-ready demo flow.",
    results:
      "Orbit launched in nine weeks, used the live product to close its raise, and kept building on the same codebase.",
    metrics: [
      { label: "Idea to launch", value: "9 weeks" },
      { label: "Raise outcome", value: "Closed" },
      { label: "Rebuild needed", value: "None" },
    ],
    tech: ["React Native", "TypeScript", "Node.js", "Supabase", "Stripe"],
    accent: "indigo",
  },
  {
    slug: "cedar-logistics-operations",
    client: "Cedar Logistics",
    title: "Operations visibility for a growing fleet",
    summary:
      "Custom operations software with AI-assisted routing that brought order to a logistics company outgrowing its spreadsheets.",
    services: [
      "custom-software-development",
      "ai-machine-learning",
      "cloud-devops",
    ],
    industry: "logistics",
    year: 2025,
    role: "Platform engineering, ML, infrastructure",
    challenge:
      "Cedar coordinated a growing fleet across spreadsheets and phone calls. Dispatchers had no live view, routes were planned by hand, and growth was making the chaos worse.",
    approach:
      "We mapped operations end to end, built a real-time ops platform, and added route optimisation where it measurably saved time and fuel — not as a gimmick, but tied to real metrics.",
    build:
      "An operations dashboard with live shipment tracking, fleet management, and an AI routing assistant, on observable cloud infrastructure with cost controls.",
    results:
      "Dispatchers gained a live view of the whole operation, routing time dropped, and fuel costs fell measurably within two months.",
    metrics: [
      { label: "Route planning time", value: "-70%" },
      { label: "Fuel cost", value: "-12%" },
      { label: "On-time deliveries", value: "+22%" },
    ],
    tech: ["Next.js", "TypeScript", "Python", "PostgreSQL", "AWS", "Docker"],
    accent: "coral",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return work.find((w) => w.slug === slug);
}

export function getWorkByService(serviceSlug: string): CaseStudy[] {
  return work.filter((w) => w.services.includes(serviceSlug));
}

export function getWorkByIndustry(industrySlug: string): CaseStudy[] {
  return work.filter((w) => w.industry === industrySlug);
}
