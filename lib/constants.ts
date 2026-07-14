/**
 * Configuración externa de la landing. Todo dato comercial, legal o de contacto
 * vive aquí y se alimenta de variables de entorno: nada se hardcodea en los componentes.
 */

/**
 * Ojo con `||` en lugar de `??` en todo este archivo: una variable declarada pero
 * vacía en `.env` (`NEXT_PUBLIC_SITE_URL=`) llega como `""`, no como `undefined`.
 * Con `??` ese `""` pasaría de largo y `new URL("")` rompería el build en `lib/seo.ts`.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "comercial@tudominio.com";

/** Número de WhatsApp en formato internacional sin "+" (ej. 51987654321). */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

export const WHATSAPP_MESSAGE =
  "Hola, deseo conocer la plataforma para gestionar mi negocio de asesoría de tesis.";

/**
 * Enlace a WhatsApp con mensaje precargado. Si no hay número configurado,
 * caemos al formulario de demostración en lugar de dejar un enlace muerto.
 */
export function whatsappHref(message: string = WHATSAPP_MESSAGE): string {
  if (!WHATSAPP_NUMBER) return "#demo";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_ENABLED = WHATSAPP_NUMBER.length > 0;

/**
 * Precio mensual configurable. Mientras no exista un precio confirmado,
 * la landing invita a solicitar el precio de lanzamiento en vez de inventar una cifra.
 */
export const PRECIO_MENSUAL = process.env.NEXT_PUBLIC_PRECIO_MENSUAL || "";
export const PRECIO_DISPONIBLE = PRECIO_MENSUAL.length > 0;
export const PRECIO_DISPLAY = PRECIO_DISPONIBLE
  ? `S/ ${PRECIO_MENSUAL}`
  : "Precio de lanzamiento";

/**
 * Login de la aplicación. Mientras no exista, "Iniciar sesión" NO se renderiza:
 * mandar a un cliente que ya usa el producto al tour comercial es peor que no
 * ofrecerle el enlace. El footer ya se comportaba así; el navbar también, ahora.
 */
export const APP_LOGIN_URL = process.env.NEXT_PUBLIC_APP_LOGIN_URL || "";
export const APP_LOGIN_ENABLED = APP_LOGIN_URL.length > 0;

/**
 * Datos legales de la empresa. No se inventan: mientras no estén configurados,
 * las páginas legales muestran el marcador y avisan de que falta completarlos.
 */
export const EMPRESA = {
  razonSocial: process.env.NEXT_PUBLIC_RAZON_SOCIAL || "[RAZÓN SOCIAL]",
  ruc: process.env.NEXT_PUBLIC_RUC || "[RUC]",
  direccion: process.env.NEXT_PUBLIC_DIRECCION || "[DIRECCIÓN FISCAL]",
} as const;

/**
 * Gobierna el aviso de "documento pendiente de completar" de las páginas legales,
 * su `noindex` y su presencia en el sitemap: nada legal se publica a medias.
 */
export const EMPRESA_CONFIGURADA =
  !EMPRESA.razonSocial.startsWith("[") && !EMPRESA.ruc.startsWith("[");

export const ANALYTICS = {
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
} as const;
