import type { Metadata } from "next";
import { DM_Serif_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display-src",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Página não encontrada · Prainha Bar",
  description: "A página que você procura não existe.",
};

/**
 * 404 global — usada para qualquer URL que não bate com nenhuma rota.
 * Precisa retornar um documento HTML completo (sem o layout [lang]).
 */
export default function GlobalNotFound() {
  return (
    <html lang="pt" className={`${display.variable} ${hanken.variable}`}>
      <body>
        <main className="grain relative flex min-h-screen items-center justify-center overflow-hidden bg-deep text-shell">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(248,196,108,0.55), transparent 65%)" }}
            aria-hidden
          />
          <div className="relative z-10 mx-auto max-w-xl px-5 py-24 text-center">
            <p className="font-display text-7xl leading-none text-amber sm:text-8xl">404</p>
            <h1 className="mt-5 text-balance font-display text-3xl tracking-tight sm:text-4xl">
              Essa página se perdeu no pôr do sol
            </h1>
            <p className="mx-auto mt-4 max-w-md text-pretty text-shell/80">
              O link que você abriu não existe ou foi movido. Mas o melhor pôr do
              sol de Sergipe continua bem aqui, te esperando.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="/pt"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-8 py-4 text-base font-medium text-shell shadow-[0_14px_30px_-12px_rgba(231,114,58,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral"
              >
                Voltar ao início →
              </a>
              <a
                href="/pt/cardapio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-shell/30 px-8 py-4 text-base font-medium text-shell backdrop-blur-sm transition-all duration-300 hover:border-shell/60 hover:bg-shell/10"
              >
                Ver cardápio
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
