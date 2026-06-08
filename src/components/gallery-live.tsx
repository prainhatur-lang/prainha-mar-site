"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

export type GalleryPhoto = { src: string; alt: string; label?: string };
export type GallerySlot = { className: string; sizes: string };

/**
 * Galeria viva: cada quadro do mosaico troca de foto sozinho (crossfade +
 * leve zoom), em momentos diferentes, puxando de um acervo curado das fotos
 * do Instagram. Nunca mostra a mesma foto em dois quadros ao mesmo tempo.
 * Respeita prefers-reduced-motion e pausa quando a aba está oculta.
 */
export function GalleryLive({
  photos,
  slots,
  interval = 3200,
}: {
  photos: GalleryPhoto[];
  slots: GallerySlot[];
  interval?: number;
}) {
  const n = slots.length;
  // Estado inicial determinístico (igual no servidor e no cliente → sem hydration mismatch).
  const [current, setCurrent] = useState<number[]>(() =>
    slots.map((_, i) => i % photos.length),
  );
  const ptr = useRef<number>(n % photos.length);
  const tick = useRef<number>(0);

  useEffect(() => {
    if (photos.length <= n) return; // sem fotos extras pra rodar
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const id = setInterval(() => {
      if (document.hidden) return;
      setCurrent((prev) => {
        const slot = tick.current % n;
        tick.current += 1;
        // próxima foto que não esteja visível em nenhum quadro
        let p = ptr.current;
        let guard = 0;
        while (prev.includes(p) && guard < photos.length) {
          p = (p + 1) % photos.length;
          guard += 1;
        }
        ptr.current = (p + 1) % photos.length;
        const next = [...prev];
        next[slot] = p;
        return next;
      });
    }, interval);
    return () => clearInterval(id);
  }, [n, photos.length, interval]);

  return (
    <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
      {slots.map((slot, i) => {
        const photo = photos[current[i]];
        return (
          <div
            key={i}
            className={`grain group relative overflow-hidden transition-shadow duration-500 hover:shadow-soft ${slot.className}`}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={current[i]}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.1, ease: "easeInOut" },
                  scale: { duration: 6, ease: "easeOut" },
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={slot.sizes}
                  className="object-cover"
                />
                {photo.label && (
                  <>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/55 to-transparent" />
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-night/30 px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest text-shell/95 backdrop-blur-sm">
                      {photo.label}
                    </span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
