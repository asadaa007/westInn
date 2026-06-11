import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const SITE_URL = "https://westinnhotel.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "West Inn Hotel Faisalabad | Luxury Hotel on Mall Road",
  description:
    "Experience premium hospitality, elegant accommodations, exceptional dining, and world-class service at West Inn Hotel Faisalabad. Located on Mall Road near Regency Plaza.",
  keywords: [
    "West Inn Hotel Faisalabad",
    "Hotels in Faisalabad",
    "Luxury Hotel Faisalabad",
    "Mall Road Hotel Faisalabad",
    "Business Hotel Faisalabad",
    "Best Hotel Faisalabad",
  ],
  authors: [{ name: "West Inn Hotel Faisalabad" }],
  creator: "West Inn Hotel Faisalabad",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "West Inn Hotel Faisalabad",
    title: "West Inn Hotel Faisalabad | Luxury Hotel on Mall Road",
    description:
      "Premium accommodations, exceptional dining, and world-class service for business and leisure travelers in the heart of Faisalabad.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "West Inn Hotel Faisalabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "West Inn Hotel Faisalabad | Luxury Hotel on Mall Road",
    description:
      "Premium accommodations, exceptional dining, and world-class service in the heart of Faisalabad.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
