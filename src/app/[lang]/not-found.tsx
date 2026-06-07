import { Button, Arrow } from "@/components/button";

/**
 * 404 — renderizada dentro do layout [lang] (com nav, rodapé e fontes).
 * Como not-found não recebe params, usamos o idioma padrão (pt) no conteúdo.
 */
export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-deep text-shell">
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
          O link que você abriu não existe ou foi movido. Mas o melhor pôr do sol
          de Sergipe continua bem aqui, te esperando.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/pt" size="lg">
            Voltar ao início <Arrow />
          </Button>
          <Button href="/pt/cardapio" variant="light" size="lg">
            Ver cardápio
          </Button>
        </div>
      </div>
    </section>
  );
}
