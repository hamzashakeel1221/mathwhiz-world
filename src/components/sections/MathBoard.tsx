import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Chip = { icon: LucideIcon; label: string; sub?: string };

/**
 * Hero visual: a calm "digital whiteboard" panel with a few hand-drawn formulas and
 * floating info chips. Pure SVG + CSS, so it's light and needs no WebGL.
 */
export function MathBoard({
  caption,
  formulas = ["a² + b² = c²", "π ≈ 3.14", "y = mx + c"],
  chips = [],
  className,
}: {
  caption: string;
  formulas?: string[];
  chips?: Chip[];
  className?: string;
}) {
  const [c1, c2] = chips;
  return (
    <div className={cn("relative mx-auto w-full max-w-md lg:max-w-none", className)}>
      <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-navy-900 shadow-lift ring-1 ring-navy-800">
        <div className="absolute inset-0 grid-paper-dark" aria-hidden="true" />
        <div
          className="absolute -top-20 -left-16 size-64 rounded-full bg-brand-500/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -right-10 -bottom-24 size-64 rounded-full bg-sun-400/20 blur-3xl"
          aria-hidden="true"
        />

        <svg viewBox="0 0 400 320" className="absolute inset-0 size-full" aria-hidden="true">
          <g
            fill="none"
            stroke="rgb(98 207 214 / 0.55)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M48 200 L130 200 L48 118 Z" />
            <path d="M48 186 h14 v14" />
            <circle cx="320" cy="92" r="34" />
            <path d="M320 92 L346 70" />
            <path d="M300 200 C 320 170, 340 165, 362 140" stroke="rgb(251 191 74 / 0.7)" />
          </g>
          <g fill="rgb(255 255 255 / 0.85)" fontFamily="var(--font-caveat), cursive" fontSize="26">
            <text x="40" y="70">
              {formulas[0]}
            </text>
            <text x="175" y="130" fontSize="24" fill="rgb(252 210 122 / 0.95)">
              {formulas[1]}
            </text>
            <text x="200" y="196" fontSize="22">
              {formulas[2]}
            </text>
          </g>
        </svg>

        <p className="absolute right-6 bottom-12 left-6 text-left font-hand text-3xl leading-tight font-semibold text-white sm:bottom-14 sm:text-4xl">
          {caption}
        </p>
      </div>

      {c1 && <FloatingChip chip={c1} className="-top-4 -left-3 sm:-left-8" />}
      {c2 && (
        <FloatingChip chip={c2} className="-right-2 -bottom-6 [animation-delay:1.5s] sm:-right-6" />
      )}
    </div>
  );
}

function FloatingChip({ chip, className }: { chip: Chip; className?: string }) {
  const Icon = chip.icon;
  return (
    <div
      className={cn(
        "absolute flex animate-float items-center gap-3 rounded-2xl border border-navy-100 bg-white/95 px-4 py-3 shadow-lift backdrop-blur",
        className,
      )}
    >
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-bold text-navy-900">{chip.label}</span>
        {chip.sub && <span className="block text-xs text-muted">{chip.sub}</span>}
      </span>
    </div>
  );
}
