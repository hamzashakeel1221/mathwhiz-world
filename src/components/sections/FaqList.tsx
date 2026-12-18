import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/content";

/** Native <details> accordion: accessible, keyboard friendly and works without JS. */
export function FaqList() {
  return (
    <ul className="grid items-start gap-4 md:grid-cols-2">
      {faqs.map((f, i) => (
        <li key={f.q}>
          <details
            className="group rounded-2xl border border-navy-100 bg-white shadow-soft transition-colors open:border-brand-200"
            open={i < 2}
          >
            <summary className="flex list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white">
                Q
              </span>
              <span className="flex-1 font-display font-semibold text-navy-900">{f.q}</span>
              <ChevronDown
                className="size-5 shrink-0 text-navy-700 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="-mt-1 px-5 pb-5 pl-[4.25rem] leading-relaxed text-muted">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
