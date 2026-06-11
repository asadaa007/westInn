"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { LuxButton } from "@/components/ui/LuxButton";
import { EVENT_FEATURES } from "@/lib/data";

export function Events() {
  return (
    <section id="events" className="relative bg-cream py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <Reveal direction="right" className="relative order-2 lg:order-1">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl shadow-luxe">
              <Image
                src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80"
                alt="Corporate event space"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-7 left-6 right-6 rounded-xl bg-navy px-7 py-6 shadow-luxe sm:left-10 sm:right-auto sm:w-72"
            >
              <p className="font-display text-3xl text-cream">
                Versatile <span className="text-gradient-gold">Spaces</span>
              </p>
              <p className="mt-1 text-sm text-cream/65">
                Tailored for gatherings of every scale.
              </p>
            </motion.div>
          </Reveal>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="hairline text-xs font-medium uppercase text-gold">
                Business & Events
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.1] text-navy sm:text-5xl">
                Meetings. Conferences. Celebrations.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-muted">
                From executive meetings to corporate gatherings and special
                events, West Inn Hotel offers versatile event spaces supported
                by professional hospitality services.
              </p>
            </Reveal>

            <Stagger stagger={0.08} className="mt-9 space-y-px">
              {EVENT_FEATURES.map((feature) => (
                <StaggerItem key={feature.title}>
                  <div className="group flex items-center justify-between gap-4 border-b border-navy/10 py-4 transition-colors hover:border-gold/50">
                    <div>
                      <p className="font-display text-xl text-navy">
                        {feature.title}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">{feature.desc}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-gold/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.3}>
              <div className="mt-10">
                <LuxButton href="#booking" variant="gold">
                  Plan Your Event
                </LuxButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
