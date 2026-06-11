import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";

/*
 * Display font: "Barlow Condensed" stands in for "Perandory Condensed"
 * until the real font files are supplied (see globals.css FONT NOTE).
 */
const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://northjerseyconstructioncleanup.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "North Jersey Construction Cleanup | Post-Construction & Facility Cleaning",
  description:
    "Professional post-construction and commercial facility cleaning across New Jersey, New York City, and Long Island. Licensed, insured, and trusted by contractors and property managers.",
  keywords: [
    "post-construction cleaning",
    "construction cleanup New Jersey",
    "commercial facility cleaning",
    "NYC construction cleaning",
    "Long Island construction cleanup",
    "final clean contractor",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "North Jersey Construction Cleanup",
    description:
      "Post-construction & facility cleaning across New Jersey, NYC, and Long Island. Licensed, insured, contractor-trusted.",
    url: siteUrl,
    siteName: "North Jersey Construction Cleanup",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "North Jersey Construction Cleanup",
    description:
      "Post-construction & facility cleaning across New Jersey, NYC, and Long Island.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-cream text-ink antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
