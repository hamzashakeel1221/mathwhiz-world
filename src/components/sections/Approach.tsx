import { approach } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";

export function Approach() {
  return (
    <section className="bg-surface py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="How we teach"
          title="Our Teaching Approach"
          text="A simple four-step loop that turns confusion into confidence."
        />
        <ol className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-8 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block"
            aria-hidden="true"
          />
          {approach.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title}>
                <Reveal delay={i * 90} className="relative flex flex-col items-center text-center">
                  <span className="relative inline-flex size-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-soft ring-1 ring-navy-100">
                    <Icon className="size-7" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
