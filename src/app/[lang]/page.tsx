import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { path, site } from "@/lib/site";
import { Button, Arrow } from "@/components/button";
import { Kicker, PhotoSlot } from "@/components/bits";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { HomeHero } from "@/components/home-hero";
import { CountUp } from "@/components/count-up";
import { GalleryLive } from "@/components/gallery-live";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const l = lang as Locale;
  const t = await getDictionary(l);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <HomeHero dict={t} lang={l} />

      {/* ---------- RATING STRIP ---------- */}
      <section className="border-b border-ink/5 bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {t.rating.items.map((r) => (
              <RevealItem
                key={r.source}
                className="flex items-baseline gap-3 border-l-2 border-ember/40 pl-4"
              >
                <CountUp value={r.score} className="font-display text-4xl text-ink" />
                <span className="text-sm leading-tight text-cocoa">
                  <span className="block font-medium text-ink">{r.source}</span>
                  {r.count}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="scroll-mt-24 bg-shell">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-8 md:py-32">
          <div>
            <Reveal>
              <Kicker>{t.about.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-balance font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                {t.about.title}
              </h2>
            </Reveal>
            {t.about.body.map((p, i) => (
              <Reveal key={i} delay={2 + i}>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-cocoa">
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={4}>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
                {t.about.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-display text-3xl text-ember">{s.value}</dt>
                    <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="relative">
              <PhotoSlot
                zoom
                src="/fotos/sign-sunset.jpg"
                alt={l === "pt" ? "Placa Prainha ao pôr do sol no rio Vaza Barris" : "Prainha sign at sunset by the Vaza Barris river"}
                label={l === "pt" ? "Pôr do sol no rio" : "Sunset over the river"}
                sizes="(max-width: 768px) 100vw, 45vw"
                className="aspect-[4/5] w-full rounded-[2rem] shadow-soft"
              />
              <PhotoSlot
                src="/fotos/goldenhour.jpg"
                alt={l === "pt" ? "Hora dourada na Prainha" : "Golden hour at Prainha"}
                sizes="160px"
                className="absolute -bottom-8 -left-8 hidden h-40 w-40 rounded-3xl border-8 border-shell shadow-soft sm:block"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- EXPERIENCE ---------- */}
      <section className="relative overflow-hidden bg-night text-shell">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <Kicker tone="amber">{t.experience.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-balance font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl">
                {t.experience.title}
              </h2>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.experience.items.map((item, i) => (
              <RevealItem
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-shell/10 bg-shell/[0.03] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-amber/30 hover:bg-shell/[0.07]"
              >
                <span className="block font-display text-5xl text-amber/40 transition-colors duration-500 group-hover:text-amber/80">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-display text-2xl tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-shell/65">
                  {item.text}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------- GASTRONOMY ---------- */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-8 md:py-32">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <PhotoSlot zoom src="/fotos/food.jpg" alt={l === "pt" ? "Petiscos da Prainha" : "Prainha snacks"} label={l === "pt" ? "Petiscos" : "Snacks"} sizes="(max-width: 768px) 45vw, 22vw" className="aspect-square rounded-2xl" />
              <PhotoSlot zoom src="/fotos/ambiance.jpg" alt={l === "pt" ? "Mesa ao pôr do sol" : "Table at sunset"} sizes="(max-width: 768px) 45vw, 22vw" className="mt-10 aspect-square rounded-2xl" />
              <PhotoSlot zoom src="/fotos/drink2.jpg" alt={l === "pt" ? "Drink ao pôr do sol" : "Drink at sunset"} sizes="(max-width: 768px) 45vw, 22vw" className="-mt-6 aspect-square rounded-2xl" />
              <PhotoSlot zoom src="/fotos/drink.jpg" alt={l === "pt" ? "Drink de kiwi" : "Kiwi drink"} label="Drinks" sizes="(max-width: 768px) 45vw, 22vw" className="aspect-square rounded-2xl" />
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <Kicker>{t.gastronomy.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-balance font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                {t.gastronomy.title}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-cocoa">
                {t.gastronomy.body}
              </p>
            </Reveal>

            <RevealGroup className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {t.gastronomy.dishes.map((d) => (
                <RevealItem key={d.name} className="group flex items-start justify-between gap-4 py-5 transition-all duration-300 hover:px-2">
                  <div className="transition-transform duration-300 group-hover:translate-x-1">
                    <h3 className="font-display text-xl text-ink transition-colors duration-300 group-hover:text-ember">
                      {d.name}
                    </h3>
                    <p className="mt-1 max-w-sm text-sm text-muted">{d.desc}</p>
                  </div>
                  <span className="mt-1 shrink-0 rounded-full bg-ember/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-rust transition-colors duration-300 group-hover:bg-ember group-hover:text-shell">
                    {d.tag}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={2}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={path(l, "cardapio")}>
                  {t.common.viewMenu} <Arrow />
                </Button>
                <Button href={site.menuOnlineUrl} target="_blank" rel="noopener" variant="outline">
                  {t.common.menuOnline} <Arrow />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- GRAUÇÁ (vídeo cinematográfico) ---------- */}
      <section className="relative overflow-hidden bg-night">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/grauca-poster.jpg"
          className="h-[60vh] min-h-[420px] w-full bg-night object-cover object-left-top sm:h-[80vh]"
        >
          <source src="/videos/grauca.mp4" type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/15 to-night/40" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-5 pb-12 md:px-8 md:pb-16">
            <Reveal>
              <Kicker tone="amber">{t.landmark.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-4 max-w-2xl text-balance font-display text-4xl leading-[1.02] tracking-tight text-shell sm:text-5xl">
                {t.landmark.title}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-shell/85">
                {t.landmark.text}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- AQUAARENA ---------- */}
      <section className="relative overflow-hidden">
        <PhotoSlot src="/fotos/aqua4.jpg" alt={l === "pt" ? "Parque AquaArena no rio" : "AquaArena park on the river"} sizes="100vw" className="absolute inset-0" />
        <div className="absolute inset-0 bg-night/55" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 text-shell md:px-8 md:py-36">
          <div className="max-w-xl">
            <Reveal>
              <Kicker tone="amber">{t.aquaarena.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 text-balance font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl">
                {t.aquaarena.title}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-shell/85">
                {t.aquaarena.body}
              </p>
            </Reveal>
            <Reveal delay={3}>
              <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-amber/40 bg-amber/10 px-4 py-2 text-sm font-medium text-amber">
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber" />
                {t.aquaarena.status.badge}
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8">
                <Button href={path(l, "aquaarena")} variant="light" size="lg">
                  {t.aquaarena.cta} <Arrow />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section id="gallery" className="scroll-mt-24 bg-shell">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <Kicker>{t.gallery.kicker}</Kicker>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl tracking-tight text-ink sm:text-5xl">
                  {t.gallery.title}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <p className="max-w-xs text-sm text-muted">{t.gallery.note}</p>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <GalleryLive
              slots={[
                { className: "aspect-[3/4] rounded-2xl md:row-span-2 md:aspect-auto", sizes: "(max-width: 768px) 50vw, 25vw" },
                { className: "aspect-square rounded-2xl", sizes: "(max-width: 768px) 50vw, 25vw" },
                { className: "aspect-square rounded-2xl", sizes: "(max-width: 768px) 50vw, 25vw" },
                { className: "aspect-square rounded-2xl md:col-span-2 md:aspect-auto", sizes: "(max-width: 768px) 100vw, 50vw" },
                { className: "aspect-square rounded-2xl", sizes: "(max-width: 768px) 50vw, 25vw" },
              ]}
              photos={[
                { src: "/fotos/ig/sunset.jpg", alt: l === "pt" ? "Pôr do sol no rio Vaza Barris" : "Sunset over the Vaza Barris river", label: l === "pt" ? "Pôr do sol" : "Sunset" },
                { src: "/fotos/ig/loungers.jpg", alt: l === "pt" ? "Espreguiçadeiras no deck à beira do rio" : "Loungers on the riverside deck", label: l === "pt" ? "À beira do rio" : "Riverside" },
                { src: "/fotos/ig/heart-frame.jpg", alt: l === "pt" ? "Coração de madeira na praia" : "Wooden heart frame on the beach" },
                { src: "/fotos/ig/aerial.jpg", alt: l === "pt" ? "Vista aérea do deck e da praia" : "Aerial view of the deck and beach", label: l === "pt" ? "Vista aérea" : "Aerial" },
                { src: "/fotos/ig/moqueca.jpg", alt: l === "pt" ? "Prato de frutos do mar" : "Seafood dish", label: l === "pt" ? "Da cozinha" : "From the kitchen" },
                { src: "/fotos/ig/deck.jpg", alt: l === "pt" ? "Mesas e guarda-sóis à beira d'água" : "Tables and umbrellas by the water" },
                { src: "/fotos/ig/drink-view.jpg", alt: l === "pt" ? "Drink na mesa com vista pro rio" : "Drink with a river view", label: "Drinks" },
                { src: "/fotos/ig/heart-sand.jpg", alt: l === "pt" ? "Coração na areia ao entardecer" : "Heart on the sand at dusk", label: l === "pt" ? "Pé na areia" : "On the sand" },
                { src: "/fotos/ig/umbrellas.jpg", alt: l === "pt" ? "Guarda-sóis e mesas na praia" : "Umbrellas and tables on the beach" },
                { src: "/fotos/ig/sashimi.jpg", alt: l === "pt" ? "Entrada fresca da cozinha" : "Fresh starter from the kitchen" },
                { src: "/fotos/ig/drink-kiwi.jpg", alt: l === "pt" ? "Drink de kiwi à beira do rio" : "Kiwi drink by the river" },
                { src: "/fotos/ig/letreiro.jpg", alt: l === "pt" ? "Letreiro Prainha Bar" : "Prainha Bar sign" },
                { src: "/fotos/ig/river.jpg", alt: l === "pt" ? "O rio Vaza Barris na foz" : "The Vaza Barris river" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 bg-deep text-shell">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-8 md:py-32">
          <div className="flex flex-col justify-center">
            <Reveal>
              <Kicker tone="amber">{t.visit.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl tracking-tight sm:text-5xl">
                {t.visit.title}
              </h2>
            </Reveal>

            <RevealGroup className="mt-10 space-y-7">
              <RevealItem>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber/80">
                  {t.visit.addressTitle}
                </h3>
                <p className="mt-2 text-shell/85">{site.address}</p>
              </RevealItem>
              <RevealItem>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber/80">
                  {t.visit.hoursTitle}
                </h3>
                <p className="mt-2 text-shell/85">{t.visit.hours}</p>
              </RevealItem>
              <RevealItem>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber/80">
                  {t.visit.parkingTitle}
                </h3>
                <p className="mt-2 text-shell/85">{t.visit.parking}</p>
              </RevealItem>
            </RevealGroup>

            <Reveal delay={2}>
              <p className="mt-8 max-w-md rounded-2xl border border-amber/20 bg-amber/5 p-5 text-sm text-shell/80">
                {t.visit.tip}
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8">
                <Button href={site.mapsUrl} variant="light">
                  {t.visit.directions} <Arrow />
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div className="overflow-hidden rounded-[2rem] border border-shell/10 shadow-soft">
              <iframe
                src={site.mapsEmbed}
                title="Prainha Bar — mapa"
                className="h-full min-h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- COMO FUNCIONA (3 passos) ---------- */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Kicker>{t.passos.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl tracking-tight text-ink sm:text-5xl">
                {t.passos.title}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-cocoa">
                {t.passos.subtitle}
              </p>
            </Reveal>
          </div>

          <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
            {t.passos.items.map((s) => (
              <RevealItem
                key={s.n}
                className="group relative overflow-hidden rounded-2xl border border-ink/8 bg-shell p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-ember/30 hover:shadow-soft"
              >
                <span className="block font-display text-6xl leading-none text-ember/30 transition-colors duration-500 group-hover:text-ember/70">
                  {s.n}
                </span>
                <h3 className="mt-5 font-display text-2xl tracking-tight text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={1}>
            <div className="mt-12 text-center">
              <Button href={path(l, "reservas")} size="lg">
                {t.common.reserve} <Arrow />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 bg-shell">
        <div className="mx-auto max-w-3xl px-5 py-24 md:px-8 md:py-32">
          <div className="text-center">
            <Reveal>
              <Kicker>{t.faq.kicker}</Kicker>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl tracking-tight text-ink sm:text-5xl">
                {t.faq.title}
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
                {t.faq.subtitle}
              </p>
            </Reveal>
          </div>

          <RevealGroup className="mt-12 space-y-3">
            {t.faq.items.map((item) => (
              <RevealItem key={item.q}>
                <details className="group rounded-2xl border border-ink/10 bg-cream/60 px-5 py-1 transition-colors duration-300 open:border-ember/30 open:bg-cream sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ember/10 text-ember transition-transform duration-300 group-open:rotate-45"
                      aria-hidden
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 text-sm leading-relaxed text-muted">{item.a}</p>
                </details>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: t.faq.items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="grain relative overflow-hidden bg-ember text-shell">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, #ffe3a6, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center md:py-32">
          <Reveal>
            <h2 className="text-balance font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl">
              {t.reservations.title}
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-shell/85">
              {t.hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button
                href={path(l, "reservas")}
                size="lg"
                className="bg-night text-shell hover:bg-night/80"
              >
                {t.common.reserve} <Arrow />
              </Button>
              <Button href={path(l, "contato")} variant="light" size="lg">
                {t.nav.contact}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
