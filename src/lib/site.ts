import type { Locale } from "@/i18n/config";

/**
 * Central place for contact info and external links.
 * Update DELIVERY_URL / RESERVAS_URL when the real endpoints are ready.
 */
export const site = {
  phoneDisplay: "(79) 99600-7289",
  phoneE164: "+5579996007289",
  /** WhatsApp de atendimento (Nina) — só chat; ligação continua no phoneE164. */
  whatsappDisplay: "(79) 99674-9949",
  whatsapp: "5579996749949",
  email: "mar@prainhabar.com",
  address: "Aracaju · SE",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Prainha+Mar+Aracaju",
  mapsEmbed:
    "https://www.google.com/maps?q=Prainha+Mar+Aracaju&output=embed",
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Prainha+Mar+Aracaju",
  instagram: "https://www.instagram.com/prainhase/",
  facebook: "https://www.facebook.com/prainhase",
  menuOnlineUrl: "https://mar.menudino.com.br",
  aquaArenaUrl: "https://www.prainhamar.com.br/",
  reservationUrl: "https://app.prainhabar.com/reservar/e899dae2-38bf-4f3f-9149-7effd059fab8",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

const pages = ["", "cardapio", "aquaarena", "reservas", "contato", "privacidade", "termos"] as const;
export type PageSlug = (typeof pages)[number];

export function path(lang: Locale, slug: PageSlug = "") {
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}
