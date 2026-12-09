import type { Metadata } from "next";
import { Headphones, Mail, MessageCircleQuestion } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { MathBoard } from "@/components/sections/MathBoard";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd, faqJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers about levels, curricula, online sessions, free trial classes, timings and booking at MathWhiz World Academy.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <PageHero
        eyebrow="FAQs"
        title="Frequently Asked"
        accent="Questions"
        subtitle="Find quick answers to common queries!"
        aside={
          <MathBoard
            caption="Let's Make Maths Easy Together!"
            formulas={["?", "x = ?", "Ask anything"]}
            chips={[
              { icon: MessageCircleQuestion, label: "Still unsure?", sub: "We reply quickly" },
            ]}
          />
        }
      />

      <section className="container-page py-20">
        <FaqList />
      </section>

      <section className="container-page pb-16">
        <Reveal className="grid items-center gap-6 rounded-3xl bg-brand-50 p-8 ring-1 ring-brand-100 md:grid-cols-[auto_1fr_auto]">
          <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-navy-900 text-white">
            <Headphones className="size-8" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-bold">Need More Help?</h2>
            <p className="mt-1 text-muted">Feel free to contact us anytime!</p>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold break-all text-white transition-colors hover:bg-navy-800"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" /> {site.email}
          </a>
        </Reveal>
      </section>

      <CtaBand
        title="Have a Question? We're Here to Help!"
        text="Get in touch with MathWhiz World Academy today."
        cta="Contact Us"
      />
    </>
  );
}
