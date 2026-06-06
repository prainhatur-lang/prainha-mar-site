import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { Arrow } from "@/components/button";

export async function generateMetadata({ params }: PageProps<"/[lang]/contato">): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(lang as Locale);
  return { title: t.contact.kicker };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contato">) {
  const { lang } = await params;
  const l = lang as Locale;
  const t = await getDictionary(l);

  const channels = [
    {
      title: "WhatsApp",
      value: t.common.phone,
      href: whatsappLink(t.reservations.whatsappIntro),
      cta: t.contact.whatsapp,
    },
    {
      title: l === "pt" ? "Telefone" : "Phone",
      value: t.common.phone,
      href: `tel:${site.phoneE164}`,
      cta: t.contact.call,
    },
    {
      title: "E-mail",
      value: site.email,
      href: `mailto:${site.email}`,
      cta: t.contact.emailBtn,
    },
  ];

  return (
    <>
      <PageHero kicker={t.contact.kicker} title={t.contact.title} subtitle={t.contact.subtitle} />

      <section className="bg-shell">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {channels.map((c) => (
              <RevealItem
                key={c.title}
                className="flex flex-col rounded-2xl border border-ink/8 bg-cream p-8 shadow-[0_18px_40px_-30px_rgba(29,19,12,0.4)]"
              >
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                  {c.title}
                </h3>
                <p className="mt-3 font-display text-2xl text-ink">{c.value}</p>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-rust transition-colors hover:text-ember"
                >
                  {c.cta} <Arrow />
                </a>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <div>
                <h2 className="font-display text-3xl tracking-tight text-ink">
                  {t.visit.title}
                </h2>
                <div className="mt-6 space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      {t.visit.addressTitle}
                    </h3>
                    <p className="mt-1.5 text-cocoa">{site.address}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      {t.visit.hoursTitle}
                    </h3>
                    <p className="mt-1.5 text-cocoa">{t.visit.hours}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      {t.contact.followTitle}
                    </h3>
                    <div className="mt-2 flex gap-4 text-cocoa">
                      <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ember">Instagram</a>
                      <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ember">Facebook</a>
                      <a href={site.reviewsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ember">Google</a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="overflow-hidden rounded-[2rem] border border-ink/10 shadow-soft">
                <iframe
                  src={site.mapsEmbed}
                  title="Prainha Bar — mapa"
                  className="h-full min-h-[360px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
