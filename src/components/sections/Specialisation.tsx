import { GraduationCap } from "lucide-react";
import { boardsLine } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Specialisation({
  tagline = "Strong Foundation. Confident Performance.",
}: {
  tagline?: string;
}) {
  return (
    <section className="container-page py-16">
      <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-brand-700 px-6 py-12 text-center sm:px-12">
        <div className="absolute inset-0 grid-paper-dark opacity-60" aria-hidden="true" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-200 ring-1 ring-white/15">
            <GraduationCap className="size-4" aria-hidden="true" /> Our Specialisation
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-5xl">
            Year 4 – 11 <span className="text-brand-300">Mathematics</span>
          </h2>
          <p className="mx-auto mt-4 inline-block rounded-full bg-sun-400 px-5 py-2 font-display text-lg font-bold text-navy-950">
            O-Level Maths Specialist
          </p>
          <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
            {boardsLine.map((b) => (
              <li
                key={b}
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/15"
              >
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-hand text-2xl text-sun-300">{tagline}</p>
        </div>
      </Reveal>
    </section>
  );
}
