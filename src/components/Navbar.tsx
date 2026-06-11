"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { HOTEL, NAV_LINKS } from "@/lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/15 bg-navy/85 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#hero" className="group flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-wide text-cream sm:text-2xl">
              WEST<span className="text-gradient-gold"> INN</span>
            </span>
            <span className="hairline mt-1 text-[9px] uppercase text-gold/80">
              Faisalabad
            </span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-xs font-medium uppercase tracking-[0.18em] text-cream/80 transition-colors hover:text-gold"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-400 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={HOTEL.phoneHref}
              className="flex items-center gap-2 text-xs font-medium tracking-wide text-cream/70 transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5" />
              {HOTEL.phone}
            </a>
            <a
              href="#booking"
              className="rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_15px_35px_-12px_rgba(212,175,55,0.9)]"
            >
              Book Now
            </a>
          </div>

          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="text-cream lg:hidden"
          >
            <Menu className="h-7 w-7" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-display text-xl font-semibold text-cream">
                WEST<span className="text-gradient-gold"> INN</span>
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="text-cream"
              >
                <X className="h-7 w-7" />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-cream/10 py-4 font-display text-3xl text-cream/90 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-8 pb-10">
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-gradient-to-r from-gold-light to-gold py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-navy"
              >
                Book Your Stay
              </a>
              <a
                href={HOTEL.phoneHref}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-cream/70"
              >
                <Phone className="h-4 w-4" /> {HOTEL.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
