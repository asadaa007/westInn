"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Maximize, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ROOMS, ROOM_FEATURES } from "@/lib/data";

export function Rooms() {
  return (
    <section id="rooms" className="relative bg-navy py-28 lg:py-36">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Rooms & Suites"
          title="Accommodations Crafted for Comfort"
          subtitle="Each space is thoughtfully designed to balance modern elegance with the warmth of genuine hospitality."
          light
        />

        <Stagger className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((room) => (
            <StaggerItem key={room.name}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-full overflow-hidden rounded-2xl border border-gold/15 bg-ink/60"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-navy/60 text-gold opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-4 text-xs text-cream/85">
                    <span className="flex items-center gap-1.5">
                      <Maximize className="h-3.5 w-3.5 text-gold" />
                      {room.size}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-gold" />
                      {room.guests}
                    </span>
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="font-display text-2xl font-medium text-cream">
                    {room.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65">
                    {room.description}
                  </p>
                  <div className="luxe-divider my-6" />
                  <div className="flex items-center justify-between">
                    <span className="font-serif-luxe text-lg italic text-gold-light">
                      {room.price}
                    </span>
                    <a
                      href="#booking"
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
                    >
                      Reserve
                    </a>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Room features */}
        <Reveal className="mt-14">
          <div className="glass-dark rounded-2xl px-8 py-8">
            <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Every Room Includes
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {ROOM_FEATURES.map((feature) => (
                <span
                  key={feature}
                  className="flex items-center gap-2 text-sm text-cream/80"
                >
                  <Check className="h-4 w-4 text-gold" />
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
