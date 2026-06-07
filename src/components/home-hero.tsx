"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { path } from "@/lib/site";
import { Button, Arrow } from "@/components/button";
import { Kicker } from "@/components/bits";
import { Reveal } from "@/components/reveal";

export function HomeHero({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax suave da foto real do pôr do sol ao rolar a página.
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-end overflow-hidden"
    >
      {/* Foto real do pôr do sol no rio Vaza-Barris (parallax suave) */}
      <motion.div
        style={{ y: photoY, scale: photoScale }}
        className="absolute inset-0"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/por-do-sol.jpg')" }}
        />
      </motion.div>

      {/* Escurece o topo (header) e a base (headline + botões) p/ legibilidade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,25,28,0.45) 0%, rgba(7,25,28,0.05) 24%, rgba(7,25,28,0) 46%, rgba(7,25,28,0.25) 66%, rgba(7,25,28,0.78) 100%)",
        }}
        aria-hidden
      />
      {/* Vinheta lateral suave */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 95% at 50% 32%, transparent 52%, rgba(7,25,28,0.5) 100%)",
        }}
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 [text-shadow:0_1px_24px_rgba(7,25,28,0.35)] md:px-8 md:pb-24">
        <Reveal>
          <Kicker tone="amber">{dict.hero.kicker}</Kicker>
        </Reveal>
        <Reveal delay={1}>
          <h1 className="mt-5 max-w-4xl text-balance font-display text-5xl leading-[0.95] tracking-tight text-shell sm:text-7xl lg:text-[5.5rem]">
            {dict.hero.title}
          </h1>
        </Reveal>
        <Reveal delay={2}>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-shell/85">
            {dict.hero.subtitle}
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={path(lang, "reservas")} size="lg">
              {dict.hero.ctaReserve} <Arrow />
            </Button>
            <Button href={path(lang, "cardapio")} variant="light" size="lg">
              {dict.hero.ctaMenu}
            </Button>
          </div>
        </Reveal>
        <Reveal delay={4}>
          <div className="mt-14 flex items-center gap-6 text-shell/70">
            <span className="inline-flex items-center gap-2 text-sm">
              <span className="text-amber" aria-hidden>
                ★★★★<span className="opacity-40">★</span>
              </span>{" "}
              4,4 · Google
            </span>
            <span className="hidden h-4 w-px bg-shell/25 sm:block" />
            <span className="hidden text-sm sm:inline">{dict.common.openDaily}</span>
          </div>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-3 text-shell/60 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
          {dict.hero.scroll}
        </span>
        <motion.span
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-px origin-top bg-shell/50"
        />
      </motion.div>
    </section>
  );
}
