"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { path } from "@/lib/site";

export function SiteNav({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { label: dict.nav.about, href: `${path(lang)}#about` },
    { label: dict.nav.menu, href: path(lang, "cardapio") },
    { label: dict.nav.aquaarena, href: path(lang, "aquaarena") },
    { label: dict.nav.gallery, href: `${path(lang)}#gallery` },
    { label: dict.nav.contact, href: path(lang, "contato") },
  ];

  const other: Locale = lang === "pt" ? "en" : "pt";
  const altPath = pathname.replace(/^\/(pt|en)/, `/${other}`);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-shell/90 shadow-[0_1px_0_rgba(29,19,12,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href={path(lang)} className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-sereia.png"
            alt="Prainha — Matapuã/SE"
            className={`h-9 w-auto transition-all duration-500 ${
              solid ? "" : "[filter:brightness(0)_invert(1)]"
            }`}
          />
          <span
            className={`font-display text-2xl leading-none tracking-tight transition-colors ${
              solid ? "text-ink" : "text-shell"
            }`}
          >
            Prainha
            <span className={solid ? "text-ember" : "text-amber"}>.</span>
          </span>
        </Link>

        <ul
          className={`hidden items-center gap-8 text-sm lg:flex ${
            solid ? "text-cocoa" : "text-shell/90"
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative py-1 transition-opacity after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href={altPath}
            aria-label={lang === "pt" ? "Mudar para o inglês" : "Switch to Portuguese"}
            className={`hidden rounded-full border px-3 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors sm:inline-flex ${
              solid
                ? "border-ink/15 text-cocoa hover:border-ink/40"
                : "border-shell/30 text-shell hover:border-shell/70"
            }`}
          >
            {other}
          </Link>

          <Link
            href={path(lang, "reservas")}
            className="hidden rounded-full bg-ember px-5 py-2.5 text-sm font-medium text-shell shadow-[0_12px_24px_-12px_rgba(231,114,58,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral md:inline-flex"
          >
            {dict.nav.reserve}
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={
              open
                ? lang === "pt" ? "Fechar menu" : "Close menu"
                : lang === "pt" ? "Abrir menu" : "Open menu"
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
              solid ? "text-ink hover:bg-ink/5" : "text-shell hover:bg-shell/10"
            }`}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={`h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-menu"
            className="overflow-hidden border-t border-ink/10 bg-shell lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4 text-lg text-ink">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block py-2.5 font-display"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="mt-3 flex items-center gap-3">
                <Link
                  href={path(lang, "reservas")}
                  className="flex-1 rounded-full bg-ember px-5 py-3 text-center text-sm font-medium text-shell"
                >
                  {dict.nav.reserve}
                </Link>
                <Link
                  href={altPath}
                  className="rounded-full border border-ink/15 px-4 py-3 text-xs font-medium uppercase tracking-widest text-cocoa"
                >
                  {other}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
