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

  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "-42%"]);
  const sunScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const waterY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-end overflow-hidden"
    >
      {/* Parallax sunset layers */}
      <motion.div style={{ y: skyY }} className="absolute inset-0 scale-110" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #07191c 0%, #143a3d 26%, #5a6a4f 46%, #c98a3f 64%, #e7873a 76%, #df5a35 88%, #b3411c 100%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: glowY }}
        className="sun-glow absolute left-1/2 top-[52%] aspect-square w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,236,184,0.95) 0%, rgba(248,196,108,0.7) 14%, rgba(231,135,58,0.35) 30%, rgba(223,90,53,0.08) 48%, transparent 62%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: sunY, scale: sunScale }}
        className="absolute left-1/2 top-[58%] h-[26vmin] w-[26vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, #fff5dc 0%, #ffe3a6 38%, #f6b860 70%, #ef9a48 100%)",
            boxShadow: "0 0 120px 30px rgba(248,196,108,0.55)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: waterY }}
        className="absolute inset-x-0 bottom-0 h-[36%]"
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(179,65,28,0) 0%, #9c4a2a 14%, #6f3f33 45%, #133236 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 h-full w-[40vmin] -translate-x-1/2 opacity-60 blur-[10px]"
          style={{
            background:
              "radial-gradient(60% 100% at 50% 0%, rgba(255,228,168,0.85) 0%, rgba(244,148,72,0.35) 38%, transparent 78%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 28%, #000 72%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 28%, #000 72%, transparent 100%)",
          }}
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, transparent 40%, rgba(7,25,28,0.55) 100%)",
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
