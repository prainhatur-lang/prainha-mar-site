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
      {/* a foto real do pôr do sol (mesma do hero → emenda perfeita) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/por-do-sol.jpg')" }}
      />
      {/* sol + brilho descendo até a linha d'água da foto (~68%) e sumindo */}
      <div
        className="intro-sun absolute left-1/2 h-[26vmin] w-[26vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, #fff6df 0%, #ffe3a6 42%, #f6b860 74%, #ef9a48 100%)",
          boxShadow:
            "0 0 110px 48px rgba(248,196,108,0.55), 0 0 220px 90px rgba(231,135,58,0.32)",
        }}
      />
      {/* leve escurecido no topo só pra assinatura ficar legível (estático) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,25,28,0.5) 0%, rgba(7,25,28,0.1) 30%, transparent 55%)",
        }}
      />
      {/* assinatura: logomarca da sereia + nome */}
      <div className="intro-word absolute inset-0 flex flex-col items-center justify-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-sereia.png"
          alt="Prainha"
          className="h-20 w-auto [filter:brightness(0)_invert(1)] sm:h-28"
        />
        <span className="font-display text-6xl tracking-tight text-shell sm:text-8xl">
          Prainha<span className="text-amber">.</span>
        </span>
      </div>
    </div>
  );
}
