"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { mainNav } from "@/config/nav";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mega-menu on route change.
  useEffect(() => setServicesOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-colors duration-300",
          scrolled
            ? "border-b border-line bg-paper/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[var(--container-max)] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node))
                  setServicesOpen(false);
              }}
            >
              <button
                className={cn(
                  "group inline-flex items-center gap-1 text-[0.95rem] transition-colors hover:text-accent",
                  (servicesOpen || isActive("/services")) && "text-accent",
                )}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
              >
                Services
                <ChevronDown
                  size={15}
                  className={cn("transition-transform", servicesOpen && "rotate-180")}
                />
              </button>

              <MegaMenu open={servicesOpen} onNavigate={() => setServicesOpen(false)} />
            </div>

            {mainNav
              .filter((i) => i.label !== "Services")
              .map((item) => (
                <AnimatedLink
                  key={item.href}
                  href={item.href}
                  active={isActive(item.href)}
                  className="text-[0.95rem]"
                >
                  {item.label}
                </AnimatedLink>
              ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton href="/contact" variant="primary" size="sm">
                Start a project
                <ArrowRight size={16} />
              </MagneticButton>
            </div>
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function MegaMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div
      className={cn(
        "absolute left-1/2 top-full w-[44rem] max-w-[90vw] -translate-x-1/2 pt-4 transition-all duration-300 ease-[var(--ease-expo)]",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card-hover">
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 p-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                onClick={onNavigate}
                className="group flex items-start gap-3 rounded-md p-3 transition-colors hover:bg-paper"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-ink">{s.name}</span>
                  <span className="line-clamp-1 text-xs text-ink-muted">{s.shortLine}</span>
                </span>
              </Link>
            );
          })}
        </div>
        <Link
          href="/services"
          onClick={onNavigate}
          className="flex items-center justify-between border-t border-line bg-paper px-7 py-4 text-sm font-medium text-ink transition-colors hover:text-accent"
        >
          View all services
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
