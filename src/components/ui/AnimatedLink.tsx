import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  active?: boolean;
  external?: boolean;
}

/** Link with an underline that draws in on hover (CSS-only, reduced-motion safe). */
export function AnimatedLink({
  href,
  children,
  className,
  active,
  external,
}: AnimatedLinkProps) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex w-fit items-center transition-colors duration-300 hover:text-accent",
        active && "text-accent",
        className,
      )}
      {...externalProps}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-300 ease-[var(--ease-expo)] motion-reduce:transition-none",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}
