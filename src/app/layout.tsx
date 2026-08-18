import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "variable",
  axes: ["opsz", "wdth"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: "variable",
});

const mono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Evertiz Solutions — Digital Marketing Agency in Navi Mumbai",
    template: "%s | Evertiz Solutions",
  },
  description:
    "A digital marketing and web development studio in Seawoods, Navi Mumbai. Websites, Google and Meta advertising, social media and local SEO for businesses across Navi Mumbai.",
  keywords: [
    "digital marketing agency Navi Mumbai",
    "web development Navi Mumbai",
    "local SEO Seawoods",
    "Google Ads agency Navi Mumbai",
    "social media marketing Vashi",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Evertiz Solutions — Digital Marketing Agency in Navi Mumbai",
    description:
      "Websites, Google and Meta advertising, social media and local SEO for businesses across Navi Mumbai.",
    images: [
      {
        url: "/images/agency-hero.webp",
        width: 1586,
        height: 992,
        alt: "Evertiz Solutions digital studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Evertiz Solutions — Digital Marketing Agency in Navi Mumbai",
    description:
      "Websites, Google and Meta advertising, social media and local SEO for businesses across Navi Mumbai.",
    images: ["/images/agency-hero.webp"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf8",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  image: `${site.url}/logo.webp`,
  url: site.url,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
    streetAddress: "Seawoods",
  },
  areaServed: site.areas.map((a) => ({ "@type": "Place", name: a })),
  sameAs: site.socials.map((s) => s.href),
  description:
    "Digital marketing and custom web development studio based in Seawoods, Navi Mumbai.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
