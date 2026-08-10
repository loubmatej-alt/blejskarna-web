import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const absolute = (path: string) => new URL(path, site.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), changeFrequency: "weekly", priority: 1, images: [absolute("/photos/hero-mustang-handwash.png"), absolute("/photos/realizace-1.jpg"), absolute("/photos/prostory-blejskarna.jpg")] },
    { url: absolute("/sluzby"), changeFrequency: "monthly", priority: .9, images: [absolute("/photos/hero-mustang-handwash.png")] },
    { url: absolute("/cenik"), changeFrequency: "monthly", priority: .9, images: [absolute("/photos/realizace-1.jpg")] },
    { url: absolute("/realizace"), changeFrequency: "monthly", priority: .8, images: [absolute("/photos/pred-po/img17-po-enhanced.jpg"), absolute("/photos/pred-po/img18-po-enhanced.jpg"), absolute("/photos/pred-po/img19-po-enhanced.jpg"), absolute("/photos/pred-po/img20-po-enhanced.jpg"), absolute("/photos/prostory-blejskarna.jpg")] },
    { url: absolute("/jak-k-nam"), changeFrequency: "yearly", priority: .8, images: [absolute("/photos/vjezd-ibc.png")] },
    { url: absolute("/kontakt"), changeFrequency: "monthly", priority: .8 },
    { url: absolute("/o-nas"), changeFrequency: "yearly", priority: .6, images: [absolute("/photos/realizace-3.jpg")] },
    { url: absolute("/ochrana-osobnich-udaju"), changeFrequency: "yearly", priority: .2 },
  ];
}
