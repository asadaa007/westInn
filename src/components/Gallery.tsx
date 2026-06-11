"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY } from "@/lib/data";

const CATEGORIES = ["All", "Rooms", "Lobby", "Restaurant", "Facilities", "Events", "Exterior"];

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? GALLERY
        : GALLERY.filter((g) => g.category === filter),
    [filter]
  );

  const slides = useMemo(
    () => filtered.map((g) => ({ src: g.src.replace("w=1200", "w=1800") })),
    [filtered]
  );

  return (
    <section id="gallery" className="relative bg-ink py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Visual Journey"
          title="A Glimpse of West Inn"
          subtitle="Step inside and explore the spaces that define our promise of refined hospitality."
          light
        />

        {/* Filters */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-400 ${
                filter === cat
                  ? "bg-gradient-to-r from-gold-light to-gold text-navy"
                  : "border border-cream/15 text-cream/70 hover:border-gold/50 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry */}
        <motion.div
          layout
          className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.button
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  setPhotoIndex(i);
                  setOpen(true);
                }}
                className="group relative block w-full overflow-hidden rounded-2xl"
              >
                <Image
                  src={item.src}
                  alt={`${item.category} at West Inn Hotel`}
                  width={800}
                  height={i % 3 === 0 ? 1000 : 640}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/90 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="hairline text-[10px] uppercase text-gold">
                    {item.category}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy">
                    <Plus className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={photoIndex}
        slides={slides}
        styles={{ container: { backgroundColor: "rgba(15,23,42,0.95)" } }}
      />
    </section>
  );
}
