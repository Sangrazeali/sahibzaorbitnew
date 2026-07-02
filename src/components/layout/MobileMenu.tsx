"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap/register";
import { mainNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { TelemetryStrip } from "./TelemetryStrip";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen overlay menu with staggered link reveal. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Lock scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useGSAP(
    () => {
      if (!open || !rootRef.current) return;
      const items = rootRef.current.querySelectorAll("[data-stagger]");
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.05, delay: 0.05 },
      );
    },
    { dependencies: [open], scope: rootRef },
  );

  if (!open) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[120] flex flex-col bg-paper lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center gap-1 px-5 sm:px-8">
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            data-stagger
            className="flex items-center justify-between border-b border-line py-4 font-display text-3xl font-semibold tracking-tight text-ink"
          >
            {item.label}
            <ArrowUpRight className="text-ink-muted" size={22} />
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-5 px-5 pb-8 sm:px-8" data-stagger>
        <Button href="/contact" variant="accentSolid" size="lg" onClick={onClose}>
          Start a project
        </Button>
        <a
          href={`mailto:${siteConfig.email}`}
          className="font-mono text-sm text-ink-muted"
        >
          {siteConfig.email}
        </a>
        <TelemetryStrip />
      </div>
    </div>
  );
}
