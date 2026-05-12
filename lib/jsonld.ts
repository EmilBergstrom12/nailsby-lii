import {
  ADDRESS,
  AREAS_SERVED,
  CONTACT,
  OPENING_HOURS,
  SITE,
  instagramHref,
  tiktokHref,
} from "./config";
import { FAQ } from "./faq";
import { GALLERY } from "./gallery";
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

  const galleryImages = GALLERY.filter((g) => g.src).map(
    (g) => `${SITE.url}${g.src}`,
  );

  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness", "NailSalon"],
    "@id": `${SITE.url}#salon`,
    name: SITE.name,
    alternateName: ["Nails By Lii", "NailsBy Lii"],
    description: SITE.description,
    image: [`${SITE.url}/opengraph-image`, ...galleryImages],
    photo: galleryImages,
    url: SITE.url,
    telephone: CONTACT.phone,
    ...(CONTACT.email ? { email: CONTACT.email } : {}),
    priceRange: SITE.priceRange,
    currenciesAccepted: "SEK",
    paymentAccepted: "Swish, Kort, Kontant",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: ADDRESS.city,
      addressRegion: "Skåne län",
      addressCountry: ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ADDRESS.lat,
      longitude: ADDRESS.lng,
    },
    areaServed: AREAS_SERVED.map((name) => ({
      "@type": "City",
      name,
    })),
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: ADDRESS.lat,
        longitude: ADDRESS.lng,
      },
      geoRadius: "30000",
    },
    knowsAbout: [
      "Gelénaglar",
      "Nagelförlängning",
      "Nail art",
      "Nageldesign",
      "Ombré naglar",
      "French naglar",
      "Gellack",
      "Manikyr",
    ],
    openingHoursSpecification: openingHoursToSchema(),
    sameAs,
    founder: {
      "@type": "Person",
      name: SITE.ownerName,
      jobTitle: SITE.ownerTitle,
      worksFor: { "@id": `${SITE.url}#salon` },
    },
    makesOffer: TREATMENTS.map((t) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: t.name,
        description: t.description,
        serviceType: t.name,
      },
      price: t.priceFrom,
      priceCurrency: "SEK",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: t.priceFrom,
        priceCurrency: "SEK",
        valueAddedTaxIncluded: true,
      },
    })),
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

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}
