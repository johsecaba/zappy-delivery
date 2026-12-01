import { site, absoluteUrl, siteSummary } from "../config/site";
import { interiorCities } from "../data/coverage";
import type { FaqItem } from "../data/faq";
import { customPlan, plans, pricingDescription, tracking, trackingLabel } from "../data/precios";
import { services, type Service } from "../data/services";
import { isNoindexPath } from "../config/indexing.mjs";

export const organizationId = `${site.url}/#organization`;
const catalogId = `${site.url}/#offer-catalog`;

/**
 * schema.org no define un tipo CourierService. La entidad es LocalBusiness
 * (empresa local de mensajería) más Organization.
 */
function countryNode() {
  return { "@type": "Country", name: site.country };
}

function cityNode(name: string) {
  return {
    "@type": "City",
    name,
    containedInPlace: countryNode(),
  };
}

function areaServed(scope: "urban" | "national") {
  const cities = scope === "national" ? [site.city, ...interiorCities] : [site.city];
  return [...cities.map((city) => cityNode(city)), countryNode()];
}

/** Lunes a sábado, 8:00 a.m. a 5:00 p.m. Confirmado para la mensajería corporativa. */
const openingHoursSpecification = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "08:00",
  closes: "17:00",
};

function indexedServices() {
  return services.filter((service) => !isNoindexPath(`/servicios/${service.slug}`));
}

function serviceEntity(service: Service) {
  return {
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.schemaDescription ?? service.description,
    url: absoluteUrl(`/servicios/${service.slug}`),
    provider: { "@id": organizationId },
    areaServed: areaServed("urban"),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `https://wa.me/${site.whatsappE164}`,
      servicePhone: `+${site.whatsappE164}`,
    },
  };
}

export function organizationNode() {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": organizationId,
    name: site.name,
    legalName: site.legalName,
    description: siteSummary(),
    url: site.url,
    image: absoluteUrl("/og-zappy.jpg"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/favicon-192.png"),
    },
    telephone: site.phoneE164,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: "Panamá",
      addressCountry: site.countryCode,
    },
    areaServed: areaServed("national"),
    openingHours: "Mo-Sa 08:00-17:00",
    openingHoursSpecification,
    knowsLanguage: "es",
    slogan: site.tagline,
    sameAs: [site.social.instagram, site.social.facebook, site.social.linkedin],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${site.whatsappE164}`,
        contactType: "customer service",
        url: `https://wa.me/${site.whatsappE164}`,
        availableLanguage: ["es"],
        areaServed: site.countryCode,
      },
      {
        "@type": "ContactPoint",
        telephone: site.phoneE164,
        contactType: "customer service",
        availableLanguage: ["es"],
        areaServed: site.countryCode,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": catalogId,
      name: "Servicios de mensajería y última milla",
      itemListElement: indexedServices().map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Offer",
            name: service.name,
            url: absoluteUrl(`/servicios/${service.slug}`),
            itemOffered: serviceEntity(service),
          },
        })),
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: siteSummary(),
    inLanguage: site.locale,
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceNode(service: Service) {
  return serviceEntity(service);
}

/** Ofertas de /precios. Solo los montos publicados, sin tarifas adicionales. */
export function pricingNode() {
  const url = absoluteUrl("/precios");
  const pricedOffers = plans.map((plan) => {
      const priceSpecification: object[] = [
        {
          "@type": "UnitPriceSpecification",
          price: plan.monthly.amount,
          priceCurrency: plan.monthly.currency,
          unitText: "MONTH",
          name: "Cuota mensual",
        },
      ];
      if (plan.perDiligencia) {
        priceSpecification.push({
          "@type": "UnitPriceSpecification",
          price: plan.perDiligencia.amount,
          priceCurrency: plan.perDiligencia.currency,
          unitText: "diligencia",
          name: "Tarifa/diligencia",
        });
      }
      if (plan.promoPrice) {
        priceSpecification.push({
          "@type": "UnitPriceSpecification",
          price: plan.promoPrice.amount,
          priceCurrency: plan.promoPrice.currency,
          unitText: plan.promoPrice.unitText,
          name: "Promo cliente nuevo",
        });
      }
      const description = [
        `Cuota mensual ${plan.monthly.display}.`,
        `Diligencias: ${plan.diligencias}.`,
        plan.perDiligencia ? `Tarifa/diligencia ${plan.perDiligencia.display}.` : "",
        `Tipo de envío: ${plan.shipping}`,
        `Evidencia: ${plan.evidence}`,
        `Retorno: ${plan.returns}`,
        `${trackingLabel}: ${tracking}`,
        `Promo cliente nuevo: ${plan.promo.join(" ")}`,
      ]
        .filter(Boolean)
        .join(" ");
      return {
        "@type": "Offer",
        name: plan.name,
        url,
        price: plan.monthly.amount,
        priceCurrency: plan.monthly.currency,
        description,
        priceSpecification,
      };
    });
  return {
    "@type": "Service",
    name: "Mensajería corporativa",
    serviceType: "Mensajería corporativa",
    description: pricingDescription,
    url,
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: site.country },
    offers: [
      ...pricedOffers,
      {
        "@type": "Offer",
        name: customPlan.name,
        url,
        description: [customPlan.lead, ...customPlan.questions].join(" "),
      },
    ],
  };
}

export function faqNode(items: FaqItem[], path?: string) {
  return {
    "@type": "FAQPage",
    ...(path
      ? {
          "@id": `${absoluteUrl(path)}#faq`,
          url: absoluteUrl(path),
          inLanguage: site.locale,
          isPartOf: { "@id": `${site.url}/#website` },
        }
      : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleNode(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  type?: "Article" | "BlogPosting";
}) {
  const image = input.image
    ? input.image.startsWith("http")
      ? input.image
      : absoluteUrl(input.image)
    : absoluteUrl("/og-zappy.jpg");
  return {
    "@type": input.type ?? "Article",
    headline: input.title,
    description: input.description,
    inLanguage: site.locale,
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    image,
  };
}

export function graph(...nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
