import type { Metadata } from "next";
import { Briefcase, CalendarCheck, Compass, Sigma, Trophy } from "lucide-react";
import { experience, qualifications } from "@/lib/content";
import { site } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { MathBoard } from "@/components/sections/MathBoard";
import { FounderPortrait } from "@/components/sections/FounderCard";
import { Specialisation } from "@/components/sections/Specialisation";
import { CheckList } from "@/components/sections/CheckList";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Samra, founder of MathWhiz World Academy: an O-Level Maths specialist teaching international students online since 2021.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About MathWhiz"
        accent="World Academy"
        subtitle="Learn • Practice • Excel"
        text="An international online Maths academy dedicated to helping students build strong concepts and achieve their academic goals."
        aside={
          <MathBoard
            caption="Together Towards Better Results!"
            formulas={["a² + b² = c²", "π", "Σ x ÷ n"]}
            chips={[{ icon: Compass, label: "Since 2021", sub: "Teaching worldwide" }]}
          />
        }
      />

      {/* Founder */}
      <section id="founder" className="container-page py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[280px_1fr_340px]">
          <Reveal>
            <FounderPortrait />
          </Reveal>
          <Reveal delay={80}>
            <Eyebrow>Meet the founder</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">{site.founder.name}</h2>
            <p className="mt-2 text-lg font-semibold text-brand-700">
              {site.founder.role} · {site.founder.title}
            </p>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                A dedicated and passionate Mathematics educator with a Bachelor&apos;s degree in
                Mathematics, and international teaching certifications. Since 2021, I have been
                teaching Mathematics to international students, helping them achieve their academic
                goals through interactive and personalised learning.
              </p>
              <p>
                My teaching approach focuses on building strong foundations, simplifying complex
                concepts and developing problem-solving skills in a supportive and engaging
                environment.
              </p>
            </div>
          </Reveal>
          <Reveal
            delay={160}
            className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft"
          >
            <h3 className="flex items-center gap-3 bg-navy-900 px-6 py-4 text-lg font-bold text-white">
              <Trophy className="size-5 text-sun-400" aria-hidden="true" /> Qualifications &
              Certifications
            </h3>
            <ul className="divide-y divide-navy-100 px-6">
              {qualifications.map((q) => {
                const Icon = q.icon;
                return (
                  <li key={q.title} className="flex items-start gap-4 py-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-navy-900">{q.title}</span>
                      {q.text && <span className="block text-sm text-muted">{q.text}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-surface py-20">
        <div className="container-page">
          <Reveal className="grid gap-10 rounded-3xl bg-white p-8 shadow-soft ring-1 ring-navy-100 md:grid-cols-[1fr_1.3fr] md:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-sm font-semibold text-white">
                <Briefcase className="size-4" aria-hidden="true" /> Teaching Experience
              </span>
              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">Mathematics Tutor</h2>
              <p className="mt-1 text-lg font-semibold text-muted">Online & Freelance</p>
              <p className="mt-3 inline-flex rounded-full bg-brand-600 px-4 py-1.5 font-display font-semibold text-white">
                Since {site.founder.since}
              </p>
              <p className="mt-6 font-hand text-3xl text-navy-800">
                Together Towards Better Results!
              </p>
            </div>
            <CheckList items={experience} />
          </Reveal>
        </div>
      </section>

      <Specialisation tagline="Personalised online Maths education for international students." />

      <section className="container-page pb-20">
        <Reveal className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-sun-300/60 bg-gradient-to-r from-sun-300/20 to-white p-8 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <span className="hidden size-14 items-center justify-center rounded-2xl bg-sun-400 text-navy-950 md:inline-flex">
              <Sigma className="size-7" aria-hidden="true" />
            </span>
            <p className="font-display text-2xl font-bold text-navy-900">
              Let&apos;s build a stronger <span className="text-brand-600">Maths foundation</span>{" "}
              together!
            </p>
          </div>
          <LinkButton href="/contact" size="lg">
            <CalendarCheck aria-hidden="true" /> Book a FREE Trial Class
          </LinkButton>
        </Reveal>
      </section>
    </>
  );
}
