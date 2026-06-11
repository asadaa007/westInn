"use client";

import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <Reveal className={`flex flex-col ${alignment} gap-5`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-gold/70" />
          <span className="hairline text-xs font-medium uppercase text-gold">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-gold/70" />
        </div>
      )}
      <h2
        className={`font-display text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-6xl ${
          light ? "text-cream" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl font-serif-luxe text-xl leading-relaxed sm:text-2xl ${
            light ? "text-cream/70" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
