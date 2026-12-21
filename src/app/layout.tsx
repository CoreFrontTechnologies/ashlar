import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ashlar — Security and privacy readiness",
    template: "%s | Ashlar",
  },
  description: SITE_CONFIG.supportingPositioning,
  ...(SITE_CONFIG.siteUrl
    ? { metadataBase: new URL(SITE_CONFIG.siteUrl) }
    : {}),
  openGraph: {
    type: "website",
    title: "Ashlar — Security and privacy readiness",
    description: SITE_CONFIG.supportingPositioning,
    siteName: "Ashlar",
  },
  twitter: {
    card: "summary",
    title: "Ashlar — Security and privacy readiness",
    description: SITE_CONFIG.supportingPositioning,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Ashlar",
    description: SITE_CONFIG.supportingPositioning,
    ...(SITE_CONFIG.siteUrl ? { url: SITE_CONFIG.siteUrl } : {}),
    parentOrganization: {
      "@type": "Organization",
      name: "Nxtfluencez LLC",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "8 The Green, STE A",
      addressLocality: "Dover",
      addressRegion: "DE",
      postalCode: "19901",
      addressCountry: "US",
    },
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body id="top" className="min-h-screen bg-ashlar-grid text-[#17120E]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#17120E] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF6EE]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
