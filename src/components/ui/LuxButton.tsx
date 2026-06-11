"use client";

import type { ReactNode } from "react";

interface LuxButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "gold" | "outline" | "ghost";
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function LuxButton({
  children,
  href = "#",
  variant = "gold",
  className = "",
  onClick,
  ariaLabel,
}: LuxButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy";

  const variants = {
    gold:
      "bg-gradient-to-r from-gold-light via-gold to-gold text-navy shadow-[0_18px_40px_-18px_rgba(212,175,55,0.8)] hover:shadow-[0_22px_55px_-15px_rgba(212,175,55,0.95)] hover:-translate-y-0.5",
    outline:
      "border border-gold/60 text-cream hover:border-gold hover:bg-gold hover:text-navy",
    ghost: "text-cream/90 hover:text-gold",
  };

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {variant === "gold" && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </a>
  );
}
