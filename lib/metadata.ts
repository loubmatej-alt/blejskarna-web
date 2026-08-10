import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMetadata = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  image?: `/${string}`;
};

export const defaultSocialImage = "/photos/hero-mustang-handwash.png" as const;

export const isSiteIndexable = !process.env.VERCEL_ENV || process.env.SITE_INDEXABLE === "true";

export const indexingRobots: Metadata["robots"] = isSiteIndexable
  ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
  : { index: false, follow: false, noarchive: true, nocache: true };

export function createPageMetadata({ title, description, path, image = defaultSocialImage }: PageMetadata): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: indexingRobots,
    openGraph: { type: "website", locale: "cs_CZ", siteName: site.name, title, description, url, images: [{ url: image, alt: `${title} – ${site.name}` }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
