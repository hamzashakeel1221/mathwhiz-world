import type { Metadata } from "next";
import { Clock, Globe, Mail, Phone, Send } from "lucide-react";
import { trustBadges } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/sections/PageHero";
import { MathBoard } from "@/components/sections/MathBoard";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a FREE trial Maths class or ask a question. Email, WhatsApp or send a message to MathWhiz World Academy.",
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Mail, label: "Email Us", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Contact Number", value: site.phoneDisplay, href: site.phoneHref },
  { icon: Globe, label: "Online Sessions", value: "Worldwide" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact"
        accent="Us"
        subtitle="We'd love to hear from you!"
        text="Have a question, need more information, or ready to book a free trial class? Get in touch with us anytime!"
        aside={
          <MathBoard
            caption="Let's Connect!"
            formulas={["1 message", "= 1 step closer", "to your goals"]}
            chips={[{ icon: Clock, label: "Quick replies", sub: "Usually within a day" }]}
          />
        }
      />

      <section className="container-page grid gap-6 pb-16 lg:grid-cols-[1fr_1.25fr]">
        <Reveal className="rounded-3xl border border-navy-100 bg-white p-7 shadow-soft sm:p-8">
          <h2 className="text-2xl font-bold">Our Contact Details</h2>
          <ul className="mt-6 space-y-5">
            {details.map((d) => {
              const Icon = d.icon;
              const body = (
                <>
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold text-navy-900">{d.label}</span>
                    <span className="block break-all text-muted">{d.value}</span>
                  </span>
                </>
              );
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="flex items-center gap-4 rounded-2xl transition-colors hover:text-brand-700"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-8 border-t border-navy-100 pt-6">
            <h3 className="font-display text-lg font-bold">Follow Us on Social Media</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={site.socials.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-brand-700"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white">
                    <InstagramIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">Instagram</span>
                    <span className="block text-sm text-muted">
                      {site.socials.instagram.handle}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.socials.facebook.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-brand-700"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#1877F2] text-white">
                    <FacebookIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">Facebook</span>
                    <span className="block text-sm text-muted">{site.socials.facebook.handle}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-brand-700"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#0A66C2] text-white">
                    <LinkedInIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">LinkedIn</span>
                    <span className="block text-sm text-muted">{site.socials.linkedin.handle}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-brand-700"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#1fa855] text-white">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">WhatsApp</span>
                    <span className="block text-sm text-muted">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal
          delay={100}
          className="rounded-3xl bg-gradient-to-b from-brand-50 to-white p-7 ring-1 ring-brand-100 sm:p-8"
        >
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <Send className="size-6 text-brand-600" aria-hidden="true" /> Send Us a Message
          </h2>
          <p className="mt-1 mb-6 text-muted">We usually reply within a day.</p>
          <ContactForm />
        </Reveal>
      </section>

      <section className="container-page pb-20">
        <ul className="grid grid-cols-2 divide-navy-100 rounded-3xl border border-navy-100 bg-surface lg:grid-cols-4 lg:divide-x">
          {trustBadges.map((b) => {
            const Icon = b.icon;
            return (
              <li key={b.title} className="flex flex-col items-center gap-3 p-6 text-center">
                <Icon className="size-8 text-brand-600" aria-hidden="true" />
                <span className="font-display text-sm font-semibold text-navy-900">{b.title}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
