import type { ReactNode } from "react";
import Image from "next/image";

export function Kicker({
  children,
  className = "",
  tone = "ember",
}: {
  children: ReactNode;
  className?: string;
  tone?: "ember" | "amber" | "shell";
}) {
  const color =
    tone === "amber" ? "text-amber" : tone === "shell" ? "text-shell/70" : "text-ember";
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] ${color} ${className}`}
    >
      <span className="h-px w-7 bg-current opacity-60" />
      {children}
    </span>
  );
}

const tones: Record<string, string> = {
  sunset:
    "linear-gradient(150deg, #143a3d 0%, #c98a3f 55%, #df5a35 100%)",
  sand: "linear-gradient(150deg, #efe0c6 0%, #e2c9a0 100%)",
  river: "linear-gradient(150deg, #0c2a2e 0%, #2f6f6e 100%)",
  ember: "linear-gradient(150deg, #e7873a 0%, #b3411c 100%)",
  gold: "linear-gradient(150deg, #f4b454 0%, #e9a23b 60%, #e7723a 100%)",
};

/**
 * Intentional placeholder for a real photo. Swap for <Image> when photos arrive.
 */
export function PhotoSlot({
  tone = "sunset",
  label,
  className = "",
  zoom = false,
  src,
  alt = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  children,
}: {
  tone?: keyof typeof tones;
  label?: string;
  className?: string;
  zoom?: boolean;
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  const zoomCls = zoom
    ? "transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
    : "";
  return (
    <div
      className={`grain group relative overflow-hidden ${
        zoom ? "transition-shadow duration-500 hover:shadow-soft" : ""
      } ${className}`}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${zoomCls}`}
          />
          {label && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/55 to-transparent" />
          )}
        </>
      ) : (
        <>
          <div className={`absolute inset-0 ${zoomCls}`} style={{ background: tones[tone] }} />
          <div
            className="absolute inset-0 opacity-50 mix-blend-soft-light"
            style={{
              background:
                "radial-gradient(120% 80% at 70% 20%, rgba(255,255,255,0.4), transparent 60%)",
            }}
          />
        </>
      )}
      {/* sheen sweep on hover */}
      {zoom && (
        <div className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-full" />
      )}
      {label && (
        <span className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-night/30 px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest text-shell/95 backdrop-blur-sm">
          <CameraIcon /> {label}
        </span>
      )}
      {children}
    </div>
  );
}

function CameraIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1-2h7l1 2h2A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="12.5" r="3.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
