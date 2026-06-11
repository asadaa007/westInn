"use client";

import {
  ShoppingBag,
  Landmark,
  Droplets,
  Building2,
  TrainFront,
  Building,
  MapPin,
  Navigation,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { LANDMARKS, HOTEL } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  ShoppingBag,
  Landmark,
  Droplets,
  Building2,
  TrainFront,
  Building,
};

const MAP_SRC =
  "https://www.google.com/maps?q=Mall+Road+Faisalabad+Pakistan&output=embed";

export function Location() {
  return (
    <section className="relative bg-navy py-28 lg:py-36">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Location Advantages"
          title="Perfectly Positioned"
          subtitle="At the center of Faisalabad's commercial heartbeat — moments from the city's most notable landmarks."
          light
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Landmarks */}
          <Stagger stagger={0.08} className="grid gap-4 sm:grid-cols-2">
            {LANDMARKS.map((landmark) => {
              const Icon = ICONS[landmark.icon] ?? MapPin;
              return (
                <StaggerItem key={landmark.name}>
                  <div className="group flex h-full items-center gap-4 rounded-xl border border-gold/15 bg-ink/50 px-5 py-5 transition-all duration-500 hover:border-gold/40 hover:bg-ink">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-navy">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-medium text-cream">{landmark.name}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-gold/80">
                        <Navigation className="h-3 w-3" />
                        {landmark.distance}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          {/* Map */}
          <Reveal direction="left">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-gold/20 shadow-luxe">
              <iframe
                title="West Inn Hotel location on Mall Road, Faisalabad"
                src={MAP_SRC}
                className="h-full min-h-[360px] w-full grayscale-[0.3] contrast-[1.1]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl bg-navy/90 px-5 py-4 backdrop-blur-md">
                <MapPin className="h-5 w-5 shrink-0 text-gold" />
                <p className="text-sm text-cream/85">{HOTEL.address}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
