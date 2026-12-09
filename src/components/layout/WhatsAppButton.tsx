import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppButton() {
  const href = `${site.whatsapp}?text=${encodeURIComponent("Hi MathWhiz World Academy! I'd like to book a FREE trial class.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-lift transition-transform duration-200 hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
