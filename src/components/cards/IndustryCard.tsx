import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Industry } from "@/types";
import { cn } from "@/lib/utils";

export function IndustryCard({
  industry,
  className,
}: {
  industry: Industry;
  className?: string;
}) {
  const Icon = industry.icon;
  return (
    <Link
      href={`/industries/${industry.slug}`}
      data-cursor
      data-cursor-label="Open"
      className={cn(
        "group flex flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-[transform,box-shadow] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-md bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
          <Icon size={20} />
        </span>
        <ArrowRight
          size={18}
          className="text-ink-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
        />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
        {industry.name}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">
        {industry.blurb}
      </p>
    </Link>
  );
}
