import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Narrower measure for prose-heavy content. */
  size?: "default" | "narrow" | "wide";
}

/** Owns max-width + horizontal padding. Don't repeat max-w/mx-auto/px elsewhere. */
export function Container({
  children,
  className,
  as: Tag = "div",
  size = "default",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        size === "default" && "max-w-[var(--container-max)]",
        size === "narrow" && "max-w-3xl",
        size === "wide" && "max-w-[96rem]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
