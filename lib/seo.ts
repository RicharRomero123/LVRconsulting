import type { Metadata } from "next";
import { PRECIO_DISPONIBLE, PRECIO_MENSUAL, SITE_URL } from "./constants";
import { BRAND, FAQ, SEO_COPY } from "./content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_COPY.title,
    template: `%s | ${BRAND.name}`,
  },
  description: SEO_COPY.description,
  keywords: [...SEO_COPY.keywords],
  applicationName: BRAND.name,
  alternates: {
    canonical: "/",
  },
  // Las imágenes de Open Graph y Twitter NO se declaran aquí: las generan
  // `app/opengraph-image.tsx` y `app/twitter-image.tsx` en el build, y Next las
  // inyecta con su URL y sus dimensiones reales.
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: BRAND.name,
    title: SEO_COPY.ogTitle,
    description: SEO_COPY.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_COPY.ogTitle,
    description: SEO_COPY.ogDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

/**
 * Datos estructurados. Sin `aggregateRating` ni `review`: no existen todavía y
 * declararlos sería inventar prueba social. `offers` no lleva precio porque el
 * precio aún es una variable comercial.
 */
export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: BRAND.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Project Management",
    operatingSystem: "Web",
    url: SITE_URL,
    description: BRAND.description,
    inLanguage: "es",
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Empresas, consultoras y asesores que gestionan proyectos de tesis",
    },
    featureList: [
      "Gestión de clientes y proyectos de tesis",
      "Contratos e hitos",
      "Entregables con versiones y observaciones",
      "Reuniones, acuerdos y calendario",
      "Cuotas, pagos y estado de cuenta",
      "Portal del cliente",
      "Reportes, roles e historial de acciones",
    ],
    /**
     * `offers` es todo o nada: declarar `priceCurrency` sin `price` es un campo
     * incompleto para Google, y un SoftwareApplication sin `offers` es perfectamente
     * válido. Mientras no haya precio confirmado (NEXT_PUBLIC_PRECIO_MENSUAL), no lo
     * emitimos; en cuanto exista, sale completo.
     */
    ...(PRECIO_DISPONIBLE
      ? {
          offers: {
            "@type": "Offer",
            category: "subscription",
            availability: "https://schema.org/InStock",
            priceCurrency: "PEN",
            price: PRECIO_MENSUAL,
          },
        }
      : {}),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
