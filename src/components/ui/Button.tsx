import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-sun-400 text-navy-950 shadow-[0_6px_20px_-8px_rgb(245_165_36/0.8)] hover:bg-sun-300 hover:-translate-y-0.5 focus-visible:outline-sun-500",
  secondary:
    "bg-navy-900 text-white hover:bg-navy-800 hover:-translate-y-0.5 focus-visible:outline-navy-700",
  ghost:
    "border border-navy-200 bg-white/70 text-navy-900 hover:border-brand-400 hover:text-brand-700 focus-visible:outline-brand-500",
  light:
    "border border-white/25 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type LinkButtonProps = {
  href: ComponentProps<typeof Link>["href"];
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  external?: boolean;
};

export function LinkButton({
  href,
  variant,
  size,
  className,
  children,
  external,
}: LinkButtonProps) {
  if (external && typeof href === "string") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses(variant, size, className)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}
