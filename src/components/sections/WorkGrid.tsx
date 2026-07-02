"use client";

import { useMemo, useState } from "react";
import type { CaseStudy } from "@/types";
import { industries } from "@/content/industries";
import { WorkCard } from "@/components/cards/WorkCard";
import { cn } from "@/lib/utils";

/** Work index grid with industry filter chips. */
export function WorkGrid({ studies }: { studies: CaseStudy[] }) {
  const [active, setActive] = useState<string>("all");

  const available = useMemo(() => {
    const slugs = new Set(studies.map((s) => s.industry));
    return industries.filter((i) => slugs.has(i.slug));
  }, [studies]);

  const filtered =
    active === "all" ? studies : studies.filter((s) => s.industry === active);

  const chip = (key: string, label: string) => (
    <button
      key={key}
      onClick={() => setActive(key)}
      aria-pressed={active === key}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
        active === key
          ? "border-ink bg-ink text-paper"
          : "border-line bg-surface text-ink-muted hover:border-ink hover:text-ink",
      )}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {chip("all", "All work")}
        {available.map((i) => chip(i.slug, i.name))}
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((study) => (
          <WorkCard key={study.slug} study={study} className="h-full" />
        ))}
      </div>
    </div>
  );
}
