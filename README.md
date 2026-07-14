# Tesela — Landing page

Landing page de **Tesela**, la plataforma de gestión para empresas de asesoría de tesis.

Next.js 15 (App Router) · React 19 · TypeScript estricto · Tailwind CSS v4 · Motion · Lucide.
Sin dependencias de terceros para que la interfaz funcione: los mockups del producto son HTML, CSS y SVG originales.

---

## Ejecutar en local

```bash
npm install
cp .env.example .env.local     # en PowerShell: Copy-Item .env.example .env.local
npm run dev                    # http://localhost:3000
```

Otros comandos:

```bash
npm run typecheck   # tsc --noEmit
npm run lint
npm run build && npm start
```

La landing arranca **sin configurar nada**: si falta una variable, el componente que
depende de ella se degrada en lugar de romperse o de mentir (ver más abajo).

---

## Configuración (`.env.local`)

| Variable | Si está vacía |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Se usa `http://localhost:3000` en canonical, sitemap y Open Graph. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | **No se renderiza ningún botón de WhatsApp** (ni el flotante ni los secundarios). Nunca dejamos un botón sin destino. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Se usa un correo de ejemplo en el footer y en las páginas legales. |
| `NEXT_PUBLIC_PRECIO_MENSUAL` | La sección de precio muestra «Solicita el precio de lanzamiento» en vez de una cifra inventada. Escribe solo el número (`199`) y aparecerá como `S/ 199 al mes`. |
| `NEXT_PUBLIC_APP_LOGIN_URL` | «Iniciar sesión» lleva al formulario de demostración. |
| `NEXT_PUBLIC_RAZON_SOCIAL`, `NEXT_PUBLIC_RUC`, `NEXT_PUBLIC_DIRECCION` | Las páginas legales muestran un aviso visible de «documento pendiente de completar». |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | No se carga ningún script de terceros. |

---

## Qué falta para poner esto en producción

Dos cosas, y ninguna es de diseño:

1. **Conectar el formulario a un destino real.** Hoy `app/api/demo/route.ts` valida la
   solicitud, aplica un límite por IP y la escribe en el log del servidor. No la envía a
   ningún lado. Ahí es donde va tu correo transaccional (Resend, SendGrid) o tu CRM.
   El límite por IP vive en memoria: si despliegas en varias instancias, muévelo a Redis
   o al proveedor de hosting.
2. **Revisión legal** de `/privacidad`, `/terminos` y `/reclamaciones`, y completar los
   datos de la empresa (`NEXT_PUBLIC_RAZON_SOCIAL`, `NEXT_PUBLIC_RUC`,
   `NEXT_PUBLIC_DIRECCION`). Mientras falten, las tres páginas muestran un aviso visible,
   van con `noindex` y no entran al sitemap; en cuanto se completen, se indexan solas.
   El Libro de Reclamaciones está como *espacio preparado*, no como formulario operativo:
   registrarlo exige plazos de respuesta regulados.

Acuérdate de definir `NEXT_PUBLIC_SITE_URL` en el build de producción: sin ella, el
canonical, el sitemap y el Open Graph apuntan a `http://localhost:3000`.

La imagen de Open Graph **no es un archivo**: la genera `app/opengraph-image.tsx` con
`next/og` en cada build, a partir del mismo `lib/content.ts` que el resto de la página.
El favicon es `app/icon.svg` (el isotipo).

---

## Estructura

```
app/
  layout.tsx          fuentes, metadata, JSON-LD de SoftwareApplication, skip link
  page.tsx            orden de las secciones + JSON-LD de FAQPage
  sitemap.ts robots.ts
  api/demo/route.ts   recepción del formulario (valida, limita por IP, registra)
  privacidad/ terminos/ reclamaciones/

components/
  landing/    las 15 secciones + navbar, footer, formulario y botón de WhatsApp
  mockups/    las 7 pantallas del producto (HTML/CSS/SVG, sin capturas)
  ui/         button, card, badge, container, section-heading, reveal, icon
  brand/      isotipo y logo
  legal/      carcasa de las páginas legales

lib/
  content.ts      TODO el texto visible de la landing
  demo-data.ts    los datos de demostración de los mockups
  constants.ts    variables de entorno y enlaces (WhatsApp, precio, login, legales)
  validations.ts  reglas del formulario (cliente y servidor comparten este archivo)
  analytics.ts    capa de eventos agnóstica
  seo.ts          metadata y datos estructurados
  utils.ts        cn(), formatSoles()

docs/           estrategia, marca y UX (el porqué de cada decisión)
                + las tres auditorías de cierre: SEO, accesibilidad/rendimiento y conversión
```

### Dos reglas del código

- **El copy no vive en los componentes.** Todo el texto está en `lib/content.ts`.
  Para cambiar un titular no hace falta abrir un `.tsx`.
- **`cn()` no resuelve conflictos de Tailwind.** No hace lo que hace `tailwind-merge`:
  pasar `className="p-0"` a un componente cuya base es `p-4` no gana de forma fiable.
  Por eso las variantes son props (`variant`, `size`, `flush`), no clases sueltas.

---

## Analítica

`lib/analytics.ts` empuja eventos a `dataLayer`, `gtag` y `fbq` **solo si el proveedor ya
está presente** en la página. La landing no instala nada por su cuenta, así que funciona
sin consentimiento; conectar GA4, GTM o Meta Pixel después no exige tocar los componentes.

Eventos emitidos: `hero_demo_clicked`, `hero_product_tour_clicked`, `navbar_demo_clicked`,
`whatsapp_clicked`, `pricing_demo_clicked`, `pricing_price_requested`, `faq_opened`,
`demo_form_started`, `demo_form_submitted`, `product_tab_viewed`, `demo_section_cta_clicked`,
`final_cta_clicked`, `login_clicked`.

Cada evento se dispara una sola vez y desde un solo sitio: el botón de WhatsApp del CTA
final emite `whatsapp_clicked`, **no** `final_cta_clicked`, para que la tasa de
demo → formulario siga siendo medible.

---

## Lo que la landing no hace (a propósito)

No hay testimonios, logotipos de clientes, cifras de uso, porcentajes de mejora ni
certificaciones. Nada de eso existe todavía, así que no está. La prueba se apoya en la
profundidad del producto: los 7 pilares, la demostración interactiva de las 7 pantallas y
una sección de seguridad que explica solo lo que la plataforma hace hoy.

El producto se presenta siempre como una herramienta de **gestión del negocio de
asesoría**, nunca como un generador de tesis ni como una garantía de aprobación.
