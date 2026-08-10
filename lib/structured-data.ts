import { contact } from "@/content/contact";
import { googleReviews } from "@/content/reviews";
import { services } from "@/content/services";
import { site } from "@/content/site";

const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export function getSiteStructuredData(): Record<string, unknown> {
  const businessId = `${site.url}/#business`;
  const websiteId = `${site.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoWash",
        "@id": businessId,
        name: site.name,
        alternateName: "Blejskárna ŠTATL",
        description: site.description,
        url: site.url,
        logo: absoluteUrl("/brand/logo.png"),
        image: [absoluteUrl("/photos/hero-mustang-handwash.png"), absoluteUrl("/photos/prostory-blejskarna.jpg"), absoluteUrl("/photos/realizace-1.jpg")],
        telephone: contact.phone,
        email: contact.email,
        taxID: contact.ico,
        vatID: contact.dic,
        priceRange: "1 200–20 000 Kč",
        currenciesAccepted: "CZK",
        address: { "@type": "PostalAddress", streetAddress: contact.street, postalCode: "602 00", addressLocality: "Brno", addressRegion: "Jihomoravský kraj", addressCountry: "CZ" },
        geo: { "@type": "GeoCoordinates", latitude: 49.2002277, longitude: 16.6140419 },
        hasMap: contact.mapUrl,
        areaServed: { "@type": "City", name: "Brno" },
        sameAs: [contact.facebook, contact.instagram, googleReviews.url],
        openingHours: "Mo-Fr 07:00-17:00",
        openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "17:00" }],
        contactPoint: { "@type": "ContactPoint", telephone: contact.phone, email: contact.email, contactType: "customer service", availableLanguage: ["cs"] },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Ruční mytí a péče o auto",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            name: service.name,
            price: service.priceValue,
            priceCurrency: "CZK",
            url: absoluteUrl(`/kontakt?sluzba=${service.id}`),
            itemOffered: { "@type": "Service", name: service.name, description: service.short, provider: { "@id": businessId }, areaServed: { "@type": "City", name: "Brno" } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "cs-CZ",
        publisher: { "@id": businessId },
      },
    ],
  };
}
