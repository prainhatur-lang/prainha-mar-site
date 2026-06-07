import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { path, site, whatsappLink } from "@/lib/site";
import { Button, Arrow } from "@/components/button";
import { Kicker, PhotoSlot } from "@/components/bits";
import { PageHero } from "@/components/page-hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/aquaarena">): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(lang as Locale);
  return { title: t.aquaarena.page.title };
}

export default async function AquaArenaPage({ params }: PageProps<"/[lang]/aquaarena">) {
  const { lang } = await params;
  const l = lang as Locale;
  const t = await getDictionary(l);
  const a = t.aquaarena.page;

  return (
    <>
      <PageHero kicker={t.aquaarena.kicker} title={a.title} subtitle={a.subtitle} tone="river" />

      {/* Temporary closure — reopening July 2026 */}
      <section className="bg-amber/[0.08]">
        <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-ember/25 bg-shell p-5 shadow-[0_18px_40px_-32px_rgba(29,19,12,0.5)] sm:flex-row sm:items-center sm:gap-6">
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-ember px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-shell">
              <span className="h-2 w-2 animate-pulse rounded-full bg-shell" />
              {t.aquaarena.status.badge}
            </span>
            <p className="text-sm leading-relaxed text-cocoa">
              <strong className="text-ink">{t.aquaarena.status.title}.</strong>{" "}
              {t.aquaarena.status.notice}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-shell">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
          <Reveal>
            <p className="text-pretty text-xl leading-relaxed text-cocoa">{a.intro}</p>
          </Reveal>
          <Reveal delay={1}>
            <PhotoSlot
              zoom
              src="/fotos/ig-aqua.jpg"
              alt={l === "pt" ? "Parque aquático AquaArena no rio" : "AquaArena water park on the river"}
              label={l === "pt" ? "Parque aquático" : "Water park"}
              sizes="(max-width: 768px) 100vw, 45vw"
              className="aspect-[5/4] w-full rounded-[2rem] shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {a.features.map((f) => (
              <RevealItem
                key={f.title}
                className="rounded-2xl border border-ink/8 bg-shell p-8 shadow-[0_18px_40px_-30px_rgba(29,19,12,0.4)]"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-spray/15 text-spray">
                  <WaveIcon />
                </div>
                <h3 className="font-display text-2xl tracking-tight text-ink">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Tide notice — addresses the real review complaint */}
      <section className="bg-deep text-shell">
        <div className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <div className="rounded-[2rem] border border-amber/25 bg-amber/[0.07] p-8 md:p-12">
              <Kicker tone="amber">{a.noticeTitle}</Kicker>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-shell/85">
                {a.notice}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Button
                  href={whatsappLink(
                    l === "pt"
                      ? "Olá! Quero confirmar a previsão da maré para o AquaArena."
                      : "Hi! I'd like to check the tide forecast for AquaArena.",
                  )}
                  variant="light"
                >
                  WhatsApp <Arrow />
                </Button>
                <Button href={path(l, "reservas")} variant="light">
                  {t.common.reserve}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ember text-shell">
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center md:py-24">
          <Reveal>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
              {t.aquaarena.title}
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href={path(l, "reservas")} size="lg" className="bg-night text-shell hover:bg-night/80">
                {t.common.reserve} <Arrow />
              </Button>
              <Button href={site.mapsUrl} variant="light" size="lg">
                {t.visit.directions}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function WaveIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M2 8c2 0 2 1.6 4 1.6S8 8 10 8s2 1.6 4 1.6S16 8 18 8s2 1.6 4 1.6M2 14c2 0 2 1.6 4 1.6S8 14 10 14s2 1.6 4 1.6S16 14 18 14s2 1.6 4 1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
