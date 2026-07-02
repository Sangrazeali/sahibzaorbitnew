import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { footerColumns } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { TelemetryStrip } from "./TelemetryStrip";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/motion/RevealText";

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper">
      <Container className="py-20 sm:py-28">
        {/* Repeated big CTA line */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-16 md:flex-row md:items-end md:justify-between">
          <RevealText
            as="h2"
            className="max-w-2xl font-display text-h2 font-semibold tracking-tight"
          >
            Have a product to build? Let&rsquo;s start.
          </RevealText>
          <MagneticButton href="/contact" variant="accent" size="lg">
            Start a project
            <ArrowRight size={18} />
          </MagneticButton>
        </div>

        {/* Brand + columns */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-xs">
            <Logo invert />
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              {siteConfig.tagline} The design-led engineering partner for teams who
              want products that look world-class and work even better.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-paper/40">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <li key={`${col.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-sm text-paper/70 transition-colors hover:text-paper"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <TelemetryStrip invert className="border-y border-white/10 py-5" />

        <div className="mt-8 flex flex-col gap-3 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.foundedYear}–present {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.16em]">
            Built in Dubai · Shipping worldwide.
          </p>
        </div>
      </Container>
    </footer>
  );
}
