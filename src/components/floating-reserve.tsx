"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Botão "Reservar" flutuante no mobile — aparece ao rolar para baixo,
 * sempre a um toque de distância. Some no topo (pra não cobrir o herói).
 */
export function FloatingReserve({ href, label }: { href: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href={href}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-4 text-base font-semibold text-shell shadow-[0_16px_36px_-10px_rgba(231,114,58,0.95)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-28 opacity-0"
      }`}
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
