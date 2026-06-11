"use client";

import {
  Wifi,
  Croissant,
  UtensilsCrossed,
  Dumbbell,
  Briefcase,
  PartyPopper,
  Shirt,
  Plane,
  Clock,
  Car,
  BellRing,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { AMENITIES } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  Wifi,
  Croissant,
  UtensilsCrossed,
  Dumbbell,
  Briefcase,
  PartyPopper,
  Shirt,
  Plane,
  Clock,
  Car,
  BellRing,
  Users,
};

export function Amenities() {
  return (
    <section id="amenities" className="relative bg-cream py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Hotel Amenities"
          title="Everything for an Effortless Stay"
          subtitle="A curated suite of services and facilities designed around your comfort and convenience."
        />

        <Stagger
          stagger={0.06}
          className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {AMENITIES.map((amenity) => {
            const Icon = ICONS[amenity.icon] ?? Wifi;
            return (
              <StaggerItem key={amenity.name}>
                <div className="group relative flex h-full flex-col items-center gap-4 overflow-hidden rounded-2xl border border-navy/10 bg-white px-6 py-9 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-luxe">
                  <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold-light to-gold transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-navy to-ink text-gold transition-all duration-500 group-hover:scale-110 group-hover:shadow-gold">
                    <Icon className="h-7 w-7" strokeWidth={1.4} />
                  </span>
                  <span className="text-sm font-medium text-navy">
                    {amenity.name}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
