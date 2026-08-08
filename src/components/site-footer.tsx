import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { path, site } from "@/lib/site";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const navLinks = [
    { label: dict.nav.about, href: `${path(lang)}#about` },
    { label: dict.nav.menu, href: path(lang, "cardapio") },
    { label: dict.nav.aquaarena, href: path(lang, "aquaarena") },
    { label: dict.nav.reserve, href: path(lang, "reservas") },
    { label: dict.nav.contact, href: path(lang, "contato") },
  ];

  return (
    <footer className="relative overflow-hidden bg-night text-shell">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(244,180,84,0.6), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #e7723a, transparent 70%)" }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8 md:py-20">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-prainha.png"
            alt="Prainha Bar"
            className="h-20 w-auto [filter:brightness(0)_invert(1)]"
          />
          <p className="mt-4 max-w-xs text-pretty text-shell/65">
            {dict.footer.tagline}
          </p>
          <p className="mt-6 text-sm text-shell/50">{dict.common.openDaily}</p>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-amber/80">
            {dict.footer.nav}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-shell/70">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-amber">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-amber/80">
            {dict.footer.contact}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-shell/70">
            <li>
              <a href={`tel:${site.phoneE164}`} className="hover:text-amber">
                {dict.common.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-amber">
                {site.email}
              </a>
            </li>
            <li className="max-w-[16rem] text-shell/55">{site.address}</li>
            <li className="flex gap-4 pt-2">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                Instagram
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-shell/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-shell/45 md:flex-row md:items-center md:justify-between md:px-8">
          {/* Identificação legal do estabelecimento — exigência da adquirente
              (prevenção): o site deve exibir razão social, CNPJ, endereço e
              telefone que liguem o e-commerce ao EC. */}
          <p>
            © {new Date().getFullYear()} Prainha Bar. {dict.footer.rights}
            <span className="block md:mt-0.5">
              PRAINHA TURISMO LTDA · CNPJ 33.159.574/0001-66 · {site.address} · Tel. {site.phoneDisplay}
            </span>
          </p>
          <div className="flex items-center gap-4">
            <Link href={path(lang, "privacidade")} className="transition-colors hover:text-shell/80">
              {lang === "pt" ? "Política de Privacidade" : "Privacy Policy"}
            </Link>
            <Link href={path(lang, "termos")} className="transition-colors hover:text-shell/80">
              {lang === "pt" ? "Termos de Uso" : "Terms of Use"}
            </Link>
            <span className="hidden md:inline">{dict.footer.madeWith}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
