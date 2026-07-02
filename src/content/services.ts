import {
  Blocks,
  Boxes,
  BrainCircuit,
  Cloud,
  Globe,
  PenTool,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  UsersRound,
  Wrench,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    shortLine:
      "Tailored platforms and systems built around how your business actually works.",
    tagline: "Software shaped around your business, not the other way round.",
    icon: Boxes,
    overview:
      "Off-the-shelf tools force you to change how you work. Custom software does the opposite — it fits your processes, your data, and your people exactly. We design and build internal platforms, customer portals, automation systems, and complex business applications from the ground up, with clean architecture that's built to grow. From the first discovery workshop to a production system your team relies on daily, we own the details so you can focus on the outcomes.",
    capabilities: [
      "Enterprise web platforms",
      "Internal tools & admin panels",
      "Workflow & process automation",
      "API design & integrations",
      "Legacy system replacement",
      "Multi-tenant SaaS architecture",
      "Role-based access & permissions",
      "Data modelling & dashboards",
    ],
    approach: [
      { n: "01", title: "Discovery & requirements" },
      { n: "02", title: "Architecture & technical design" },
      { n: "03", title: "Iterative design + build" },
      { n: "04", title: "QA & security review" },
      { n: "05", title: "Deployment & handover" },
      { n: "06", title: "Support & iteration" },
    ],
    tech: [
      "TypeScript",
      "Node.js",
      "Python",
      "React",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Docker",
    ],
    deliverables: [
      "Technical architecture",
      "Working software each sprint",
      "Documentation",
      "Test coverage",
      "Deployment pipeline",
      "Training",
    ],
    outcomes: [
      "Less manual work",
      "Fewer tools to juggle",
      "Faster operations",
      "A system that scales with you",
    ],
    faqs: [
      {
        question: "How long does a custom build take?",
        answer:
          "Most projects ship a first usable version in 8–14 weeks; complex platforms run in phased releases.",
      },
      {
        question: "Will we own the code?",
        answer: "Yes — full source, IP, and documentation are yours.",
      },
      {
        question: "Can you work with our existing systems?",
        answer:
          "Yes. We integrate with your current stack and APIs, or modernise it incrementally.",
      },
    ],
  },
  {
    slug: "web-development",
    name: "Web Development",
    shortLine: "Fast, accessible, beautifully engineered websites and web apps.",
    tagline: "Fast, accessible, beautifully engineered web experiences.",
    icon: Globe,
    overview:
      "Your website and web apps are often the first thing people judge you on — and increasingly, where your product lives. We build marketing sites, web applications, and dashboards that load fast, work on every device, rank well, and feel genuinely good to use. Performance, accessibility, and SEO aren't add-ons; they're engineered in from the first commit. The result is a web presence that earns trust in the first three seconds and keeps it after.",
    capabilities: [
      "Marketing & corporate websites",
      "Web applications & dashboards",
      "Headless CMS builds",
      "Progressive web apps (PWA)",
      "Performance optimisation",
      "Accessibility (WCAG)",
      "SEO-ready architecture",
      "Animation & interaction",
    ],
    approach: [
      { n: "01", title: "Strategy & IA" },
      { n: "02", title: "Design system" },
      { n: "03", title: "Build (component-driven)" },
      { n: "04", title: "Performance & SEO pass" },
      { n: "05", title: "QA across devices" },
      { n: "06", title: "Launch & monitor" },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "GSAP",
      "Node.js",
      "Sanity / Contentful",
      "Vercel / AWS",
    ],
    deliverables: [
      "Responsive, accessible site/app",
      "Reusable component library",
      "CMS (if needed)",
      "Lighthouse-passing performance",
      "Analytics-ready",
    ],
    outcomes: [
      "Higher engagement",
      "Better search rankings",
      "Faster load",
      "Lower bounce",
    ],
    faqs: [
      {
        question: "Can you make it easy for us to edit content?",
        answer:
          "Yes — we wire a headless CMS so non-developers can update content safely.",
      },
      {
        question: "Do you handle SEO?",
        answer:
          "Technical SEO is built in: metadata, structured data, performance, semantic markup, sitemaps.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    shortLine:
      "Native-grade iOS and Android apps from a single, efficient codebase.",
    tagline: "Native-grade mobile apps, engineered efficiently.",
    icon: Smartphone,
    overview:
      "People are demanding about apps — slow, clunky, or ugly gets deleted. We design and build iOS and Android apps that feel native, perform smoothly, and are a pleasure to use, while keeping you efficient with a shared codebase where it makes sense. From concept and design to app-store launch and beyond, we handle the full journey, including the unglamorous but critical parts: offline states, push notifications, deep links, and release pipelines.",
    capabilities: [
      "iOS & Android apps",
      "Cross-platform (React Native)",
      "App UI/UX design",
      "Offline-first experiences",
      "Push notifications & deep linking",
      "App store submission",
      "In-app payments",
      "Performance & battery optimisation",
    ],
    approach: [
      { n: "01", title: "Product discovery" },
      { n: "02", title: "UX & UI design" },
      { n: "03", title: "Build & integrate" },
      { n: "04", title: "Device QA" },
      { n: "05", title: "Store launch" },
      { n: "06", title: "Updates & analytics" },
    ],
    tech: ["React Native", "Swift", "Kotlin", "TypeScript", "Firebase", "REST / GraphQL"],
    deliverables: [
      "Published iOS/Android apps",
      "Design files",
      "Source code",
      "Release pipeline",
      "Analytics & crash reporting",
    ],
    outcomes: [
      "Higher retention",
      "Better ratings",
      "A faster path to market with one team",
    ],
    faqs: [
      {
        question: "Native or cross-platform?",
        answer:
          "We recommend based on your needs — React Native covers most cases efficiently; we go fully native when performance demands it.",
      },
      {
        question: "Do you handle the app store process?",
        answer: "Yes, including review compliance for both stores.",
      },
    ],
  },
  {
    slug: "ui-ux-product-design",
    name: "UI/UX & Product Design",
    shortLine:
      "Research-driven interfaces people understand instantly and enjoy using.",
    tagline: "Interfaces people understand instantly — and enjoy.",
    icon: PenTool,
    overview:
      "Good design isn't how it looks; it's how it works. We combine user research, clear information architecture, and high-craft visual design to create products that feel effortless. Whether you're starting from a blank page or fixing a product users find confusing, we turn complexity into clarity — and ship design systems your team can build on consistently. Because our designers sit beside engineers, what we design is realistic, buildable, and pixel-true in production.",
    capabilities: [
      "UX research & testing",
      "User flows & wireframes",
      "UI design & prototyping",
      "Design systems & component libraries",
      "Interaction & motion design",
      "Design audits",
      "Accessibility-first design",
      "Webflow/Figma handoff",
    ],
    approach: [
      { n: "01", title: "Research & discovery" },
      { n: "02", title: "IA & flows" },
      { n: "03", title: "Wireframes" },
      { n: "04", title: "UI & prototype" },
      { n: "05", title: "Test & refine" },
      { n: "06", title: "Design system & handoff" },
    ],
    tech: ["Figma", "FigJam", "Prototyping tools", "Design tokens", "Storybook"],
    deliverables: [
      "Research findings",
      "Wireframes",
      "Polished UI",
      "Interactive prototype",
      "Design system",
      "Dev-ready handoff",
    ],
    outcomes: [
      "Higher conversion",
      "Lower support load",
      "Faster development",
      "A coherent brand experience",
    ],
    faqs: [
      {
        question: "Do you do research or just visuals?",
        answer:
          "Both. We base design decisions on real user insight, not guesses.",
      },
      {
        question: "Can you redesign our existing product?",
        answer:
          "Yes — we audit first, then redesign without throwing away what already works.",
      },
    ],
  },
  {
    slug: "web3-blockchain-development",
    name: "Web3 & Blockchain Development",
    shortLine: "Wallets, tokens, dApps, and on-chain platforms, engineered for trust.",
    tagline: "On-chain products, engineered for trust.",
    icon: Blocks,
    overview:
      "Web3 is unforgiving — a small mistake can be expensive and public. We design and build blockchain products with the seriousness they require: clean smart contracts, audited flows, and front-ends that make complex on-chain actions feel simple. From token economies and wallets to full decentralised platforms, we've shipped real Web3 products and we sweat the security, the gas, and the user experience in equal measure.",
    capabilities: [
      "Smart contract development",
      "Token & coin economies",
      "Wallet integration",
      "dApp front-ends",
      "DeFi & staking flows",
      "NFT platforms",
      "On-chain/off-chain architecture",
      "Security-minded engineering & audit prep",
    ],
    approach: [
      { n: "01", title: "Tokenomics & spec" },
      { n: "02", title: "Contract architecture" },
      { n: "03", title: "Contract development" },
      { n: "04", title: "Front-end & integration" },
      { n: "05", title: "Testing & audit prep" },
      { n: "06", title: "Deploy & monitor" },
    ],
    tech: [
      "Solidity",
      "Hardhat / Foundry",
      "ethers.js / viem",
      "React",
      "Next.js",
      "EVM chains",
      "The Graph",
    ],
    deliverables: [
      "Smart contracts + tests",
      "dApp interface",
      "Integration layer",
      "Documentation",
      "Audit-ready codebase",
    ],
    outcomes: ["Secure, usable on-chain products your users and auditors can trust"],
    faqs: [
      {
        question: "Do you handle audits?",
        answer:
          "We write audit-ready code and coordinate with reputable third-party auditors; we don't self-certify security.",
      },
      {
        question: "Which chains?",
        answer:
          "EVM-compatible chains primarily; we advise based on your goals, fees, and ecosystem.",
      },
    ],
  },
  {
    slug: "ai-machine-learning",
    name: "AI & Machine Learning",
    shortLine: "Practical AI features and automation that move real metrics.",
    tagline: "Practical AI that moves real metrics.",
    icon: BrainCircuit,
    overview:
      "AI is only useful if it solves a real problem better than the alternative. We help teams find those opportunities and ship them — from LLM-powered features and intelligent automation to custom models and data pipelines. We focus on outcomes, not hype: measurable improvements in speed, cost, or experience, with sensible guardrails around accuracy, privacy, and cost.",
    capabilities: [
      "LLM features & assistants",
      "RAG & knowledge systems",
      "Workflow automation",
      "Custom ML models",
      "Computer vision",
      "Data pipelines",
      "AI-assisted testing & tooling",
      "Evaluation & monitoring",
    ],
    approach: [
      { n: "01", title: "Opportunity & feasibility" },
      { n: "02", title: "Data & approach" },
      { n: "03", title: "Prototype" },
      { n: "04", title: "Evaluate" },
      { n: "05", title: "Productionise" },
      { n: "06", title: "Monitor & improve" },
    ],
    tech: [
      "Python",
      "PyTorch / TensorFlow",
      "OpenAI / Anthropic APIs",
      "Vector databases",
      "LangChain-style orchestration",
      "FastAPI",
    ],
    deliverables: [
      "Working AI feature/model",
      "Evaluation results",
      "Integration",
      "Cost & monitoring setup",
      "Documentation",
    ],
    outcomes: [
      "Faster workflows",
      "Lower costs",
      "Smarter products — with measurable ROI",
    ],
    faqs: [
      {
        question: "Do we need a huge dataset?",
        answer:
          "Not always. Many high-value features use existing models + your data via retrieval; we'll advise honestly.",
      },
      {
        question: "How do you handle accuracy and safety?",
        answer:
          "We define evaluations up front and add guardrails, monitoring, and human-in-the-loop where it matters.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    shortLine: "Scalable infrastructure, CI/CD, and reliability built in from day one.",
    tagline: "Infrastructure that scales — and stays up.",
    icon: Cloud,
    overview:
      "Great software fails without great infrastructure. We design cloud architecture, set up CI/CD, and build the reliability practices that let you ship often and sleep at night. Whether you're launching something new or taming an environment that's grown messy, we bring order: automated deploys, observability, sensible cost control, and security baked in.",
    capabilities: [
      "Cloud architecture (AWS/GCP/Azure)",
      "CI/CD pipelines",
      "Containerisation & orchestration",
      "Infrastructure as Code",
      "Monitoring & alerting",
      "Cost optimisation",
      "Security & compliance",
      "Database administration",
    ],
    approach: [
      { n: "01", title: "Assessment" },
      { n: "02", title: "Architecture" },
      { n: "03", title: "Pipeline & IaC" },
      { n: "04", title: "Observability" },
      { n: "05", title: "Hardening" },
      { n: "06", title: "Handover & support" },
    ],
    tech: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Grafana / Prometheus",
    ],
    deliverables: [
      "Cloud architecture",
      "IaC",
      "CI/CD",
      "Monitoring dashboards",
      "Runbooks",
      "Cost report",
    ],
    outcomes: [
      "Faster, safer releases",
      "Less downtime",
      "Predictable costs",
    ],
    faqs: [
      {
        question: "Can you fix our existing setup?",
        answer:
          "Yes — we audit, stabilise, then improve incrementally without big-bang risk.",
      },
      {
        question: "Will this lock us into one cloud?",
        answer: "We design portably and tell you the trade-offs.",
      },
    ],
  },
  {
    slug: "qa-test-automation",
    name: "QA & Test Automation",
    shortLine: "Confidence at every release with manual and automated testing.",
    tagline: "Ship with confidence, every release.",
    icon: ShieldCheck,
    overview:
      "Bugs in production cost trust and money. We build quality in with a mix of manual testing and automation, so issues are caught before users are. From test strategy and automated suites to performance and security testing, we give you a release process you can rely on — and the data to prove your software works.",
    capabilities: [
      "Test strategy",
      "Manual & exploratory testing",
      "Automated UI testing",
      "API testing",
      "Performance & load testing",
      "Regression suites",
      "CI integration",
      "Bug tracking & reporting",
    ],
    approach: [
      { n: "01", title: "Test strategy" },
      { n: "02", title: "Test cases" },
      { n: "03", title: "Automation build" },
      { n: "04", title: "Execution" },
      { n: "05", title: "Reporting" },
      { n: "06", title: "CI integration" },
    ],
    tech: ["Playwright", "Cypress", "Jest", "k6", "Postman", "CI runners"],
    deliverables: [
      "Test plan",
      "Automated suites in CI",
      "Performance results",
      "Clear bug reports",
      "Quality dashboard",
    ],
    outcomes: [
      "Fewer production bugs",
      "Faster confident releases",
      "Measurable quality",
    ],
    faqs: [
      {
        question: "Manual or automated?",
        answer:
          "Both — we automate the repetitive, high-value paths and keep human testing for the nuanced parts.",
      },
      {
        question: "Can you test an app you didn't build?",
        answer: "Yes.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    shortLine: "Storefronts and checkouts engineered to convert and scale.",
    tagline: "Storefronts engineered to convert and scale.",
    icon: ShoppingBag,
    overview:
      "In e-commerce, milliseconds and friction cost sales. We build fast, conversion-focused storefronts and custom commerce platforms — from headless Shopify and bespoke checkouts to multi-region, multi-currency systems. Every decision serves two goals: more completed purchases and a store that doesn't buckle on your busiest day.",
    capabilities: [
      "Headless commerce",
      "Custom storefronts",
      "Checkout optimisation",
      "Payment & multi-currency",
      "Inventory & order systems",
      "Subscriptions",
      "Performance for conversion",
      "Analytics & A/B testing",
    ],
    approach: [
      { n: "01", title: "Strategy" },
      { n: "02", title: "Design" },
      { n: "03", title: "Build & integrate" },
      { n: "04", title: "Payment & QA" },
      { n: "05", title: "Launch" },
      { n: "06", title: "Optimise (CRO)" },
    ],
    tech: [
      "Next.js",
      "Shopify Hydrogen / headless",
      "Medusa",
      "Stripe",
      "PostgreSQL",
    ],
    deliverables: [
      "Storefront",
      "Checkout",
      "Payment & inventory integrations",
      "Analytics",
      "CRO setup",
    ],
    outcomes: [
      "Higher conversion",
      "Bigger average orders",
      "Scalable infrastructure",
    ],
    faqs: [
      {
        question: "Shopify or custom?",
        answer:
          "We recommend based on your scale and needs — headless Shopify for speed, custom when you need full control.",
      },
      {
        question: "Multi-currency / multi-region?",
        answer: "Yes, fully supported.",
      },
    ],
  },
  {
    slug: "dedicated-teams",
    name: "Dedicated Teams",
    shortLine: "Senior designers and engineers, embedded with yours.",
    tagline: "Senior designers and engineers, embedded with yours.",
    icon: UsersRound,
    overview:
      "Sometimes you don't need a project delivered — you need more capacity, fast, without months of hiring. We embed senior designers and engineers directly into your team, working in your tools and your process, fully accountable. You get vetted talent that contributes from week one, and the flexibility to scale up or down as your roadmap changes.",
    capabilities: [
      "Frontend & backend engineers",
      "Product & UI/UX designers",
      "Mobile developers",
      "DevOps engineers",
      "QA specialists",
      "Tech leads",
      "Flexible scaling",
      "Time-zone overlap with GCC & Europe",
    ],
    approach: [
      { n: "01", title: "Define roles & skills" },
      { n: "02", title: "Match candidates" },
      { n: "03", title: "Onboard into your stack" },
      { n: "04", title: "Embed & deliver" },
      { n: "05", title: "Scale as needed" },
    ],
    tech: ["Your stack — we adapt to your tools and workflow"],
    deliverables: [
      "Embedded specialists",
      "Regular reporting",
      "Smooth onboarding",
      "Flexible contracts",
    ],
    outcomes: [
      "Faster delivery",
      "More capacity",
      "No long hiring cycles",
    ],
    faqs: [
      {
        question: "How fast can someone start?",
        answer: "Typically within 1–2 weeks.",
      },
      {
        question: "Who manages them?",
        answer: "You can manage day-to-day, or we provide a lead — your choice.",
      },
    ],
  },
  {
    slug: "mvp-product-engineering",
    name: "MVP & Product Engineering",
    shortLine: "Get a credible product in front of users, fast.",
    tagline: "Get a real product in front of users — fast.",
    icon: Rocket,
    overview:
      "Speed matters most at the start. We help founders go from idea to a credible, usable MVP that tests the real assumption — without cutting the corners that come back to bite you. You get a product investors and users take seriously, built on a foundation you can scale, plus a clear-eyed partner who tells you what to build now and what to wait on.",
    capabilities: [
      "Product strategy & scoping",
      "Rapid prototyping",
      "MVP design & build",
      "Core feature engineering",
      "Launch support",
      "Analytics & feedback loops",
      "Investor-ready demos",
      "Scale-ready foundations",
    ],
    approach: [
      { n: "01", title: "Scope the MVP" },
      { n: "02", title: "Design fast" },
      { n: "03", title: "Build the core" },
      { n: "04", title: "Launch" },
      { n: "05", title: "Learn" },
      { n: "06", title: "Iterate or scale" },
    ],
    tech: [
      "Next.js",
      "React Native",
      "Node.js",
      "Supabase / PostgreSQL",
      "Modern hosting",
    ],
    deliverables: [
      "Working MVP",
      "Clean codebase",
      "Analytics",
      "Launch plan",
      "Roadmap",
    ],
    outcomes: [
      "A product to validate with, faster",
      "A foundation that won't need a rewrite",
    ],
    faqs: [
      {
        question: "How fast can we launch?",
        answer: "Many MVPs ship in 6–10 weeks depending on scope.",
      },
      {
        question: "Will we have to rebuild later?",
        answer: "No — we keep it lean but build on solid foundations.",
      },
    ],
  },
  {
    slug: "maintenance-modernization",
    name: "Maintenance & Modernization",
    shortLine: "Keep what works, fix what doesn't, upgrade the rest.",
    tagline: "Keep what works. Fix what doesn't. Upgrade the rest.",
    icon: Wrench,
    overview:
      "Software ages. Dependencies go stale, performance slips, and the original team moves on. We take over existing products and keep them healthy — fixing bugs, improving performance and security, and modernising the parts holding you back, all without disrupting what your users rely on. Inherited a codebase no one understands? We map it, stabilise it, and give you a clear path forward.",
    capabilities: [
      "Bug fixing & support",
      "Performance optimisation",
      "Security updates",
      "Dependency upgrades",
      "Refactoring",
      "Legacy modernisation",
      "Code audits",
      "SLA-backed support",
    ],
    approach: [
      { n: "01", title: "Code audit" },
      { n: "02", title: "Stabilise" },
      { n: "03", title: "Prioritised fixes" },
      { n: "04", title: "Modernise incrementally" },
      { n: "05", title: "Document" },
      { n: "06", title: "Ongoing support" },
    ],
    tech: ["Whatever your product uses — we adapt"],
    deliverables: [
      "Audit report",
      "Stabilised codebase",
      "Performance & security improvements",
      "Documentation",
      "Support plan",
    ],
    outcomes: [
      "A reliable, secure, faster product",
      "A team that understands it",
    ],
    faqs: [
      {
        question: "Can you take over a project from another team?",
        answer:
          "Yes — onboarding an inherited codebase is something we do regularly.",
      },
      {
        question: "Do you offer ongoing support?",
        answer: "Yes, with SLA-backed plans.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
