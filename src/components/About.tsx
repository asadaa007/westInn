"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-28 lg:py-36">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-60" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Image collage */}
        <Reveal direction="right" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxe">
            <Image
              src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
              alt="West Inn Hotel elegant room"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="absolute -bottom-8 -left-6 hidden w-44 overflow-hidden rounded-xl border-4 border-cream shadow-luxe sm:block lg:w-52"
          >
            <div className="relative aspect-square">
              <Image
                src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=600&q=80"
                alt="Hotel lobby detail"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -right-4 -top-6 flex items-center gap-3 rounded-xl bg-navy px-5 py-4 shadow-gold lg:-right-8"
          >
            <Award className="h-8 w-8 text-gold" />
            <div className="leading-tight">
              <p className="font-display text-lg text-cream">Premier</p>
              <p className="text-[10px] uppercase tracking-widest text-gold/80">
                Mall Road
              </p>
            </div>
          </motion.div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="hairline text-xs font-medium uppercase text-gold">
                About The Hotel
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl font-medium leading-[1.1] text-navy sm:text-5xl">
              A Refined Address in the City&rsquo;s Most{" "}
              <span className="text-gradient-gold">Prestigious District</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="luxe-divider my-8 max-w-xs" />
          </Reveal>
          <Reveal delay={0.25}>
            <p className="text-base leading-relaxed text-muted">
              West Inn Hotel Faisalabad offers a refined hospitality experience
              in the city&rsquo;s most prestigious commercial district.
              Strategically located on Mall Road and connected to Regency Plaza,
              the hotel provides seamless access to shopping, business centers,
              and major city landmarks.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Whether visiting for business meetings, family travel, or leisure
              stays, guests enjoy elegant accommodations, personalized service,
              premium dining, and modern amenities designed for comfort and
              convenience.
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { k: "Prime", v: "Mall Road Location" },
                { k: "Connected", v: "Regency Plaza Mall" },
                { k: "24/7", v: "Personalized Service" },
                { k: "Fine", v: "Dining & Breakfast" },
              ].map((item) => (
                <div key={item.v} className="border-l-2 border-gold/40 pl-4">
                  <p className="font-display text-2xl font-semibold text-navy">
                    {item.k}
                  </p>
                  <p className="mt-1 text-sm text-muted">{item.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
