import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import JsonLd from "@/components/ui/JsonLd";
import PublicOnly from "@/components/layout/PublicOnly";
import { siteConfig } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Lufescent | Wholesale Perfumes in Osogbo, Nigeria",
    template: "%s | Lufescent",
  },
  description: siteConfig.description,
  keywords: [
    "wholesale perfume Nigeria",
    "perfume distributor Osogbo",
    "buy perfume in bulk",
    "Arabian perfumes wholesale",
    "designer perfumes wholesale",
    "perfume oils wholesale",
    "Lufescent",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Lufescent | Wholesale Perfumes in Osogbo, Nigeria",
    description: siteConfig.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Lufescent wholesale perfumes" }],
  },
  twitter: { card: "summary_large_image", title: "Lufescent", description: siteConfig.description },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#faf3eb" };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  image: `${siteConfig.url}/og.png`,
  telephone: siteConfig.phoneTel,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Osogbo",
    addressRegion: "Osun State",
    addressCountry: "NG",
  },
  areaServed: "NG",
  sameAs: Object.values(siteConfig.socials),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <JsonLd data={orgSchema} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3">
          Skip to content
        </a>
        <PublicOnly><Header /></PublicOnly>
        <main id="main">{children}</main>
        <PublicOnly>
          <Footer />
          <WhatsAppFloat />
        </PublicOnly>
      </body>
    </html>
  );
}

