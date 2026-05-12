import { ADDRESS, CONTACT, OPENING_HOURS, SITE, SOCIAL, instagramHref, tiktokHref } from "./config";
import { TREATMENTS } from "./treatments";

function openingHoursToSchema() {
  return OPENING_HOURS.filter((d) => d.hours !== "closed").map((d) => {
    const [opens, closes] = (d.hours as string).split(/[–—-]/).map((s) => s.trim());
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: d.schemaDay,
      opens,
      closes,
    };
  });
}

export function localBusinessJsonLd() {
  const sameAs = [instagramHref(), tiktokHref()].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${SITE.url}#salon`,
    name: SITE.name,
    description: SITE.description,
    image: `${SITE.url}/opengraph-image`,
    url: SITE.url,
    telephone: CONTACT.phone,
    ...(CONTACT.email ? { email: CONTACT.email } : {}),
    priceRange: SITE.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: ADDRESS.city,
      addressCountry: ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ADDRESS.lat,
      longitude: ADDRESS.lng,
    },
    openingHoursSpecification: openingHoursToSchema(),
    sameAs,
    founder: {
      "@type": "Person",
      name: SITE.ownerName,
      jobTitle: SITE.ownerTitle,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Behandlingar",
      itemListElement: TREATMENTS.map((t) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: t.name,
          description: t.description,
        },
        price: t.priceFrom,
        priceCurrency: "SEK",
      })),
    },
  };
}
