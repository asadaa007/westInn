"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (dir: number) => {
    setDirection(dir);
    setIndex((p) => (p + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1);
      setIndex((p) => (p + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section className="relative overflow-hidden bg-cream py-28 lg:py-36">
      <Quote className="pointer-events-none absolute -left-6 top-16 h-56 w-56 text-gold/5" />
      <Quote className="pointer-events-none absolute -right-6 bottom-16 h-56 w-56 rotate-180 text-gold/5" />

      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Guest Experiences"
          title="Words From Our Guests"
        />

        <div className="relative mt-14 min-h-[260px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: direction * -60, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-6 flex gap-1.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold" />
                ))}
              </div>
              <p className="font-display text-2xl font-medium leading-relaxed text-navy sm:text-4xl sm:leading-[1.3]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="luxe-divider my-8 w-24" />
              <p className="font-serif-luxe text-xl font-semibold text-navy">
                {current.author}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold">
                {current.role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            aria-label="Previous testimonial"
            onClick={() => paginate(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-400 hover:border-gold hover:bg-gold hover:text-navy"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "w-7 bg-gold" : "w-1.5 bg-navy/20"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => paginate(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-400 hover:border-gold hover:bg-gold hover:text-navy"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
