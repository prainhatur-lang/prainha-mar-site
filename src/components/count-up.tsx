"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up the first number found in `value`, preserving prefix/suffix and
 * decimal style (comma vs dot). Non-numeric strings render unchanged.
 * Triggered by IntersectionObserver + rAF — no animation-library dependency.
 * e.g. "4,4" → counts to 4,4 · "Top 12%" → "Top " + 0→12 + "%".
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/[\d.,]+/);
  const [display, setDisplay] = useState(() =>
    match ? value.replace(match[0], formatZero(match[0])) : value,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;

    const raw = match[0];
    const usesComma = raw.includes(",");
    const target = parseFloat(raw.replace(",", "."));
    const decimals = raw.split(/[.,]/)[1]?.length ?? 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + raw.length);

    let raf = 0;
    let started = false;

    const run = () => {
      const duration = 1400;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        let n = (eased * target).toFixed(decimals);
        if (usesComma) n = n.replace(".", ",");
        setDisplay(`${prefix}${n}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          run();
          obs.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function formatZero(raw: string) {
  const decimals = raw.split(/[.,]/)[1]?.length ?? 0;
  const zero = (0).toFixed(decimals);
  return raw.includes(",") ? zero.replace(".", ",") : zero;
}
