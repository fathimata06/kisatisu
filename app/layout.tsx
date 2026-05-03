import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingInstagram from "./components/FloatingInstagram";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "KISA TISU | Best Churidars in Kasaragod & Kerala — Ethnic, Pakistani & Designer Wears Online",
    template: "%s | KISA TISU — Kasaragod, Kerala",
  },
  description:
    "KISA TISU by hechefaar — Kasaragod's best curated churidar brand. Shop premium ethnic wears, Pakistani lawn suits, chikankari sets, and designer pieces online from Kerala. Handpicked churidars delivered across Kasaragod, Kannur, Kozhikode, Malappuram, Kochi, and all of Kerala & India. Free shipping above ₹3,999.",
  keywords: [
    "churidar", "churidar sets", "ethnic wear", "Pakistani churidar",
    "Pakistani lawn suits", "designer churidar", "chikankari churidar",
    "block print churidar", "bridal churidar", "wedding churidar",
    "ethnic fashion India", "Kerala ethnic wear", "women ethnic wear online",
    "KISA TISU", "hechefaar", "Eid outfits", "festive wear",
    "mirror work churidar", "zardozi embroidery", "organza Pakistani suit",
    "best churidar Kasaragod", "churidar online Kerala",
    "buy churidar Kasaragod", "ethnic wear Kasaragod",
    "Pakistani churidar Kerala", "designer churidar Kerala",
    "churidar shop Kasaragod", "online churidar store Kerala",
    "best ethnic wear Kerala", "churidar delivery Kerala",
    "Kasaragod ethnic fashion", "Kannur churidar", "Kozhikode churidar",
    "Malappuram ethnic wear", "Kerala online shopping churidar",
    "bridal churidar Kerala", "wedding churidar Kasaragod",
  ],
  openGraph: {
    title: "KISA TISU | Best Churidars in Kasaragod & Kerala — Shop Online",
    description:
      "Kasaragod's favorite curated churidar brand. Discover handpicked ethnic wears, Pakistani styles, and designer pieces. Premium quality, curated with love by hechefaar from Kerala.",
    siteName: "KISA TISU",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KISA TISU | Best Churidars in Kasaragod & Kerala Online",
    description:
      "Kasaragod's curated churidar brand — ethnic wears, Pakistani styles, and designer churidars handpicked for timeless elegance. Shop online from Kerala.",
  },
  alternates: {
    canonical: "https://kisatisu.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "OnlineStore"],
  name: "KISA TISU",
  alternateName: ["KISA TISU by hechefaar", "Kisa Tisu Kasaragod", "Kisa Tisu Kerala"],
  url: "https://kisatisu.com",
  logo: "https://kisatisu.com/logo.jpg",
  description:
    "KISA TISU is Kasaragod and Kerala's best curated ethnic fashion brand, specializing in premium churidars — ethnic wears, Pakistani styles, and designer pieces for every occasion. Based in Kasaragod, Kerala, delivering across India.",
  foundingDate: "2024",
  foundingLocation: {
    "@type": "Place",
    name: "Kasaragod, Kerala, India",
  },
  founder: {
    "@type": "Person",
    name: "hechefaar",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "hello@kisatisu.com",
    availableLanguage: ["English", "Malayalam", "Hindi"],
  },
  sameAs: [
    "https://instagram.com/kisatisu",
  ],
  areaServed: [
    {
      "@type": "City",
      name: "Kasaragod",
      containedInPlace: {
        "@type": "State",
        name: "Kerala",
      },
    },
    {
      "@type": "State",
      name: "Kerala",
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "Country",
      name: "India",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kasaragod",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Churidars",
    "Ethnic wear",
    "Pakistani fashion",
    "Chikankari embroidery",
    "Designer wear",
    "Bridal wear",
    "Indian ethnic fashion",
    "Kerala ethnic fashion",
    "Kasaragod fashion",
  ],
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "KISA TISU",
  alternateName: "KISA TISU by hechefaar",
  description:
    "Best curated churidar shop in Kasaragod, Kerala. Premium ethnic wears, Pakistani churidars, and designer pieces available online. Delivering across Kasaragod, Kannur, Kozhikode, Malappuram, Kochi, Thiruvananthapuram, and all of Kerala & India.",
  url: "https://kisatisu.com",
  logo: "https://kisatisu.com/logo.jpg",
  image: "https://kisatisu.com/logo.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kasaragod",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "12.4996",
    longitude: "74.9869",
  },
  areaServed: [
    "Kasaragod", "Kannur", "Kozhikode", "Malappuram", "Thrissur",
    "Ernakulam", "Kochi", "Thiruvananthapuram", "Palakkad", "Wayanad",
    "Kottayam", "Alappuzha", "Kollam", "Idukki", "Kerala", "India",
  ],
  priceRange: "₹₹",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
    bestRating: "5",
  },
  sameAs: [
    "https://instagram.com/kisatisu",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "KISA TISU Churidar Collections",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Ethnic Wear Churidars",
        description: "Traditional Indian churidars — block print, chikankari, mirror work. Best ethnic churidars in Kasaragod and Kerala.",
      },
      {
        "@type": "OfferCatalog",
        name: "Pakistani Churidars",
        description: "Premium Pakistani lawn suits, organza sets, karandi churidars. Best Pakistani churidars in Kerala.",
      },
      {
        "@type": "OfferCatalog",
        name: "Designer Wear Churidars",
        description: "Luxury designer churidars with zardozi, sequin, velvet. Best designer churidars in Kasaragod and Kerala.",
      },
    ],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "KISA TISU",
  alternateName: "KISA TISU by hechefaar — Kasaragod Kerala",
  url: "https://kisatisu.com",
  description:
    "Kasaragod and Kerala's best online churidar store. Curated collection of premium ethnic wears, Pakistani styles, and designer pieces.",
  publisher: {
    "@type": "Organization",
    name: "KISA TISU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingInstagram />
      </body>
    </html>
  );
}
