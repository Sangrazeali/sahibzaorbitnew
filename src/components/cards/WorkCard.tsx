import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/types";
import { getService } from "@/content/services";
import { cn } from "@/lib/utils";

export function WorkCard({
  study,
  className,
}: {
  study: CaseStudy;
  className?: string;
}) {
  const serviceNames = study.services
    .map((slug) => getService(slug)?.name)
    .filter(Boolean)
    .slice(0, 2);
  const headline = study.metrics[0];
  const coral = study.accent === "coral";

  return (
    <Link
      href={`/work/${study.slug}`}
      data-cursor
      data-cursor-label="View"
      className={cn(
        "group flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-[transform,box-shadow] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {/* Abstract light-keyed visual block (stands in for project imagery) */}
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden",
          coral
            ? "bg-[radial-gradient(120%_120%_at_15%_0%,#fff_0%,#ffe9e2_45%,#ffd2c4_100%)]"
            : "bg-[radial-gradient(120%_120%_at_15%_0%,#fff_0%,#ecebff_45%,#d6d1ff_100%)]",
        )}
      >
        <div className="blueprint-grid-fine absolute inset-0 opacity-40" aria-hidden />
        <span className="absolute left-6 top-6 font-display text-3xl font-semibold tracking-tight text-ink/80 transition-transform duration-500 group-hover:-translate-y-0.5">
          {study.client}
        </span>
        {headline && (
          <div className="absolute bottom-5 left-6">
            <div
              className={cn(
                "font-display text-3xl font-semibold tracking-tight",
                coral ? "text-accent-2-ink" : "text-accent-ink",
              )}
            >
              {headline.value}
            </div>
            <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-muted">
              {headline.label}
            </div>
          </div>
        )}
        <span className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-ink/15 bg-surface/70 text-ink backdrop-blur transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wider text-ink-muted">
          <span className="shrink-0">{study.year}</span>
          <span aria-hidden className="shrink-0">
            ·
          </span>
          <span className="min-w-0 truncate">{serviceNames.join(" · ")}</span>
        </div>
        <h3 className="mt-3 font-display text-h3 font-semibold tracking-tight text-ink">
          {study.title}
        </h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">
          {study.summary}
        </p>
      </div>
    </Link>
  );
}
