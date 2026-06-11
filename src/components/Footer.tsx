"use client";

import type { SVGProps } from "react";
import { MapPin, Phone, Mail, Clock, ArrowUp } from "lucide-react";
import { HOTEL, NAV_LINKS } from "@/lib/data";

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2c2.72 0 3.06.01 4.12.06 1.07.05 1.79.22 2.43.47.66.25 1.22.59 1.77 1.14.55.55.89 1.11 1.14 1.77.25.64.42 1.36.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.07-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.14 1.77c-.55.55-1.11.89-1.77 1.14-.64.25-1.36.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.07-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.14 4.9 4.9 0 0 1-1.14-1.77c-.25-.64-.42-1.36-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.07.22-1.79.47-2.43.25-.66.59-1.22 1.14-1.77.55-.55 1.11-.89 1.77-1.14.64-.25 1.36-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 1.8c-2.67 0-2.99.01-4.04.06-.98.04-1.51.21-1.86.35-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.35-.31.88-.35 1.86-.05 1.05-.06 1.37-.06 4.04s.01 2.99.06 4.04c.04.98.21 1.51.35 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.35.14.88.31 1.86.35 1.05.05 1.37.06 4.04.06s2.99-.01 4.04-.06c.98-.04 1.51-.21 1.86-.35.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.35.31-.88.35-1.86.05-1.05.06-1.37.06-4.04s-.01-2.99-.06-4.04c-.04-.98-.21-1.51-.35-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.35-.14-.88-.31-1.86-.35-1.05-.05-1.37-.06-4.04-.06Zm0 3.06a5.14 5.14 0 1 1 0 10.28 5.14 5.14 0 0 1 0-10.28Zm0 1.8a3.34 3.34 0 1 0 0 6.68 3.34 3.34 0 0 0 0-6.68Zm5.34-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.96 6.82H1.69l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.04l12.04 15.64Z" />
    </svg>
  );
}

const SOCIALS = [
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: TwitterIcon, label: "Twitter / X", href: "#" },
];

export function Footer() {
  return (
    <footer id="contact" className="relative bg-[#0b1120] text-cream">
      <div className="luxe-divider" />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex flex-col leading-none">
              <span className="font-display text-3xl font-semibold tracking-wide">
                WEST<span className="text-gradient-gold"> INN</span>
              </span>
              <span className="hairline mt-1.5 text-[10px] uppercase text-gold/80">
                Hotel Faisalabad
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
              {HOTEL.tagline}. Premium hospitality crafted for business and
              leisure travelers in the heart of the city.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-400 hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg text-cream">Quick Links</h3>
            <div className="mt-5 h-px w-10 bg-gold/40" />
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg text-cream">Contact</h3>
            <div className="mt-5 h-px w-10 bg-gold/40" />
            <ul className="mt-6 space-y-4 text-sm text-cream/60">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-gold" />
                <span>{HOTEL.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={HOTEL.phoneHref} className="hover:text-gold">
                  {HOTEL.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${HOTEL.email}`} className="hover:text-gold">
                  {HOTEL.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>
                  Check-In {HOTEL.checkIn} &middot; Check-Out {HOTEL.checkOut}
                </span>
              </li>
            </ul>
          </div>

          {/* Booking */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg text-cream">Reservations</h3>
            <div className="mt-5 h-px w-10 bg-gold/40" />
            <p className="mt-6 text-sm text-cream/55">
              Ready for a refined escape?
            </p>
            <a
              href="#booking"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-all duration-500 hover:-translate-y-0.5"
            >
              Book Your Stay
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-cream/10 pt-8 sm:flex-row">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} {HOTEL.fullName}. All rights
            reserved.
          </p>
          <p className="text-xs text-cream/40">
            Crafted for a five-star digital experience.
          </p>
          <a
            href="#hero"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-400 hover:bg-gold hover:text-navy"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
