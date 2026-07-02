import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  /** Use on dark (ink) sections. */
  invert?: boolean;
}

/**
 * Mono eyebrow / numbered marker, e.g. `// 02 — Services`.
 * Pass the full string as children to keep the marker system consistent.
 */
export function Eyebrow({ children, className, invert }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em]",
        invert ? "text-paper/70" : "text-ink-muted",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("h-px w-6", invert ? "bg-paper/40" : "bg-accent")}
      />
      {children}
    </span>
  );
}
