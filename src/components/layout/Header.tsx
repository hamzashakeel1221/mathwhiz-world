"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, CalendarCheck } from "lucide-react";
import type { Route } from "next";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { LinkButton } from "@/components/ui/Button";

function isActive(pathname: string, href: string) {
  const base = href.split("#")[0] ?? href;
  return base === "/" ? pathname === "/" : pathname.startsWith(base);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-navy-100 bg-white/90 shadow-[0_8px_24px_-18px_rgb(11_37_82/0.35)] backdrop-blur-md"
          : "border-transparent bg-white",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href as Route}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors",
                      active
                        ? "bg-brand-600 text-white"
                        : "text-navy-800 hover:bg-navy-50 hover:text-brand-700",
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className="size-3.5 transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute top-full left-1/2 z-10 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="rounded-2xl border border-navy-100 bg-white p-2 shadow-lift">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href as Route}
                              className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-brand-50"
                            >
                              <span className="block text-sm font-semibold text-navy-900">
                                {c.label}
                              </span>
                              <span className="block text-[13px] text-muted">{c.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton href="/contact" className="hidden whitespace-nowrap sm:inline-flex lg:hidden">
            <CalendarCheck aria-hidden="true" /> Free Trial
          </LinkButton>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-navy-900 hover:bg-navy-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto border-t border-navy-100 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="divide-y divide-navy-100">
            {nav.map((item) => (
              <li key={item.label} className="py-1">
                <Link
                  href={item.href as Route}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-3 text-base font-semibold",
                    isActive(pathname, item.href) ? "text-brand-700" : "text-navy-900",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 ml-3 border-l border-navy-100 pl-3">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href as Route}
                          className="block px-2 py-2 text-[15px] text-muted hover:text-brand-700"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <LinkButton href="/contact" size="lg" className="mt-6 w-full">
            <CalendarCheck aria-hidden="true" /> Book a FREE Trial Class
          </LinkButton>
        </nav>
      </div>
    </header>
  );
}
