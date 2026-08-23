import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { ChatWidget } from "@/components/ChatWidget";
import { StructuredData } from "@/components/StructuredData";
import { site } from "@/content/site";
import { defaultSocialImage, indexingRobots } from "@/lib/metadata";
import { getSiteStructuredData } from "@/lib/structured-data";
import "./globals.css";
import "./comic-theme.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const condensed = Barlow_Condensed({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800", "900"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "automotive",
  icons: { icon: [{ url: "/brand/logo.png", type: "image/png" }], shortcut: "/brand/logo.png", apple: "/brand/logo.png" },
  alternates: { canonical: "/" },
  robots: indexingRobots,
  openGraph: { type: "website", locale: "cs_CZ", siteName: site.name, title: site.title, description: site.description, url: site.url, images: [{ url: defaultSocialImage, alt: "Ruční mytí auta v Blejskárně Štatl" }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [defaultSocialImage] },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false, address: false, email: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="cs" className={`${inter.variable} ${condensed.variable}`}><body className="comic-theme"><a className="skip-link" href="#obsah">Přeskočit na obsah</a><Header /><main id="obsah">{children}</main><Footer /><ChatWidget /><MobileCTA /><StructuredData data={getSiteStructuredData()} /><Analytics /></body></html>;
}
