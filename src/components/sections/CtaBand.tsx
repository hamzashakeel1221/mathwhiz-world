import { ArrowRight, Send } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  title = "Ready to Excel in Maths?",
  text = "Join MathWhiz World Academy today and take the first step towards your goals!",
  cta = "Get in Touch",
}: {
  title?: string;
  text?: string;
  cta?: string;
}) {
  return (
    <section className="container-page pb-20">
      <Reveal className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-10 sm:px-10 md:py-12">
        <div className="absolute inset-0 grid-paper-dark" aria-hidden="true" />
        <div
          className="absolute -top-24 -right-16 size-72 rounded-full bg-brand-500/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-5">
            <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15 sm:inline-flex">
              <Send className="size-7" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
              <p className="mt-2 max-w-xl text-navy-100">{text}</p>
            </div>
          </div>
          <LinkButton href="/contact" size="lg" className="shrink-0">
            {cta} <ArrowRight aria-hidden="true" />
          </LinkButton>
        </div>
      </Reveal>
    </section>
  );
}
