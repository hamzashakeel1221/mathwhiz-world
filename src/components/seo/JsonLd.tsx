import { headers } from "next/headers";
import { site, siteUrl } from "@/lib/site";
import { faqs } from "@/lib/content";

export async function JsonLd({ data }: { data: Record<string, unknown> }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      // JSON.stringify output is safe here once "<" is escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    url,
    logo: `${url}/logo-original.jpg`,
    email: site.email,
    telephone: site.phoneDisplay.replace(/\s/g, ""),
    description: site.description,
    areaServed: "Worldwide",
    founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
    sameAs: Object.values(site.socials).map((s) => s.href),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
