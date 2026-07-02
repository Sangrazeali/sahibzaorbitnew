import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "accent" | "accentSolid" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 ease-[var(--ease-expo)] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper hover:bg-ink/90",
  accent: "bg-accent-2 text-white hover:bg-[color-mix(in_srgb,var(--color-accent-2)_88%,black)]",
  accentSolid: "bg-accent text-white hover:bg-accent-hover",
  outline: "border border-ink/15 text-ink hover:border-ink hover:bg-ink/[0.03]",
  ghost: "text-ink hover:text-accent",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-8 text-base",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & { href?: undefined };
type ButtonAsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof BaseProps | "href"> & { href: string };

/** Polymorphic button: renders a Next <Link> when `href` is set, else a <button>. */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = buttonClasses(variant, size, className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...stripBase(rest)}>
        {children}
      </Link>
    );
  }

  const rest = stripBase(props as ButtonAsButton);
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

/** Remove styling props so they don't leak onto the DOM node. */
function stripBase<T extends object>(props: T) {
  const { variant, size, className, children, ...rest } = props as T & BaseProps;
  void variant;
  void size;
  void className;
  void children;
  return rest;
}
