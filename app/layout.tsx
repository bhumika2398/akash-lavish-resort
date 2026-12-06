import type { Metadata, Viewport } from "next";
import { Jost, Cormorant_Garamond } from "next/font/google";
import { BookHost } from "@/components/estate/Book";
import { RevealRoot } from "@/components/motion/RevealRoot";
import { CutDefs } from "@/components/arc/CutDefs";
import { Toaster } from "@/components/ui/Toaster";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { JsonLd } from "@/components/layout/JsonLd";
import { site } from "@/data/site";
import "@/styles/globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const body = Jost({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const title = `${site.name} — A Boutique Retreat in Nature`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", title, description: site.description, images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1f2b1c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[80] rounded-full bg-star px-5 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <CutDefs />
        <SmoothScroll>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <BookHost />
          <RevealRoot />
          <Toaster />
        </SmoothScroll>
        <JsonLd />
      </body>
    </html>
  );
}
