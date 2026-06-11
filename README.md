# West Inn Hotel Faisalabad — Luxury Hotel Website

An ultra-premium, single-page luxury hotel website for **West Inn Hotel Faisalabad**, crafted to feel like a five-star digital experience inspired by Four Seasons, Ritz-Carlton, and St. Regis.

## Tech Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (CSS-first theme)
- **Framer Motion** — scroll reveals, parallax, counters, sliders
- **lucide-react** — iconography
- **yet-another-react-lightbox** — gallery lightbox

## Sections

Hero (cinematic slideshow + parallax) · Trust Indicators (animated counters) · About · Rooms & Suites · Amenities · Dining · Business & Events · Location (interactive map) · Guest Testimonials · Masonry Gallery (lightbox) · Booking CTA · Footer.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Design System

| Token | Value |
| --- | --- |
| Midnight Navy | `#0F172A` |
| Ink | `#111827` |
| Royal Gold | `#D4AF37` |
| Light Gold | `#F3D58A` |
| Cream | `#FAFAF8` |

Fonts: **Playfair Display** (headings), **Inter** (body), **Cormorant Garamond** (accent).

## Notes

- Imagery is loaded from Unsplash (configured in `next.config.ts`). Swap with real hotel photography for production.
- SEO metadata and `Hotel` JSON-LD structured data are included.
