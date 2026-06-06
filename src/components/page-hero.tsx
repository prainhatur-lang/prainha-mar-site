import type { ReactNode } from "react";
import { Kicker } from "./bits";
import { Reveal } from "./reveal";

const gradients: Record<string, string> = {
  sunset: "linear-gradient(160deg, #07191c 0%, #15474c 35%, #c98a3f 78%, #df5a35 100%)",
  river: "linear-gradient(160deg, #07191c 0%, #0c2a2e 45%, #2f6f6e 100%)",
  ember: "linear-gradient(160deg, #0c2a2e 0%, #b3411c 70%, #e7873a 100%)",
};

export function PageHero({
  kicker,
  title,
  subtitle,
  tone = "sunset",
  children,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  tone?: keyof typeof gradients;
  children?: ReactNode;
}) {
  return (
    <section
      className="grain relative overflow-hidden"
      style={{ background: gradients[tone] }}
    >
      <div
        className="sun-glow pointer-events-none absolute -top-32 left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full opacity-60 blur-2xl"
        style={{ background: "radial-gradient(circle, rgba(255,236,184,0.7), transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 text-shell md:px-8 md:pb-20 md:pt-44">
        <Reveal>
          <Kicker tone="amber">{kicker}</Kicker>
        </Reveal>
        <Reveal delay={1}>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={2}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-shell/85">
              {subtitle}
            </p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={3}>
            <div className="mt-9">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
