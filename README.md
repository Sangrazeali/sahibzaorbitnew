# SoftBuilders — corporate website

A design-led, motion-rich marketing site for **SoftBuilders Software Design LLC**, built to an Awwwards-tier bar.

**Stack:** Next.js 16 (App Router) · TypeScript (strict) · Tailwind CSS v4 · GSAP + ScrollTrigger + SplitText (`@gsap/react`) · Lenis · react-hook-form + zod.

Direction: **“Studio / Engineered Paper.”** Warm paper-light surfaces, hairline structure, ink-graphite type, one electric-indigo accent and a sparing warm-coral signal accent.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  (this repo's preview uses -p 3200)
npm run build    # production build
npm run start    # serve the production build
npx tsc --noEmit # type-check
npm run lint     # ESLint
```

> Set `NEXT_PUBLIC_SITE_URL` in the environment for correct canonical URLs, sitemap, robots, and OG metadata. It defaults to `https://softbuilders.com`.

---

## Where content lives

All editorial content is typed data in **`src/content/`** — adding a service, case study, industry, or post means editing a data file, not writing a new page. Pages are generated from this data via `generateStaticParams`.

| File | Powers |
|---|---|
| `content/services.ts` | The 12 services, `/services`, each `/services/[slug]`, the header mega-menu, footer, `Service` + `FAQPage` JSON-LD |
| `content/work.ts` | `/work` and each `/work/[slug]` case study |
| `content/industries.ts` | `/industries` and each `/industries/[slug]` |
| `content/process.ts` | Home process section + `/process` |
| `content/testimonials.ts` | Home testimonials |
| `content/insights.ts` | `/insights` and each `/insights/[slug]` |
| `content/stats.ts` | Count-up stats (home + about) |
| `content/clients.ts` | Logos strip names + tech-stack marquee |
| `config/site.ts` | Brand name, URL, contact, socials, telemetry |
| `config/nav.ts` | Header nav + footer columns (derived from content) |

### Add a service
Append a `Service` object to the array in `content/services.ts` (pick a `lucide-react` icon). It automatically appears in the services index, mega-menu, footer, sitemap, and gets its own page with `Service`/`FAQPage`/`Breadcrumb` JSON-LD.

### Add a case study
Append a `CaseStudy` to `content/work.ts`. Reference existing service slugs in `services[]` and an industry slug in `industry` so it shows up under “Related work” on those pages and in the work filter. Set `accent: "indigo" | "coral"` to theme its visual block.

### Add an insight / blog post
Append a `Post` to `content/insights.ts` with `content` as an array of paragraphs. It’s sorted by date and gets `Article` JSON-LD.

> The work, testimonials, stats, and client logos shipped here are **realistic samples** — replace them with approved real assets before launch (search for “Sample”/“replace … before launch” comments).

---

## Architecture

```
src/
├─ app/
│  ├─ (marketing)/        # all marketing routes (home, services, work, …)
│  ├─ api/contact/        # contact form route handler (validates, then hand off to email/CRM)
│  ├─ layout.tsx          # fonts, providers, header/footer, base JSON-LD
│  ├─ template.tsx        # remounts per route → enter transition
│  ├─ globals.css         # design tokens (@theme) + base + utilities
│  ├─ sitemap.ts · robots.ts · opengraph-image.tsx · not-found.tsx · icon.svg
├─ components/
│  ├─ ui/        # Button, MagneticButton, Eyebrow, Tag, Card, Counter, Marquee, Field, AnimatedLink
│  ├─ layout/    # Header (+ mega-menu), MobileMenu, Footer, Container, Section, Logo, TelemetryStrip
│  ├─ sections/  # Hero, ServicesGrid, WhyUs, ProcessSteps, WorkTeaser, Stats, Testimonials, CTABand, FaqAccordion, …
│  ├─ cards/     # ServiceCard, WorkCard, IndustryCard, PostCard
│  ├─ motion/    # SmoothScroll, Reveal, RevealText, Parallax, TiltCard, Cursor, Preloader, PageTransition, BlueprintGrid
│  └─ seo/       # JsonLd
├─ content/  ·  config/  ·  hooks/  ·  lib/  ·  types/
```

**Layout primitives own rhythm.** Use `<Section spacing tone>` for vertical rhythm and `<Container size>` for max-width + gutters — don’t repeat `max-w-* mx-auto px-*`. One `cn()` util (`lib/utils`) handles conditional classes.

---

## Design system

Tokens are defined once in `globals.css` via Tailwind v4 `@theme` and consumed as utilities:

- **Color:** `paper`, `surface`, `ink`, `ink-muted`, `line`, `accent` (indigo), `accent-2` (coral), plus AA-safe `accent-ink` / `accent-2-ink` for text on paper.
- **Type:** `font-display` (Clash Display), `font-sans` (Satoshi), `font-mono` (JetBrains Mono) — all self-hosted via `next/font` (zero layout shift). Fluid sizes: `text-hero`, `text-display`, `text-h2`, `text-h3`, `text-lead`.
- **Other:** `rounded-card`, `shadow-card`/`shadow-card-hover`, `ease-[var(--ease-expo)]`, signature utilities `.blueprint-grid`, `.accent-mesh`.

Fonts live in `src/fonts/` (Clash Display + Satoshi variable `.woff2` from Fontshare). To swap a face, replace the file and update `lib/fonts.ts`.

> Responsive grids always declare a base `grid-cols-1` before responsive overrides — this prevents auto-sized implicit columns from overflowing on narrow screens.

---

## Motion conventions

- Plugins are registered once in `lib/gsap/register.ts`; animations use the `useGSAP()` hook (auto-cleanup, no orphaned ScrollTriggers across routes).
- Lenis smooth scroll is driven by the GSAP ticker and synced to `ScrollTrigger.update` in `SmoothScroll`.
- Declarative wrappers keep pages clean: `<Reveal>` (opacity + rise), `<RevealText>` (masked SplitText line reveal), `<Parallax>`, `<TiltCard>`, `<Counter>`, `<Marquee>`.
- **Reduced motion is a first-class path.** `useReducedMotion()` gates every animation; with it on, final states render immediately and the preloader/page-transition/cursor are skipped. The custom cursor and tilt are also disabled on touch / coarse pointers.
- The preloader runs once per session (`sessionStorage`) and has a `<noscript>` fallback so content is never trapped behind it.

---

## SEO

- Per-route `metadata` / `generateMetadata` via `lib/seo/metadata.ts` (unique title, description, canonical, OG/Twitter).
- JSON-LD builders in `lib/seo/jsonld.ts`: `Organization` + `WebSite` (root), `Service`, `BreadcrumbList`, `FAQPage`, `Article`, case studies.
- `sitemap.ts` + `robots.ts` generated from content; dynamic branded OG image at `app/opengraph-image.tsx`.

---

## Contact form

`components/sections/ContactForm.tsx` (react-hook-form + zod, schema in `lib/contact-schema.ts`) posts to `app/api/contact/route.ts`, which validates server-side and returns `200`/`422`. Wire the `TODO` in the route to your email/CRM provider (Resend, Postmark, etc.) and read keys from environment variables — never hardcode them.

---

## Accessibility & performance

WCAG-minded: one `<h1>` per page, semantic landmarks, visible accent focus rings, a skip-to-content link, `aria` on icon controls, AA-safe accent text tokens. Built for Lighthouse ≥ 95 — self-hosted fonts, `next/font`, no animation-induced layout shift, and a full reduced-motion path.
