import type { MetadataRoute } from "next";
import { EMPRESA_CONFIGURADA, SITE_URL } from "@/lib/constants";

/**
 * Las páginas legales solo entran al sitemap cuando los datos de la empresa están
 * cargados: mientras muestran "[RAZÓN SOCIAL]" van con `noindex`, y ofrecerle a Google
 * un sitemap que apunta a páginas que le prohibimos indexar es contradictorio.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const home = {
    url: `${SITE_URL}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 1,
  };

  if (!EMPRESA_CONFIGURADA) return [home];

  return [
    home,
    {
      url: `${SITE_URL}/privacidad`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terminos`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/reclamaciones`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
