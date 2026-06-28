import type { MetadataRoute } from "next";
import { i18n } from "@/i18n/config";

const BASE = "https://www.prainhabar.com";
const SLUGS = ["", "cardapio", "aquaarena", "contato", "privacidade", "termos"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const lang of i18n.locales) {
    for (const slug of SLUGS) {
      entries.push({
        url: `${BASE}/${lang}${slug ? `/${slug}` : ""}`,
        changeFrequency: "weekly",
        priority: slug === "" ? 1 : 0.7,
      });
    }
  }
  return entries;
}
