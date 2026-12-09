import Link from "next/link";
import type { Route } from "next";
import { Globe, Mail, Phone } from "lucide-react";
import { site, nav } from "@/lib/site";
import { LogoMark } from "@/components/ui/Logo";
import { SocialLinks } from "./TopBar";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-lg">
            <LogoMark className="h-11 w-12" />
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold text-white">MathWhiz</span>
              <span className="block font-display text-sm font-semibold text-brand-300">
                World Academy
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-200">
            Personalised one-to-one online Mathematics for Year 4 – 11. {site.tagline}
          </p>
          <SocialLinks size="md" className="mt-5 text-white" />
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href as Route} className="transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-3 hover:text-white"
              >
                <Mail className="size-4 text-brand-300" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                <Phone className="size-4 text-brand-300" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <Globe className="size-4 text-brand-300" aria-hidden="true" /> {site.sessions}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-200 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-hand text-base text-brand-300">Let&apos;s learn Maths together!</p>
        </div>
      </div>
    </footer>
  );
}
