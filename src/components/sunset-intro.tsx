"use client";

import { useEffect, useState } from "react";

/**
 * Abertura cinematográfica: ao carregar o site, o sol desce e a tela escurece
 * como um pôr do sol, revelando o herói. Toca só no carregamento (não na
 * navegação interna, pois vive no layout). Respeita prefers-reduced-motion.
 */
export function SunsetIntro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 3800);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  return (
    <div className="intro-root fixed inset-0 z-[120] overflow-hidden" aria-hidden>
      {/* céu (entardecer) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg,#1b2a4a 0%,#3f5a7a 18%,#9d7a4e 44%,#c98a3f 58%,#e7873a 74%,#df5a35 88%,#9c3f1f 100%)",
        }}
      />
      {/* sol + brilho, descendo (ANTES do horizonte → afunda atrás dele) */}
      <div
        className="intro-sun absolute left-1/2 h-[34vmin] w-[34vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, #fff6df 0%, #ffe3a6 40%, #f6b860 72%, #ef9a48 100%)",
          boxShadow:
            "0 0 130px 55px rgba(248,196,108,0.6), 0 0 240px 100px rgba(231,135,58,0.35)",
        }}
      />
      {/* faixa do rio/horizonte (o sol afunda aqui e some) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[30%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(156,63,31,0) 0%, #9c4a2a 18%, #7a3a2c 46%, #133236 100%)",
        }}
      />
      {/* véu que escurece a tela conforme o sol se põe */}
      <div
        className="intro-veil absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 95% at 50% 72%, rgba(7,25,28,0.15) 0%, #07191c 78%)",
        }}
      />
      {/* assinatura */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="intro-word font-display text-6xl tracking-tight text-shell sm:text-8xl">
          Prainha<span className="text-amber">.</span>
        </span>
      </div>
    </div>
  );
}
