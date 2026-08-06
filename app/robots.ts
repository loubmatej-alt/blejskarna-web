import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { isSiteIndexable } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  if (!isSiteIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dekujeme"] }, sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
