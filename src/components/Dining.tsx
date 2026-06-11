"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UtensilsCrossed, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { LuxButton } from "@/components/ui/LuxButton";
import { DINING_HIGHLIGHTS } from "@/lib/data";

export function Dining() {
  return (
    <section id="dining" className="relative overflow-hidden bg-ink py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Text */}
        <div>
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <UtensilsCrossed className="h-4 w-4 text-gold" />
              <span className="hairline text-xs font-medium uppercase text-gold">
                Dining Experience
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl font-medium leading-[1.1] text-cream sm:text-5xl">
              Exceptional Dining{" "}
              <span className="text-gradient-gold">Experiences</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-cream/65">
              Enjoy carefully prepared local and international cuisine in an
              elegant atmosphere designed for memorable dining experiences.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <ul className="mt-9 space-y-4">
              {DINING_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-cream/85"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-serif-luxe text-xl">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10">
              <LuxButton href="#booking" variant="outline">
                Reserve a Table
              </LuxButton>
            </div>
          </Reveal>
        </div>

        {/* Image collage */}
        <Reveal direction="left" className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-luxe"
              >
                <Image
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                  alt="Elegant restaurant interior"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-square overflow-hidden rounded-2xl shadow-luxe"
              >
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
                  alt="Fine dining plating"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            <div className="space-y-4 pt-10">
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-square overflow-hidden rounded-2xl shadow-luxe"
              >
                <Image
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                  alt="Buffet breakfast spread"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-luxe"
              >
                <Image
                  src="https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=800&q=80"
                  alt="Fresh beverages"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
