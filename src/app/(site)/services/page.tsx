import type { Metadata } from "next";
import { Gift, Lightbulb, Star, Target } from "lucide-react";
import { included, services, whyChoose } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { IconBadge, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { MathBoard } from "@/components/sections/MathBoard";
import { CheckList } from "@/components/sections/CheckList";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "One-to-one online Maths tuition, concept explanations, past-paper practice, exam preparation, progress tracking and doubt support for Year 4 – 11.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Learn • Practice • Excel"
        title="Our"
        accent="Services"
        text="Personalised online Maths tuition for Year 4 – 11."
        subtitle="Interactive sessions. Concept clarity. Better results."
        aside={
          <MathBoard
            caption="Your Success, Our Priority!"
            formulas={["2x + 5 = 17", "x = 6", "∠A + ∠B = 90°"]}
            chips={[{ icon: Lightbulb, label: "Concept clarity", sub: "Step-by-step teaching" }]}
          />
        }
      />

      <section className="container-page py-20">
        <SectionHeading
          eyebrow="What we offer"
          title="Everything your child needs to excel in Maths"
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} id={s.id} className="scroll-mt-28">
                <Reveal
                  delay={(i % 3) * 80}
                  className="group h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                >
                  <IconBadge className="transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon />
                  </IconBadge>
                  <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        id="included"
        className="container-page grid scroll-mt-28 gap-6 pb-20 lg:grid-cols-2"
      >
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 sm:p-10">
          <div className="absolute inset-0 grid-paper-dark" aria-hidden="true" />
          <div className="relative">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Star className="size-6 text-sun-400" aria-hidden="true" /> Why Choose MathWhiz World
              Academy?
            </h2>
            <CheckList items={whyChoose} tone="dark" className="mt-6" />
            <p className="mt-6 text-right font-hand text-3xl text-sun-300">
              Your Success, Our Priority!
            </p>
          </div>
        </Reveal>
        <Reveal delay={100} className="rounded-3xl bg-brand-50 p-8 ring-1 ring-brand-100 sm:p-10">
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <Gift className="size-6 text-brand-600" aria-hidden="true" /> What&apos;s Included?
          </h2>
          <CheckList items={included} tone="sun" className="mt-6" />
          <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-brand-700">
            <Target className="size-4" aria-hidden="true" /> Every plan is tailored to your
            child&apos;s level and exam board.
          </p>
        </Reveal>
      </section>

      <CtaBand
        title="Book a FREE Trial Class Today!"
        text="Take the first step towards Maths success."
      />
    </>
  );
}
