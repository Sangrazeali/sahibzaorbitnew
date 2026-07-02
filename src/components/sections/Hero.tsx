import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Parallax } from "@/components/motion/Parallax";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";
import { TelemetryStrip } from "@/components/layout/TelemetryStrip";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 lg:pt-44">
      <BlueprintGrid />
      <div
        className="accent-mesh pointer-events-none absolute inset-0 -z-0"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <Eyebrow>{`// Software design & engineering — Dubai`}</Eyebrow>
            </Reveal>
            <RevealText
              as="h1"
              className="mt-6 font-display text-hero font-semibold tracking-tight text-ink"
              stagger={0.1}
            >
              We design and build software that ships.
            </RevealText>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-lead leading-relaxed text-ink-muted">
                From first wireframe to production scale, {siteConfig.name} is the
                design-led engineering partner for teams who want products that look
                world-class and work even better.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton href="/contact" variant="primary" size="lg">
                Start a project
                <ArrowRight size={18} />
              </MagneticButton>
              <Button href="/work" variant="outline" size="lg">
                See our work
              </Button>
            </Reveal>
          </div>

          {/* Engineered "spec" panel — software-lab flavour, not a fake screenshot */}
          <Parallax amount={40} className="hidden lg:block">
            <Reveal delay={0.3}>
              <SpecPanel />
            </Reveal>
          </Parallax>
        </div>

        <Reveal delay={0.4} className="mt-16">
          <TelemetryStrip className="border-t border-line pt-5" />
        </Reveal>
      </Container>
    </section>
  );
}

function SpecPanel() {
  const rows = [
    ["DESIGN", "Research → UI → System"],
    ["ENGINEER", "Web · Mobile · Web3 · AI"],
    ["SHIP", "Tested · Monitored · Scaled"],
  ];
  return (
    <div className="relative rounded-card border border-line bg-surface/80 p-7 shadow-card-hover backdrop-blur">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
          // system
        </span>
        <span className="flex items-center gap-2 font-mono text-xs text-accent-2-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
          operational
        </span>
      </div>
      <dl className="mt-6 space-y-4">
        {rows.map(([k, v]) => (
          <div
            key={k}
            className="flex items-center justify-between border-b border-line pb-4 last:border-0 last:pb-0"
          >
            <dt className="font-mono text-xs uppercase tracking-wider text-ink-faint">
              {k}
            </dt>
            <dd className="text-right text-sm font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          ["140+", "shipped"],
          ["8+", "years"],
          ["96%", "retention"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-md bg-paper p-3 text-center">
            <div className="font-display text-xl font-semibold text-ink">{n}</div>
            <div className="font-mono text-[0.6rem] uppercase tracking-wider text-ink-muted">
              {l}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
