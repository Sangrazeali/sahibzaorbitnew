import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  index,
  className,
}: {
  service: Service;
  index?: number;
  className?: string;
}) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      data-cursor
      data-cursor-label="Explore"
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface p-6 shadow-card transition-[transform,box-shadow] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0 sm:p-7",
        className,
      )}
    >
      {/* coral sheen sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-accent-2/10 to-transparent transition-[left] duration-700 ease-[var(--ease-expo)] group-hover:left-[150%] motion-reduce:hidden"
      />
      {typeof index === "number" && (
        <span className="absolute right-6 top-6 font-mono text-xs text-ink-faint">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <span className="grid h-12 w-12 place-items-center rounded-md bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
        <Icon size={22} />
      </span>
      <h3 className="mt-5 font-display text-h3 font-semibold tracking-tight text-ink">
        {service.name}
      </h3>
      <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">
        {service.shortLine}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        Explore
        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
