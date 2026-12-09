import type { ReactNode } from "react";
import { Eyebrow, Handwritten, Underline } from "@/components/ui/Section";

export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  text,
  note,
  aside,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  text?: string;
  note?: string;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-50 via-white to-white">
      <div
        className="absolute inset-0 grid-paper [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden="true"
      />
      <div className="relative container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-[3.4rem]">
            {title} {accent && <span className="text-brand-600">{accent}</span>}
          </h1>
          {subtitle && (
            <div className="mt-4">
              <Handwritten className="text-navy-800">{subtitle}</Handwritten>
              <Underline className="-mt-1 text-sun-500" />
            </div>
          )}
          {text && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{text}</p>}
          {note && <p className="mt-3 text-sm font-semibold text-brand-700">{note}</p>}
        </div>
        {aside && <div className="animate-fade-up [animation-delay:120ms]">{aside}</div>}
      </div>
    </section>
  );
}
