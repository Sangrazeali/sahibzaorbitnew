import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-32">
      <BlueprintGrid />
      <div className="accent-mesh pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <Container className="relative text-center">
        <Eyebrow className="justify-center">{`// Error 404`}</Eyebrow>
        <h1 className="mt-6 font-display text-hero font-semibold tracking-tight text-ink">
          Page not found.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lead leading-relaxed text-ink-muted">
          The page you&rsquo;re after doesn&rsquo;t exist or has moved. Let&rsquo;s get
          you back on track.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="primary" size="lg">
            Back home
            <ArrowRight size={18} />
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Start a project
          </Button>
        </div>
        <nav className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          {[
            ["Services", "/services"],
            ["Work", "/work"],
            ["About", "/about"],
            ["Insights", "/insights"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="transition-colors hover:text-accent">
              {label}
            </Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}
