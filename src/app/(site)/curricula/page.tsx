import type { Metadata } from "next";
import { Globe2, Star, BookOpen } from "lucide-react";
import { curriculaWhy, examBoards } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { MathBoard } from "@/components/sections/MathBoard";
import { RegionGrid } from "@/components/sections/RegionGrid";
import { CheckList } from "@/components/sections/CheckList";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Curricula & International Boards",
  description:
    "Maths tuition for Cambridge (CAIE) O-Level, IGCSE, GCSE (Edexcel, AQA), Oxford International, Cambridge Checkpoint, IB and national curricula in the UK, USA, UAE and Pakistan.",
  alternates: { canonical: "/curricula" },
};

export default function CurriculaPage() {
  return (
    <>
      <PageHero
        eyebrow="Curricula"
        title="Curricula &"
        accent="International Boards"
        subtitle="Learn with the Best. Excel Worldwide."
        text="We support students from all over the world, following a wide range of curricula and examination boards."
        aside={
          <MathBoard
            caption="Learn · Prepare · Succeed"
            formulas={["f(x) = x² − 4", "√49 = 7", "P(A) = ½"]}
            chips={[{ icon: Globe2, label: "Worldwide", sub: "Any time zone" }]}
          />
        }
      />

      <section id="boards" className="container-page scroll-mt-28 py-20">
        <SectionHeading eyebrow="Exam boards" title="Our Supported Boards" />
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {examBoards.map((b, i) => (
            <li key={b.name}>
              <Reveal
                delay={i * 50}
                className="flex h-full flex-col items-center justify-center rounded-2xl border border-navy-100 bg-white p-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-xl bg-navy-900 px-3 font-display text-sm font-bold text-white">
                  {b.short}
                </span>
                <span className="mt-3 font-display font-bold text-navy-900">{b.name}</span>
                <span className="text-sm text-muted">{b.detail}</span>
              </Reveal>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-center text-xl font-bold">National & regional curricula</h3>
        <div className="mt-6">
          <RegionGrid />
        </div>
      </section>

      <section id="global" className="container-page grid scroll-mt-28 gap-6 pb-16 lg:grid-cols-2">
        <Reveal className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-navy-100 sm:p-10">
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <Star className="size-6 text-sun-500" aria-hidden="true" /> Why Choose MathWhiz World
            Academy?
          </h2>
          <CheckList items={curriculaWhy} className="mt-6" />
        </Reveal>
        <Reveal
          delay={100}
          className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 sm:p-10"
        >
          <div className="absolute inset-0 grid-paper-dark" aria-hidden="true" />
          <div className="relative">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Globe2 className="size-6 text-brand-300" aria-hidden="true" /> Your Global Learning
              Partner
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-navy-100">
              No matter where you are (UK, USA, Malaysia, Dubai, Pakistan or anywhere in the world),
              MathWhiz World Academy is here to support your Maths journey!
            </p>
            <p className="mt-6 font-hand text-3xl text-sun-300">Study Globally, Achieve More!</p>
          </div>
        </Reveal>
      </section>

      <section className="container-page pb-20">
        <Reveal className="rounded-3xl bg-surface p-8 text-center ring-1 ring-navy-100">
          <h2 className="flex items-center justify-center gap-2 text-xl font-bold">
            <BookOpen className="size-5 text-brand-600" aria-hidden="true" /> Follow us for teaching
            tips, updates & more!
          </h2>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={site.socials.facebook.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-navy-900 shadow-soft ring-1 ring-navy-100 transition-colors hover:ring-brand-300"
            >
              <FacebookIcon className="size-5 text-[#1877F2]" /> Facebook
            </a>
            <a
              href={site.socials.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-navy-900 shadow-soft ring-1 ring-navy-100 transition-colors hover:ring-brand-300"
            >
              <InstagramIcon className="size-5 text-[#E1306C]" /> {site.socials.instagram.handle}
            </a>
            <a
              href={site.socials.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-navy-900 shadow-soft ring-1 ring-navy-100 transition-colors hover:ring-brand-300"
            >
              <LinkedInIcon className="size-5 text-[#0A66C2]" /> LinkedIn
            </a>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
