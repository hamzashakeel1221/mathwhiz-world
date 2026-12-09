import type { Metadata } from "next";
import { ArrowRight, CalendarCheck, GraduationCap, Sparkles, Users } from "lucide-react";
import { highlights } from "@/lib/content";
import { site } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading, Underline } from "@/components/ui/Section";
import { MathBoard } from "@/components/sections/MathBoard";
import { FounderPortrait } from "@/components/sections/FounderCard";
import { Specialisation } from "@/components/sections/Specialisation";
import { RegionGrid } from "@/components/sections/RegionGrid";
import { Approach } from "@/components/sections/Approach";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd, organizationJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-50 via-white to-white">
        <div
          className="absolute inset-0 grid-paper [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="relative container-page grid items-center gap-14 pt-12 pb-20 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
          <div className="animate-fade-up">
            <p className="font-display text-sm font-semibold tracking-wide text-brand-700">
              {site.tagline}
            </p>
            <Underline className="mt-1 w-56 text-sun-500" />
            <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl">
              MathWhiz <span className="block text-brand-600">World Academy</span>
            </h1>
            <p className="mt-5 inline-flex rounded-full bg-navy-900 px-4 py-2 font-display text-sm font-semibold text-white sm:text-base">
              Your Trusted Online O-Level Maths Specialist
            </p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Personalised one-to-one online Mathematics sessions for{" "}
              <strong className="text-navy-900">Year 4 – 11</strong>, for students anywhere in the
              world.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/contact" size="lg">
                <CalendarCheck aria-hidden="true" /> Book a FREE Trial Class
              </LinkButton>
              <LinkButton href="/services" variant="ghost" size="lg">
                Explore Our Services <ArrowRight aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
          <MathBoard
            caption="Let's Learn Maths Together!"
            chips={[
              { icon: Users, label: "One-to-One", sub: "Live online sessions" },
              { icon: GraduationCap, label: "Year 4 – 11", sub: "O-Level · IGCSE · GCSE" },
            ]}
          />
        </div>
      </section>

      {/* About + founder */}
      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>About us</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">About MathWhiz World Academy</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We are an online Maths academy dedicated to helping students build strong concepts,
              develop problem-solving skills, and achieve top results. Our personalised one-to-one
              sessions are designed to make learning easy, engaging, and effective.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <li
                    key={h.title}
                    className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-white p-4 shadow-soft"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-sun-400/15 text-sun-600">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-navy-900">{h.title}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="rounded-3xl bg-surface p-6 ring-1 ring-navy-100 sm:p-8">
            <div className="grid items-center gap-8 sm:grid-cols-[1fr_200px]">
              <div>
                <Eyebrow>Meet the founder</Eyebrow>
                <h3 className="mt-4 text-4xl font-extrabold">{site.founder.name}</h3>
                <p className="mt-1 font-semibold text-brand-700">
                  {site.founder.role} · {site.founder.title}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  A dedicated and passionate Mathematics educator with a Bachelor&apos;s degree in
                  Mathematics and international teaching certifications. Since 2021, helping
                  students worldwide achieve their academic goals through interactive and
                  personalised learning.
                </p>
                <LinkButton href="/about" variant="secondary" className="mt-6">
                  Know More About Me <ArrowRight aria-hidden="true" />
                </LinkButton>
              </div>
              <div className="order-first sm:order-none">
                <FounderPortrait compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Specialisation />

      {/* Curricula */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Curricula"
          title="All Curricula & International Boards"
          text="Wherever you study, we follow your syllabus and exam board."
        />
        <div className="mt-12">
          <RegionGrid />
        </div>
        <div className="mt-10 text-center">
          <LinkButton href="/curricula" variant="ghost">
            <Sparkles aria-hidden="true" /> See all supported boards
          </LinkButton>
        </div>
      </section>

      <Approach />

      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  );
}
