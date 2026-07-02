import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TagProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "mono" | "accent";
}

/** Small pill used for tech, services, categories. */
export function Tag({ children, className, variant = "default" }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm",
        variant === "default" && "border-line bg-surface text-ink-muted",
        variant === "mono" &&
          "border-line bg-surface font-mono text-xs uppercase tracking-wider text-ink-muted",
        variant === "accent" &&
          "border-transparent bg-accent/10 text-accent-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
