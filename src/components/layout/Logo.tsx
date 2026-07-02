import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Wordmark + geometric mark. The mark reads as stacked, building blocks. */
export function Logo({
  className,
  invert,
  asLink = true,
}: {
  className?: string;
  invert?: boolean;
  asLink?: boolean;
}) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <rect width="26" height="26" rx="7" fill="var(--color-accent)" />
        <rect x="6" y="6" width="9" height="9" rx="2.5" fill="var(--color-paper)" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" fill="var(--color-accent-2)" />
      </svg>
      <span
        className={cn(
          "font-display text-lg font-semibold tracking-tight",
          invert ? "text-paper" : "text-ink",
        )}
      >
        {siteConfig.name}
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link href="/" aria-label={`${siteConfig.name} — home`} className="w-fit">
      {content}
    </Link>
  );
}
