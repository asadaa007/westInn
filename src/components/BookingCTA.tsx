"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, CalendarX, Phone, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { HOTEL } from "@/lib/data";

export function BookingCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      id="booking"
      ref={ref}
      className="relative flex min-h-[640px] items-center justify-center overflow-hidden bg-navy py-28"
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury hotel ambiance"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/75 to-navy/90" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="hairline text-xs uppercase text-gold">
              Your Stay Awaits
            </span>
            <span className="h-px w-10 bg-gold/60" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-medium leading-[1.1] text-cream sm:text-6xl">
            Reserve Your Luxury{" "}
            <span className="text-gradient-gold">Stay Today</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/75">
            Experience comfort, elegance, and exceptional hospitality in
            Faisalabad&rsquo;s premier business district.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={HOTEL.phoneHref}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-light via-gold to-gold px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-navy shadow-[0_18px_45px_-15px_rgba(212,175,55,0.85)] transition-all duration-500 hover:-translate-y-0.5"
            >
              <span className="relative z-10">Book Now</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-500 hover:border-gold hover:bg-gold/10 hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              Call Hotel
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mx-auto mt-12 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gold/20 bg-gold/15 sm:grid-cols-3">
            {[
              { icon: CalendarCheck, label: "Check-In", value: HOTEL.checkIn },
              { icon: CalendarX, label: "Check-Out", value: HOTEL.checkOut },
              { icon: Clock, label: "Reception", value: "24 Hours" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2 bg-navy/90 px-5 py-6"
              >
                <item.icon className="h-5 w-5 text-gold" />
                <p className="text-[10px] uppercase tracking-[0.18em] text-cream/60">
                  {item.label}
                </p>
                <p className="font-display text-xl text-cream">{item.value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
