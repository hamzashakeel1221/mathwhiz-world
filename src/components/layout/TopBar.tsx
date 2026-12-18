import { Globe, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/Icons";

export function TopBar() {
  return (
    <div className="bg-navy-950 text-[13px] text-navy-100">
      <div className="container-page flex h-10 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-5">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-w-0 items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="size-4 shrink-0 text-brand-300" aria-hidden="true" />
            <span className="truncate">{site.email}</span>
          </a>
          <span className="hidden items-center gap-2 sm:inline-flex">
            <Globe className="size-4 text-brand-300" aria-hidden="true" />
            {site.sessions}
          </span>
        </div>
        <SocialLinks className="text-navy-100" />
      </div>
    </div>
  );
}

export function SocialLinks({
  className,
  size = "sm",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const box = size === "sm" ? "size-7" : "size-10";
  const icon = size === "sm" ? "size-3.5" : "size-[18px]";
  return (
    <ul className={`flex items-center gap-2 ${className ?? ""}`}>
      {(
        [
          ["facebook", FacebookIcon],
          ["instagram", InstagramIcon],
          ["linkedin", LinkedInIcon],
        ] as const
      ).map(([key, Icon]) => {
        const s = site.socials[key];
        return (
          <li key={key}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              className={`inline-flex ${box} items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-500 hover:text-white`}
            >
              <Icon className={icon} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
