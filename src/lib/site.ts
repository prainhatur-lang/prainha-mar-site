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
  email: "prainha@prainhabar.com",
  address: "Estr. Matapoã, 2288 — Matapoã (Parque Santo Antonio), Aracaju · SE",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Prainha+Bar+Matapoa+Aracaju",
  mapsEmbed:
    "https://www.google.com/maps?q=Prainha+Bar+Matapoa+Aracaju&output=embed",
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Prainha+Bar+Aracaju",
  instagram: "https://www.instagram.com/prainha.se/",
  facebook: "https://www.facebook.com/prainha.se",
  // Cardápio online oficial (Menudino) — sempre atualizado, com preços e pedido.
  menuOnlineUrl: "https://prainha.menudino.com.br",
  aquaArenaUrl: "https://www.prainhabar.com/",
  // Página pública de reserva do cliente (concilia) — escolhe área/data/hora/pessoas.
  reservationUrl: "https://reservas.prainhabar.com",
  // Tabuara (caso vire site multi-filial): /reservar/6dd10ed01259fc44d1e0c67d1d29bf986ccb22e8a527d0419cc6a4c35a6e534e
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

const pages = ["", "cardapio", "aquaarena", "reservas", "contato", "privacidade", "termos"] as const;
export type PageSlug = (typeof pages)[number];

export function path(lang: Locale, slug: PageSlug = "") {
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}
