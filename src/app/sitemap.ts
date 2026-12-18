import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const pages = ["", "/about", "/services", "/curricula", "/success-stories", "/faqs", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return pages.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
