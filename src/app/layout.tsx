import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Le Car Wash | Premium Auto Detailing & Ceramic Coating Salt Lake Kolkata",
  description: "Restore, protect, and elevate your vehicle at Le Car Wash Kolkata. Premium paint protection, ceramic coating, deep interior detailing, and showroom washing in DD Block, Salt Lake.",
  keywords: [
    "car wash Salt Lake",
    "auto detailing Kolkata",
    "ceramic coating Kolkata",
    "paint protection film Kolkata",
    "interior detailing Salt Lake",
    "Le Car Wash Kolkata",
    "car polishing Bidhannagar"
  ],
  authors: [{ name: "Le Car Wash" }],
  openGraph: {
    title: "Le Car Wash | Premium Auto Detailing & Paint Protection Kolkata",
    description: "Premium auto detailing and paint protection services in Salt Lake City, Kolkata. Showroom finishes starting at ₹400.",
    url: "https://lecarwash.in",
    siteName: "Le Car Wash",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema for Local SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    "name": "Le Car Wash",
    "image": "https://lecarwash.in/images/hero_car.png",
    "@id": "https://lecarwash.in/#website",
    "url": "https://lecarwash.in",
    "telephone": "+919330903246",
    "priceRange": "₹250 - ₹10000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "DD 32, Sector 1, Bidhannagar (Salt Lake), near City Centre petrol pump",
      "addressLocality": "Kolkata",
      "addressRegion": "West Bengal",
      "postalCode": "700064",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 22.585642,
      "longitude": 88.411234
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:30",
        "closes": "20:00"
      }
    ],
    "sameAs": [
      "https://maps.app.goo.gl/5Lfu7nwMVN8pwpPt6"
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-slate-50 text-slate-900 dark:bg-black dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}

