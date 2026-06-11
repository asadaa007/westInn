"use client";

import { Counter } from "@/components/ui/Counter";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { STATS } from "@/lib/data";

export function TrustIndicators() {
  return (
    <section className="relative z-20 -mt-16 px-6">
      <div className="mx-auto max-w-6xl">
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/20 bg-gold/20 shadow-luxe lg:grid-cols-4">
          {STATS.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="group bg-navy px-6 py-10 text-center transition-colors duration-500 hover:bg-ink"
            >
              <div className="font-display text-4xl font-semibold text-gradient-gold sm:text-5xl">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </div>
              <div className="mx-auto mt-4 h-px w-8 bg-gold/40 transition-all duration-500 group-hover:w-14" />
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-cream/70">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
