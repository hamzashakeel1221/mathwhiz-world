import { Globe2 } from "lucide-react";
import { regions } from "@/lib/content";
import { Flag } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function RegionGrid() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {regions.map((r, i) => (
        <li key={r.code}>
          <Reveal
            delay={i * 60}
            className="flex h-full flex-col items-center rounded-2xl border border-navy-100 bg-white p-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
          >
            {r.code === "intl" ? (
              <span className="inline-flex h-10 w-[60px] items-center justify-center rounded-md bg-brand-50 text-brand-600">
                <Globe2 className="size-7" aria-hidden="true" />
              </span>
            ) : (
              <Flag
                code={r.code}
                className="h-10 w-[60px] rounded-md shadow-sm ring-1 ring-navy-100"
              />
            )}
            <span className="mt-3 font-display font-bold text-navy-900">{r.name}</span>
            <span className="text-sm text-muted">{r.detail}</span>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
