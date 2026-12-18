import type { Metadata } from "next";
import { Quote, Star, Trophy, CalendarCheck } from "lucide-react";
import { achievements, testimonials } from "@/lib/content";
import { initials } from "@/lib/utils";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { MathBoard } from "@/components/sections/MathBoard";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Success Stories & Reviews",
  description: "What students and parents say about learning Maths with MathWhiz World Academy.",
  alternates: { canonical: "/success-stories" },
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Success stories"
        title="Student Success Stories &"
        accent="Reviews"
        subtitle="Real Students. Real Progress."
        text="Here's what our students and parents have to say about their learning journey with MathWhiz World Academy."
        aside={
          <MathBoard
            caption="Hard Work Pays Off!"
            formulas={["A*", "100%", "9 → grade 9"]}
            chips={[{ icon: Trophy, label: "Top grades", sub: "O-Level · IGCSE · GCSE" }]}
          />
        }
      />

      <section className="container-page py-20">
        <ul className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <li key={t.quote}>
              <Reveal
                as="figure"
                delay={(i % 2) * 90}
                className="relative flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-7 shadow-soft"
              >
                <Quote
                  className="absolute top-6 right-6 size-8 text-brand-100"
                  aria-hidden="true"
                />
                <div className="flex gap-1 text-sun-400" role="img" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} className="size-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-navy-900">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-navy-800 font-display text-sm font-bold text-white">
                    {initials(t.author)}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">{t.author}</span>
                    <span className="block text-sm text-muted">{t.detail}</span>
                  </span>
                </figcaption>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Results" title="Our Student Achievements" />
          <ul className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {achievements.map((a, i) => {
              const Icon = a.icon;
              return (
                <li key={a.title}>
                  <Reveal
                    delay={i * 70}
                    className="flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center shadow-soft ring-1 ring-navy-100"
                  >
                    <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-sun-400/15 text-sun-600">
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <span className="mt-4 font-display font-bold text-navy-900">{a.title}</span>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-center font-hand text-3xl text-navy-800">
            Your Success is Our Priority!
          </p>
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-soft md:flex-row md:text-left">
          <p className="font-display text-2xl font-bold text-navy-900">
            Join MathWhiz World Academy today and be one step closer to{" "}
            <span className="text-brand-600">your goals!</span>
          </p>
          <LinkButton href="/contact" size="lg" className="shrink-0">
            <CalendarCheck aria-hidden="true" /> Book a FREE Trial Class
          </LinkButton>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
