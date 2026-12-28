import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://worldbuilding.in"),
  title: "World Building | Scalable Software, Web & Mobile App Engineering",
  description:
    "World Building (worldbuilding.in) is a full-service software development and IT solutions company building custom websites, mobile apps, SaaS platforms, e-commerce stores, and AI automation.",
  keywords: [
    "World Building",
    "worldbuilding.in",
    "software development company",
    "IT solutions",
    "web development",
    "mobile app development",
    "Next.js agency",
    "custom SaaS development",
    "UI UX design",
    "AI integration",
    "cloud solutions",
  ],
  authors: [{ name: "World Building", url: "https://worldbuilding.in" }],
  creator: "World Building",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://worldbuilding.in",
    siteName: "World Building",
    title: "World Building — Full-Service Software & IT Solutions",
    description:
      "Scalable websites, mobile apps, SaaS platforms, and digital systems engineered to make every business smarter, faster, and unforgettable.",
    images: [
      {
        url: "/images/hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "World Building modern open-plan software engineering workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "World Building | Software Development & IT Solutions",
    description:
      "Custom websites, mobile apps, SaaS dashboards, and cloud systems engineered for high-growth teams.",
    images: ["/images/hero-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "World Building",
  url: "https://worldbuilding.in",
  description:
    "Full-service software development and IT solutions company engineering websites, mobile apps, SaaS platforms, and AI automation.",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "54",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="antialiased bg-[#F8F7F4] text-[#111111]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
