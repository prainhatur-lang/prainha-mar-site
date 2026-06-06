import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-out will-change-transform active:scale-[0.98]";

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  solid:
    "bg-ember text-shell shadow-[0_14px_30px_-12px_rgba(231,114,58,0.8)] hover:bg-coral hover:-translate-y-0.5",
  outline:
    "border border-ink/20 text-ink hover:border-ink/50 hover:bg-ink/[0.04]",
  ghost: "text-ink/80 hover:text-ink",
  light:
    "border border-shell/30 text-shell backdrop-blur-sm hover:bg-shell/10 hover:border-shell/60",
};

export function Button({
  children,
  variant = "solid",
  size = "md",
  className = "",
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
} & ComponentProps<typeof Link>) {
  return (
    <Link
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
