import { games } from "@/config/games";
import { pricing } from "@/config/pricing";
import { site } from "@/config/site";
import { serviceAreaTowns } from "@/config/towns";
import { faqs } from "@/data/faqs";
import { getSiteUrl } from "@/lib/site-url";

export function localBusinessJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}/#business`,
    name: site.name,
    url: `${url}/`,
    email: site.email,
    description: site.description,
    image: `${url}/opengraph-image`,
    logo: {
      "@type": "ImageObject",
      url: `${url}/logo.png`,
      contentUrl: `${url}/logo.png`,
      width: 1000,
      height: 1000,
    },
    areaServed: [
      ...serviceAreaTowns.map((name) => ({ "@type": "City", name })),
      { "@type": "AdministrativeArea", name: "Sonoma County" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santa Rosa",
      addressRegion: "CA",
      addressCountry: "US",
    },
    priceRange: "$$",
  };
}

export function serviceJsonLd(options?: {
  name?: string;
  areaServed?: string;
  path?: string;
}) {
  const url = getSiteUrl();
  const path = options?.path ?? "/packages";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: options?.name ?? "Yard game rental packages",
    serviceType: "Lawn game and yard game rental",
    provider: { "@id": `${url}/#business` },
    areaServed: {
      "@type": options?.areaServed ? "City" : "AdministrativeArea",
      name: options?.areaServed ?? "Sonoma County",
    },
    description:
      "Weekend rental of handcrafted wooden cornhole, Giant Jenga, and Giant Connect Four. Single games are Santa Rosa curbside pickup only. Delivery is for bundles within 20 miles of Downtown Santa Rosa.",
    offers: [
      {
        "@type": "Offer",
        name: "Single Game weekend pickup",
        price: pricing.packages.single.pickup,
        priceCurrency: pricing.currency,
        availability: "https://schema.org/InStock",
        url: `${url}${path}`,
      },
      {
        "@type": "Offer",
        name: "3-Game Bundle weekend pickup",
        price: pricing.packages.bundle.pickup,
        priceCurrency: pricing.currency,
        availability: "https://schema.org/InStock",
        url: `${url}${path}`,
      },
      {
        "@type": "Offer",
        name: "3-Game Bundle weekend delivery",
        price: pricing.packages.bundle.delivery,
        priceCurrency: pricing.currency,
        availability: "https://schema.org/InStock",
        url: `${url}${path}`,
      },
      {
        "@type": "Offer",
        name: "Full 6-Game Pack weekend pickup",
        price: pricing.packages.full.pickup,
        priceCurrency: pricing.currency,
        availability: "https://schema.org/InStock",
        url: `${url}${path}`,
      },
      {
        "@type": "Offer",
        name: "Full 6-Game Pack weekend delivery",
        price: pricing.packages.full.delivery,
        priceCurrency: pricing.currency,
        availability: "https://schema.org/InStock",
        url: `${url}${path}`,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Handcrafted lawn games",
      itemListElement: games.map((game) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: game.name,
          description: game.short,
          provider: { "@id": `${url}/#business` },
          serviceType: "Lawn game rental",
        },
      })),
    },
  };
}

export function faqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
