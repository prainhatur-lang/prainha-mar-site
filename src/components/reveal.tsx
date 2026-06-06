"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Tag = "div" | "section" | "li" | "span" | "h2" | "p";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function useReveal(delaySteps = 0) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    // Safety net: never leave content permanently hidden.
    const t = setTimeout(() => setShown(true), 1600);
    return () => {
      obs.disconnect();
      clearTimeout(t);
    };
  }, []);

  const style: React.CSSProperties = {
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : "translateY(28px)",
    transition: `opacity 0.8s ${EASE} ${delaySteps * 0.08}s, transform 0.8s ${EASE} ${delaySteps * 0.08}s`,
    willChange: "opacity, transform",
  };

  return { ref, style };
}

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const { ref, style } = useReveal(delay);
  const Comp = as as "div";
  return (
    <Comp ref={ref as React.Ref<HTMLDivElement>} className={className} style={style}>
      {children}
    </Comp>
  );
}

/** Container that staggers its RevealItem children by DOM order. */
export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealItem({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, style } = useReveal(delay);
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className={className} style={style}>
      {children}
    </div>
  );
}
