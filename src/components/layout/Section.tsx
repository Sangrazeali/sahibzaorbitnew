import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: ElementType;
  /** Vertical rhythm. */
  spacing?: "sm" | "md" | "lg";
  /** Recessed paper band for visual grouping. */
  tone?: "paper" | "deep" | "ink";
}

const spacingMap = {
  sm: "py-14 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-36",
} as const;

/** Owns vertical rhythm + section tone. Pages compose these. */
export function Section({
  children,
  className,
  id,
  as: Tag = "section",
  spacing = "md",
  tone = "paper",
}: SectionProps) {
  return (
    <Tag
      id={id}
      data-tone={tone}
      className={cn(
        "relative",
        spacingMap[spacing],
        tone === "deep" && "bg-paper-deep",
        tone === "ink" && "bg-ink text-paper",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
