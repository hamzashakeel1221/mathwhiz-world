import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wide text-brand-700 uppercase ring-1 ring-brand-100",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-navy-100/80 bg-white p-6 shadow-soft transition-all duration-300",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function IconBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 [&_svg]:size-6",
        className,
      )}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export function Handwritten({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("font-hand text-2xl font-semibold sm:text-3xl", className)}>
      {children}
    </span>
  );
}

export function Underline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 12"
      className={cn("h-3 w-40", className)}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M2 9C50 3 120 1 198 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
