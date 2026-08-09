import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getMenu } from "@/i18n/menu";
import { path, site } from "@/lib/site";
import { Button, Arrow } from "@/components/button";
import { PageHero } from "@/components/page-hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { PhotoSlot } from "@/components/bits";

export async function generateMetadata({ params }: PageProps<"/[lang]/cardapio">): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(lang as Locale);
  return { title: t.nav.menu };
}

export default async function MenuPage({ params }: PageProps<"/[lang]/cardapio">) {
  const { lang } = await params;
  const l = lang as Locale;
  const t = await getDictionary(l);
  const menu = getMenu(l);

  return (
    <>
      <PageHero kicker={t.nav.menu} title={t.gastronomy.title} subtitle={menu.intro}>
        <Button href={site.menuOnlineUrl} target="_blank" rel="noopener" variant="light" size="lg">
          {t.common.menuOnline} <Arrow />
        </Button>
      </PageHero>

      {/* Mosaico de pratos — fotos reais da casa */}
      <section className="bg-shell">
        <div className="mx-auto max-w-5xl px-5 pt-14 md:px-8 md:pt-20">
          <Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <PhotoSlot
                zoom
                src="/fotos/ig/moqueca.jpg"
                alt={l === "pt" ? "Moqueca de frutos do mar da Prainha" : "Prainha seafood moqueca"}
                label={l === "pt" ? "Moquecas" : "Moquecas"}
                sizes="(max-width: 768px) 45vw, 22vw"
                className="aspect-square rounded-2xl"
              />
              <PhotoSlot
                zoom
                src="/fotos/ig/sashimi.jpg"
                alt={l === "pt" ? "Entrada fresca da cozinha" : "Fresh starter from the kitchen"}
                label={l === "pt" ? "Frescor do mar" : "From the sea"}
                sizes="(max-width: 768px) 45vw, 22vw"
                className="mt-6 aspect-square rounded-2xl md:mt-10"
              />
              <PhotoSlot
                zoom
                src="/fotos/food.jpg"
                alt={l === "pt" ? "Petiscos da Prainha" : "Prainha snacks"}
                label={l === "pt" ? "Petiscos" : "Snacks"}
                sizes="(max-width: 768px) 45vw, 22vw"
                className="aspect-square rounded-2xl md:-mt-6"
              />
              <PhotoSlot
                zoom
                src="/fotos/ig/drink-kiwi.jpg"
                alt={l === "pt" ? "Drink autoral à beira do rio" : "Signature drink by the river"}
                label="Drinks"
                sizes="(max-width: 768px) 45vw, 22vw"
                className="mt-6 aspect-square rounded-2xl md:mt-4"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-shell">
        <div className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
          <div className="space-y-20">
            {menu.categories.map((cat) => (
              <div key={cat.id}>
                <Reveal>
                  <div className="flex items-center gap-5">
                    <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
                      {cat.title}
                    </h2>
                    <span className="h-px flex-1 bg-ink/10" />
                  </div>
                </Reveal>

                <RevealGroup className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                  {cat.items.map((item) => (
                    <RevealItem key={item.name} className="group cursor-default">
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-xl text-ink transition-colors duration-300 group-hover:text-ember">
                          {item.name}
                        </h3>
                        {item.featured && (
                          <span className="rounded-full bg-ember/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rust">
                            {l === "pt" ? "Destaque" : "Pick"}
                          </span>
                        )}
                        <span className="h-px flex-1 translate-y-[-3px] border-b border-dashed border-ink/15" />
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.desc}
                      </p>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            ))}
          </div>

          <Reveal>
            <p className="mt-20 rounded-2xl border border-ink/10 bg-cream p-6 text-center text-sm text-muted">
              {menu.note}
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href={path(l, "reservas")} size="lg">
                {t.common.reserve} <Arrow />
              </Button>
              <Button href={site.menuOnlineUrl} target="_blank" rel="noopener" variant="outline" size="lg">
                {t.common.menuOnline} <Arrow />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
