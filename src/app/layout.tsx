import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import Navbar from "@/components/Navbar";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import { site, basePath } from "@/lib/site";
import { DemoChat } from "@/components/DemoChat";
import DemoNotice from "./DemoNotice";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/SampleBar';
import ThankYou from '@/components/ThankYou';

// Display face for headings; body face for all UI text (per CLAUDE.md).
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display.woff2", weight: "600", style: "normal" },
    { path: "./fonts/playfair-display.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | General Contractor in ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: {
    canonical: `${site.url}/`,
  },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: `${site.name} | General Contractor in ${site.city}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: `${site.url}/images/hero-construction-site.jpg`,
        width: 1600,
        height: 900,
        alt: `${site.name} custom home under construction`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | General Contractor in ${site.city}`,
    description: site.description,
    images: [`${site.url}/images/hero-construction-site.jpg`],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1C2B3A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
        <link rel="icon" href={`${basePath}/favicon.svg`} type="image/svg+xml" />
        <link rel="shortcut icon" href={`${basePath}/favicon.svg`} />
        <link rel="apple-touch-icon" href={`${basePath}/favicon.svg`} />
      </head>
      <body className="flex min-h-screen flex-col">
        {/* Skip link: hidden until focused via keyboard, then slides in. */}
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[9999] -translate-y-24 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-primary shadow-lg motion-safe:transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <SampleBar />
        <MotionProvider>
          <TrustStrip />
          <Navbar />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
          <DemoNotice />
          <ThankYou />
        <DemoChat
            site="keystone-builders"
            name={site.name}
            note="Keystone Builders is a made-up company. Answers come from an AI."
            greeting="Ask about costs, timelines, payments or whether we work in your town."
            starters={["What does a kitchen remodel cost?", "When do I pay?", "Do you work in Tilden Grove?"]}
            base={basePath}
            pages={{ "/contact": "the estimate form", "/services": "the Services page", "/financing": "the Financing page", "/areas": "the list of areas we serve", "/faq": "the Questions page", "/warranty": "the Warranty page", "/process": "the Process page", "/projects": "the Projects page" }}
            theme={{ "--chat-main": "#8b3a2a", "--chat-on-main": "#ffffff", "--chat-paper": "#eef1f2", "--chat-card": "#ffffff", "--chat-ink": "#1c2b3a", "--chat-line": "#c5cdd2", "--chat-radius": "4px", "--chat-font": "var(--font-sans), sans-serif", "--chat-head-font": "var(--font-display), serif" }}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
