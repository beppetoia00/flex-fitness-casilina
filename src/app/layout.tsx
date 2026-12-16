import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { seo, site } from "@/content";
import { consentHeadScript } from "@/lib/consent";
import { splashHeadScript } from "@/lib/splash";
import { getSiteUrl } from "@/lib/site";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Splash } from "@/components/Splash";
import { Trackers } from "@/components/Trackers";

// §2.3 Font self-hosted da next/font: nessuna richiesta ai server Google dal browser.
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["italic"],
  display: "swap",
  variable: "--font-barlow",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: seo.title,
  description: seo.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: seo.title,
    description: seo.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#1D1D1B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={site.lang}
      data-scroll-behavior="smooth"
      className={`${barlow.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Prima del primo paint: nasconde il banner cookie a chi ha già scelto (nessun lampeggio). */}
        <script dangerouslySetInnerHTML={{ __html: consentHeadScript }} />
        {/* Caricamento iniziale solo alla prima pagina della sessione. */}
        <script dangerouslySetInnerHTML={{ __html: splashHeadScript }} />
      </head>
      <body>
        <Splash />
        {children}
        <Footer />
        <CookieBanner />
        <Trackers />
      </body>
    </html>
  );
}
