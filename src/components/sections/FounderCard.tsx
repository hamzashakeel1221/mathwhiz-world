import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Founder portrait. Shows a monogram card until `site.founder.photo` is set
 * (put the photo in public/images/ and set the path in src/lib/site.ts).
 */
export function FounderPortrait({ compact = false }: { compact?: boolean }) {
  const photo: string | null = site.founder.photo;
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-brand-100" aria-hidden="true" />
      <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-800 to-navy-950 text-center ring-1 ring-navy-900">
        {photo ? (
          <Image
            src={photo}
            alt={`${site.founder.name}, ${site.founder.role}`}
            fill
            sizes="(min-width: 1024px) 320px, 60vw"
            className="object-cover"
          />
        ) : (
          <>
            <div className="absolute inset-0 grid-paper-dark" aria-hidden="true" />
            <span
              className={cn(
                "relative font-display font-extrabold text-white/95",
                compact ? "text-7xl" : "text-8xl",
              )}
              aria-hidden="true"
            >
              {site.founder.name[0]}
            </span>
            <span className="relative mt-2 font-hand text-3xl text-brand-300">
              {site.founder.name}
            </span>
            <span className="relative mt-1 text-sm text-navy-200">{site.founder.role}</span>
          </>
        )}
      </div>
      {!compact && (
        <span className="absolute -right-3 -bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-lift ring-1 ring-navy-100">
          <BadgeCheck className="size-4 text-brand-600" aria-hidden="true" /> Teaching since{" "}
          {site.founder.since}
        </span>
      )}
    </div>
  );
}
