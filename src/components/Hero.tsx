"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin, Star } from "lucide-react";
import { HERO_SLIDES, HOTEL } from "@/lib/data";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "55%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const id = setInterval(
      () => setActive((p) => (p + 1) % HERO_SLIDES.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex h-screen min-h-[680px] w-full items-center justify-center overflow-hidden bg-navy"
    >
      {/* Slideshow */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
        {HERO_SLIDES.map((src, i) => (
          <motion.div
            key={src}
            initial={false}
            animate={{ opacity: i === active ? 1 : 0 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={src}
              alt="West Inn Hotel luxury interior"
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/45 to-navy/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-transparent to-navy/60" />

      {/* Floating decorative elements */}
      <div className="pointer-events-none absolute left-[8%] top-[22%] h-px w-24 bg-gold/40 animate-[float_7s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute right-[10%] top-[30%] h-2 w-2 rounded-full border border-gold/50 animate-[float_5s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute bottom-[26%] right-[16%] h-16 w-px bg-gold/30 animate-[float_8s_ease-in-out_infinite]" />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-7 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-gold/60" />
          <span className="flex items-center gap-1.5 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold" />
            ))}
          </span>
          <span className="hairline text-[10px] uppercase text-cream/80">
            Refined Hospitality
          </span>
          <span className="h-px w-10 bg-gold/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.3, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl font-medium leading-[0.95] text-cream sm:text-7xl lg:text-8xl"
        >
          WEST INN HOTEL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.9 }}
          className="mx-auto mt-6 max-w-2xl font-serif-luxe text-2xl italic leading-snug text-gold-light sm:text-3xl"
        >
          Experience Refined Hospitality
          <br className="hidden sm:block" /> In The Heart of Faisalabad
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1 }}
          className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base"
        >
          Premium accommodations, exceptional dining, and world-class service
          for business and leisure travelers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#booking"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-light via-gold to-gold px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-navy shadow-[0_18px_45px_-15px_rgba(212,175,55,0.85)] transition-all duration-500 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Book Your Stay</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#rooms"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm transition-all duration-500 hover:border-gold hover:bg-gold/10 hover:text-gold"
          >
            Explore Rooms
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-10 flex items-center justify-center gap-2 text-xs text-cream/60"
        >
          <MapPin className="h-3.5 w-3.5 text-gold" />
          949 Mall Road, Faisalabad &middot; Connected to Regency Plaza
        </motion.div>
      </motion.div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === active ? "w-8 bg-gold" : "w-3 bg-cream/40 hover:bg-cream/70"
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-2 text-cream/60 transition-colors hover:text-gold lg:flex"
      >
        <span className="hairline text-[9px] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative flex h-10 w-[18px] justify-center rounded-full border border-cream/30">
          <span className="absolute top-1.5 h-1.5 w-1.5 rounded-full bg-gold animate-[scroll-dot_2s_ease-in-out_infinite]" />
        </span>
        <ChevronDown className="h-4 w-4" />
      </a>
    </section>
  );
}
