import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustIndicators } from "@/components/TrustIndicators";
import { About } from "@/components/About";
import { Rooms } from "@/components/Rooms";
import { Amenities } from "@/components/Amenities";
import { Dining } from "@/components/Dining";
import { Events } from "@/components/Events";
import { Location } from "@/components/Location";
import { Testimonials } from "@/components/Testimonials";
import { Gallery } from "@/components/Gallery";
import { BookingCTA } from "@/components/BookingCTA";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { HOTEL } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: HOTEL.fullName,
  description:
    "Luxury hotel on Mall Road, Faisalabad offering premium accommodations, fine dining, business facilities and world-class hospitality.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Regency International, 949 Mall Road",
    addressLocality: "Faisalabad",
    addressCountry: "PK",
  },
  telephone: HOTEL.phone,
  checkinTime: HOTEL.checkIn,
  checkoutTime: HOTEL.checkOut,
  starRating: { "@type": "Rating", ratingValue: "4.1" },
  priceRange: "$$",
  amenityFeature: [
    "Free WiFi",
    "Complimentary Breakfast",
    "Restaurant",
    "Fitness Center",
    "Business Facilities",
    "Free Parking",
  ].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TrustIndicators />
        <About />
        <Rooms />
        <Amenities />
        <Dining />
        <Events />
        <Location />
        <Testimonials />
        <Gallery />
        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}
