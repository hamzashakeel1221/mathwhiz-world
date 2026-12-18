import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function FacebookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A21 21 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
    </svg>
  );
}

export function InstagramIcon(props: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.5 13.4c0-3.1-1.65-4.55-3.86-4.55-1.78 0-2.58.98-3.02 1.67V8.5h-3.38c.04.95 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.69.13-.93.27-.69.9-1.4 1.95-1.4 1.38 0 1.93 1.05 1.93 2.59V20h3.37v-6.6Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 3a8.94 8.94 0 0 0-7.7 13.5L3 21l4.62-1.3A8.95 8.95 0 1 0 12.04 3Zm0 16.3c-1.4 0-2.77-.38-3.96-1.1l-.28-.17-2.74.77.78-2.67-.18-.29a7.35 7.35 0 1 1 6.38 3.46Zm4.03-5.5c-.22-.11-1.3-.64-1.5-.71-.2-.08-.35-.11-.5.11-.15.22-.57.71-.7.86-.13.15-.26.17-.48.06a6 6 0 0 1-1.77-1.1 6.6 6.6 0 0 1-1.22-1.52c-.13-.22 0-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.42a.8.8 0 0 0-.58.27c-.2.22-.77.75-.77 1.83s.79 2.12.9 2.27c.11.15 1.55 2.37 3.76 3.32.53.23.94.36 1.26.46.53.17 1.01.15 1.39.09.42-.06 1.3-.53 1.48-1.05.18-.52.18-.96.13-1.05-.06-.1-.2-.15-.43-.26Z" />
    </svg>
  );
}

/** Simplified national flags, drawn in SVG so they look the same on every OS. */
export function Flag({ code, className }: { code: "uk" | "us" | "pk" | "ae"; className?: string }) {
  const common = { viewBox: "0 0 60 40", className, role: "img" as const };
  switch (code) {
    case "uk":
      return (
        <svg {...common} aria-label="United Kingdom flag">
          <clipPath id="uk-c">
            <rect width="60" height="40" rx="4" />
          </clipPath>
          <g clipPath="url(#uk-c)">
            <rect width="60" height="40" fill="#012169" />
            <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
            <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
            <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
            <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
          </g>
        </svg>
      );
    case "us":
      return (
        <svg {...common} aria-label="United States flag">
          <clipPath id="us-c">
            <rect width="60" height="40" rx="4" />
          </clipPath>
          <g clipPath="url(#us-c)">
            <rect width="60" height="40" fill="#fff" />
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} y={i * 6.15} width="60" height="3.08" fill="#B22234" />
            ))}
            <rect width="26" height="21.5" fill="#3C3B6E" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={4 + (i % 4) * 6}
                cy={4 + Math.floor(i / 4) * 6.5}
                r="1.2"
                fill="#fff"
              />
            ))}
          </g>
        </svg>
      );
    case "pk":
      return (
        <svg {...common} aria-label="Pakistan flag">
          <clipPath id="pk-c">
            <rect width="60" height="40" rx="4" />
          </clipPath>
          <g clipPath="url(#pk-c)">
            <rect width="60" height="40" fill="#01411C" />
            <rect width="15" height="40" fill="#fff" />
            <circle cx="38" cy="20" r="10" fill="#fff" />
            <circle cx="41" cy="17.5" r="8.6" fill="#01411C" />
            <path
              d="M45 12.5l1.1 3.1 3.3.1-2.6 2 .9 3.2-2.7-1.9-2.7 1.9.9-3.2-2.6-2 3.3-.1z"
              fill="#fff"
            />
          </g>
        </svg>
      );
    case "ae":
      return (
        <svg {...common} aria-label="United Arab Emirates flag">
          <clipPath id="ae-c">
            <rect width="60" height="40" rx="4" />
          </clipPath>
          <g clipPath="url(#ae-c)">
            <rect width="60" height="40" fill="#fff" />
            <rect width="60" height="13.3" fill="#00732F" />
            <rect y="26.7" width="60" height="13.3" fill="#000" />
            <rect width="16" height="40" fill="#FF0000" />
          </g>
        </svg>
      );
  }
}
