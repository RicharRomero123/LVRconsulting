# 04 — Auditoría SEO final

Cierre de proyecto. Revisión de jerarquía semántica, indexación, datos estructurados,
metadata de rutas legales y cobertura de keywords sobre el copy real.

Rutas reales del sitio: `/`, `/privacidad`, `/terminos`, `/reclamaciones`.

---

## 1. Qué está bien (no tocar)

**Metadata base**
- `lib/seo.ts:6` — `metadataBase` se construye desde `SITE_URL`, que sale de
  `NEXT_PUBLIC_SITE_URL` (`lib/constants.ts:6`). Cero URLs hardcodeadas en componentes,
  en el sitemap o en el robots. Regla dura cumplida.
- `lib/seo.ts:7-10` — `title.template` (`%s | Tesela`) permite que cada ruta ponga su
  título corto sin repetir la marca.
- `lib/seo.ts:20-32` — Open Graph con `locale: es_PE` + Twitter `summary_large_image`.
  Las imágenes no se declaran a mano: las generan `app/opengraph-image.tsx` y
  `app/twitter-image.tsx` (que reexporta la misma), y Next inyecta URL, tipo y
  dimensiones reales. `alt` descriptivo en `app/opengraph-image.tsx:13`.
- `app/layout.tsx:29` — `lang="es-PE"` correcto.

**Datos estructurados**
- `lib/seo.ts:46-78` — `SoftwareApplication` **sin `aggregateRating`, sin `review`, sin
  `price`**. No hay prueba social inventada. `featureList` describe funciones que la
  landing efectivamente presenta. Regla dura cumplida.
- `lib/seo.ts:80-90` — `FAQPage` se genera mapeando `FAQ.items` de `lib/content.ts`:
  **15 preguntas, 15 entradas**, imposible que se desincronice del copy visible porque
  ambos leen la misma constante. Verificado: `lib/content.ts:600-661` contiene
  exactamente 15 objetos `{q, a}`.
- Los dos JSON-LD están separados por ámbito: el de producto en el layout
  (`app/layout.tsx:40-47`, aplica a todo el sitio) y el de FAQ solo en la home
  (`app/page.tsx:51-55`, que es donde vive el acordeón). Correcto.

**Jerarquía**
- Un único `<h1>` en la home: `components/landing/hero.tsx:45`. Ninguna otra sección de
  la landing declara `h1`.
- Las 13 secciones de la home abren con `h2`: 10 vía `SectionHeading`
  (`components/ui/section-heading.tsx:10`, default `as="h2"`) y 3 con `h2` explícito
  (`final-cta.tsx:32`, `demo-form.tsx:113`, y el `h2` de columna del footer).
- Las páginas legales tienen su propio `h1` (`components/legal/legal-shell.tsx:37`) y
  `h2` por bloque (`legal-shell.tsx:73`). Correcto: son documentos aparte.
- Los `h2` del footer (`components/landing/footer.tsx:53`) son etiquetas de grupo dentro
  de un landmark `<nav aria-label>`. Es válido y útil para lectores de pantalla. **Sin
  cambio.**

**Otros**
- `app/robots.ts:11` — `disallow: "/api/"`: el endpoint del formulario no se rastrea.
- No hay `<img>` en el proyecto: los mockups son SVG/DOM y el logo lleva
  `aria-hidden="true"` con texto accesible al lado (`components/brand/logo.tsx:23,89`).
  No hay alt text pendiente.
- URLs limpias, sin querystrings ni parámetros de tracking en los enlaces internos.

---

## 2. Hallazgos accionables

### H1 — [ALTA] Salto de nivel h1 → h4 en el hero (mockups con encabezados reales)

`components/mockups/frame.tsx:200` — `PanelHeading` renderiza `<h4>`. El hero incluye
`DashboardMockup`, que llama a `PanelHeading` dos veces ("Requiere tu atención hoy",
"Agenda de hoy"). Resultado en la home: `h1` → `h4`, sin `h2` ni `h3` de por medio.

Los mockups son **UI simulada decorativa**, no estructura del documento: sus títulos
("Marco teórico", "María Fernández", "Agenda de hoy") no deberían entrar en el outline
del documento ni competir con los encabezados de sección.

Encabezados a degradar a texto plano (mismas clases, cambia solo la etiqueta):

| Archivo:línea | Actual | Debe ser |
|---|---|---|
| `components/mockups/frame.tsx:200-202` | `<h4>` | `<p>` |
| `components/mockups/finances-mockup.tsx:108-110` | `<h4>` | `<p>` |
| `components/mockups/project-mockup.tsx:31-33` | `<h3>` | `<p>` |
| `components/mockups/meetings-mockup.tsx:48-50` | `<h3>` | `<p>` |
| `components/mockups/deliverables-mockup.tsx:74-76` | `<h3>` | `<p>` |
| `components/mockups/client-portal-mockup.tsx:72-74` | `<h3>` | `<p>` |

Tras el cambio, el outline queda: `h1` (hero) → `h2` (sección) → `h3` (tarjeta/pregunta),
sin saltos y sin datos de demostración contaminando la estructura.

### H2 — [ALTA] Las 15 respuestas del FAQ no existen en el HTML servido

`components/landing/faq-section.tsx:93-114` — el panel de respuesta está dentro de
`AnimatePresence` con render condicional (`{open ? ... : null}`). Con el acordeón cerrado
(estado inicial: `openIndex = null`, línea 16) **ninguna de las 15 respuestas está en el
DOM**. El crawler recibe las preguntas, no las respuestas.

Consecuencia doble:
1. Se pierde el bloque de copy más rico y más natural en keywords de toda la página.
2. El `FAQPage` JSON-LD declara respuestas que no aparecen en el contenido de la página.
   Google exige que el contenido del structured data esté presente en la página (puede
   estar colapsado tras un elemento expandible, pero **tiene que estar en el HTML**).
   Tal como está, el rich result es descartable por mismatch.

Corrección: renderizar siempre el `<p>` de la respuesta y animar solo la altura, en vez de
montar/desmontar. Sustituir el bloque `AnimatePresence` por un `motion.div` persistente:

```tsx
<motion.div
  id={`faq-panel-${i}`}
  role="region"
  aria-labelledby={`faq-boton-${i}`}
  initial={false}
  animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
  transition={{ duration: reduced ? 0.01 : 0.3, ease: [0.22, 1, 0.36, 1] }}
  className="overflow-hidden"
  aria-hidden={!open}
>
  <p className="px-5 pb-5 ...">{item.a}</p>
</motion.div>
```

(`AnimatePresence` y el import quedan sin uso en este archivo si no se usan en otro sitio.)

### H3 — [ALTA] Las páginas legales heredan el canonical de la home

`lib/seo.ts:14-16` declara `alternates: { canonical: "/" }` en el layout raíz. En Next.js
la metadata **se hereda**: como `app/privacidad/page.tsx`, `app/terminos/page.tsx` y
`app/reclamaciones/page.tsx` no redefinen `alternates`, las tres emiten
`<link rel="canonical" href="{SITE_URL}/">`, declarándose duplicados de la home.

Corrección: añadir su canonical a cada una.

```ts
// app/privacidad/page.tsx:6
export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "...",
  alternates: { canonical: "/privacidad" },   // ← añadir
  robots: { index: false, follow: true },
};
```
Idem `alternates: { canonical: "/terminos" }` y `{ canonical: "/reclamaciones" }`.

### H4 — [MEDIA] `sitemap.ts` lista tres URLs marcadas `noindex`

`app/sitemap.ts:9-26` incluye `/privacidad`, `/terminos` y `/reclamaciones`, pero las tres
declaran `robots: { index: false }` (`privacidad/page.tsx:10`, `terminos/page.tsx:10`,
`reclamaciones/page.tsx:9`). Un sitemap es una lista de URLs que **quieres** indexadas:
señales contradictorias, y Search Console lo reporta como "URL enviada marcada como
noindex".

La decisión de `noindex` **es la correcta hoy**: los tres documentos muestran el aviso
"Documento base pendiente de revisión legal" y placeholders `[RAZÓN SOCIAL]`, `[RUC]`
(`components/legal/legal-shell.tsx:44-53`). No se debe indexar un legal a medio completar.

Corrección coherente (una sola fuente de verdad, ya existe: `EMPRESA_CONFIGURADA` en
`lib/constants.ts:52`):

```ts
// app/privacidad/page.tsx  (idem terminos / reclamaciones)
import { EMPRESA_CONFIGURADA } from "@/lib/constants";
robots: { index: EMPRESA_CONFIGURADA, follow: true },
```

```ts
// app/sitemap.ts
import { SITE_URL, EMPRESA_CONFIGURADA } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const home = { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 1 };
  if (!EMPRESA_CONFIGURADA) return [home];   // legales aún en borrador: fuera del sitemap
  return [home, /* … las 3 rutas legales como están hoy … */];
}
```

Así, cuando la empresa complete sus datos legales, las tres páginas pasan a indexables y
entran al sitemap **en el mismo commit de configuración**, sin tocar código.

Alternativa mínima si se prefiere no condicionar: dejar el sitemap solo con `/`.

### H5 — [MEDIA] `offers` sin `price` en el JSON-LD de producto

`lib/seo.ts:71-76` — el `Offer` declara `priceCurrency: "PEN"` y
`availability: PreOrder`, pero no `price`. Un `Offer` sin `price` es un objeto incompleto:
el Rich Results Test lo marca como "missing field price", y `PreOrder` para una
suscripción SaaS es semánticamente raro.

No se puede inventar el precio (regla dura, y `PRECIO_MENSUAL` está vacío por diseño:
`lib/constants.ts:33`). La salida limpia es **no declarar `offers` mientras no haya precio
real**, y declararlo completo cuando lo haya:

```ts
// lib/seo.ts — dentro de softwareApplicationJsonLd()
import { PRECIO_DISPONIBLE, PRECIO_MENSUAL, SITE_URL } from "./constants";

return {
  // … resto igual …
  ...(PRECIO_DISPONIBLE && {
    offers: {
      "@type": "Offer",
      price: PRECIO_MENSUAL,
      priceCurrency: "PEN",
      availability: "https://schema.org/InStock",
      category: "subscription",
    },
  }),
};
```

Un `SoftwareApplication` sin `offers` es válido; uno con un `offers` a medias, no.

### H6 — [MEDIA] `SITE_URL` cae silenciosamente a `http://localhost:3000`

`lib/constants.ts:6-7` — si `NEXT_PUBLIC_SITE_URL` no está definida en el build de
producción, el sitemap, el robots, el canonical, `og:url` y las URLs de las imágenes OG
se publican apuntando a `localhost:3000`. Es el fallo SEO más caro posible y es silencioso.

Corrección: fallar el build en producción en vez de degradar.

```ts
// lib/constants.ts
const RAW_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

if (!RAW_SITE_URL && process.env.NODE_ENV === "production") {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL es obligatoria en producción: sin ella el canonical, el sitemap y las tarjetas OG apuntarían a localhost.",
  );
}

export const SITE_URL = (RAW_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
```

### H7 — [BAJA] Las páginas legales heredan el Open Graph de la home

Mismo mecanismo de herencia que H3: `/privacidad`, `/terminos` y `/reclamaciones` emiten
`og:title` = "Tesela — Administra cada cliente, tesis, entrega y pago desde un solo lugar"
y `og:url` = la home (`lib/seo.ts:20-27`). Al compartir el enlace de una política, la
tarjeta miente sobre a dónde lleva.

Corrección (por página):

```ts
openGraph: {
  title: "Política de privacidad",
  description: "Cómo tratamos los datos que nos dejas al solicitar una demostración de Tesela.",
  url: "/privacidad",
},
```

Impacto real bajo (son páginas `noindex` y de poco share), pero el arreglo cuesta 5 líneas.

### H8 — [BAJA] Solo 1 de los 7 textos de la demo interactiva llega al HTML

`components/landing/product-demo.tsx:139-161` — igual que el FAQ, los tabs montan/desmontan
el panel: solo el tab activo (`dashboard`) existe en el HTML servido. Los otros 6 títulos
y textos (`PRODUCT_DEMO.tabs`, `lib/content.ts:322-372`) no se rastrean.

A diferencia del FAQ, aquí **no hay JSON-LD que dependa de ese texto** y el contenido está
semánticamente cubierto por la sección de funcionalidades (`MODULES`, los 7 pilares, que sí
está entera en el HTML). Es una pérdida de copy indexable, no un error.

Recomendación: **dejarlo como está**. El patrón de tabs es correcto y la animación de
entrada/salida se rompería al mantener los 7 paneles montados. Si más adelante se quisiera
recuperar ese texto, la vía es un `<noscript>` o listar los 7 títulos como texto, no forzar
el DOM.

### H9 — [INFO] `host` en robots.ts

`app/robots.ts:13` — la directiva `host` es una extensión de Yandex; Google y Bing la
ignoran. Inofensiva. Se puede dejar o quitar; sin impacto.

---

## 3. Metadata de las páginas legales — veredicto

| Página | Title propio | Description propia | Canonical | robots |
|---|---|---|---|---|
| `/privacidad` | Sí (`privacidad/page.tsx:7`) | Sí (`:8`) | **Falta → hereda `/`** (H3) | `noindex, follow` ✅ |
| `/terminos` | Sí (`terminos/page.tsx:7`) | Sí (`:8`) | **Falta → hereda `/`** (H3) | `noindex, follow` ✅ |
| `/reclamaciones` | Sí (`reclamaciones/page.tsx:6`) | Sí (`:7`) | **Falta → hereda `/`** (H3) | `noindex, follow` ✅ |

**¿Deben llevar `noindex`?** Sí, **hoy**: los tres documentos están en estado borrador con
placeholders legales visibles. Publicar en el índice una política de privacidad con
`[RAZÓN SOCIAL]` es peor que no publicarla.

**¿Para siempre?** No. Cuando `EMPRESA_CONFIGURADA` sea `true`:
- `/privacidad` y `/terminos` → **indexables** (`index: true`). Son señal de confianza y
  Google las espera en un SaaS que capta leads. Entran al sitemap.
- `/reclamaciones` → indexable también (el Libro de Reclamaciones virtual debe ser
  accesible y visible por norma peruana), aunque su valor de búsqueda sea nulo.

Por eso la recomendación de H4: atar `index` a `EMPRESA_CONFIGURADA` en vez de dejar un
`false` literal que nadie recordará cambiar.

`follow: true` en las tres es correcto: los enlaces internos del footer siguen fluyendo.

---

## 4. Cobertura de keywords (`SEO_COPY.keywords`, `lib/content.ts:845-856`)

Criterio: **la keyword se cuenta como cubierta si aparece en el copy de forma natural o si
el copy cubre su intención con las mismas palabras clave en otro orden**. No se fuerza nada.

| # | Keyword | Estado | Dónde |
|---|---|---|---|
| 1 | software para empresas de asesoría de tesis | **Parcial** | Head term de `title` (`:842`). En el copy visible: "plataforma de gestión para empresas de asesoría de tesis" (`FOOTER.description:798`, `BRAND.description:16`). Falta la palabra *software*. |
| 2 | sistema de gestión de proyectos de tesis | Cubierta | `SOLUTION.subtitle:132` ("el sistema operativo de tu negocio de asesoría de tesis"), `MODULES.title:212` ("en un solo sistema"), `PROBLEM`/`WORKFLOW` hablan de proyectos y tesis en todo el flujo. |
| 3 | plataforma para asesores de tesis | Cubierta | `HERO.subheadline:38`, `FAQ.items[0]:603` ("empresas, consultoras y asesores"). |
| 4 | software para gestionar tesistas | Cubierta (sin "software") | `FAQ.items[1]:607`, `DEMO_FORM` ("¿Cuántos tesistas atiendes?"), `TRUST_BAR`. |
| 5 | sistema para consultoras académicas | Cubierta | `FAQ.items[0]:603` ("Para empresas, consultoras y asesores…"), `HERO.eyebrow:34` ("asesoría académica"). |
| 6 | gestión de entregables de tesis | Cubierta | `MODULES.pillars[2]:246` ("Entregables y observaciones"), `WORKFLOW.steps[3]`, `PRICING.features`. |
| 7 | control de pagos para asesorías | Cubierta | `WORKFLOW.steps[5]:196` ("Controla cuotas y pagos"), `MODULES.pillars[4]`, `BENEFITS`. |
| 8 | plataforma de seguimiento de tesis | Parcial | La intención está en toda la landing ("avance", "hitos", "en qué va"), pero la palabra *seguimiento* solo aparece en una opción del formulario (`DEMO_FORM:731`). |
| 9 | portal para clientes de asesoría académica | Cubierta | `MODULES.pillars[5]` ("Portal del cliente"), `WORKFLOW.steps[6]`, `ROLES`, `PRODUCT_DEMO.tabs[6]`. Es de las mejor cubiertas. |
| 10 | CRM para asesorías de tesis | **Ausente** | La sigla *CRM* no aparece en ninguna parte del copy. |

### Dónde falta de forma natural (se puede añadir)

- **"software" (kw 1)** — hoy solo vive en el `<title>`. Cabría **una** mención natural, sin
  repetirla: en `FOOTER.description` (`lib/content.ts:797-798`) o en la respuesta de
  `FAQ.items[0]`. Ejemplo no forzado para el footer:
  > "Tesela es el software de gestión para empresas de asesoría de tesis."
  Cambia una palabra ("la plataforma" → "el software") y alinea el copy con el head term
  del `<title>`. **Opcional**: "plataforma" es la palabra de marca y su ausencia no
  perjudica el ranking, porque el `<title>`, el `<h1>` y el contexto ya lo resuelven.

- **"seguimiento" (kw 8)** — cabría con naturalidad en `BENEFITS` o en `SOLUTION.pillars[0]`
  ("Control: sabes en qué va todo"), donde ya se habla exactamente de eso. **Opcional**, y
  solo si sale con la voz del copy: no vale meter "plataforma de seguimiento de tesis" como
  bloque.

### Dónde estaría forzado (NO tocar)

- **"CRM" (kw 10)** — violaría la regla de "sin tecnicismos" del proyecto
  (`lib/content.ts:8`), y además desposiciona: Tesela no es un CRM, es gestión de la
  operación completa. **Recomendación: dejarla solo en el array `keywords`** (que Google
  ignora, pero documenta la intención comercial) y **no meterla nunca en el copy**.
- **Repetir el head term en H2** — los `h2` actuales son frases de beneficio, no de
  keyword. Convertirlos en "Software de gestión para empresas de asesoría de tesis" sería
  el ejemplo de manual de keyword stuffing. **No hacerlo.**
- **Densidad** — la landing ya menciona "tesis", "tesista", "asesoría", "proyecto", "hito",
  "entregable", "pago" y "portal" decenas de veces de forma orgánica, porque es
  literalmente de lo que habla. La cobertura semántica es alta. **No añadir nada más.**

**Veredicto de esta sección: no se requiere ningún cambio de copy.** Las dos adiciones
posibles (kw 1 y kw 8) son de una palabra cada una y son opcionales.

---

## 5. Checklist SEO final

**Metadata**
- [x] `metadataBase` y canonical desde variable de entorno, nunca hardcodeados
- [x] `title` + `description` en la home
- [x] `title.template` para las rutas hijas
- [x] Open Graph completo (type, locale, url, siteName, title, description)
- [x] Twitter Card `summary_large_image`
- [x] Imagen OG/Twitter generada y con `alt` descriptivo
- [x] `lang="es-PE"` en `<html>`
- [ ] **Canonical propio en las 3 páginas legales** (H3)
- [ ] **Open Graph propio en las 3 páginas legales** (H7, opcional)
- [ ] **Build falla si falta `NEXT_PUBLIC_SITE_URL` en producción** (H6)

**Indexación**
- [x] `robots.ts` con `allow: /` y `disallow: /api/`
- [x] `sitemap.ts` con las 4 rutas reales y URLs absolutas desde `SITE_URL`
- [x] Páginas legales en `noindex` mientras tengan placeholders
- [ ] **Sitemap coherente con `noindex`: excluir las legales hasta que estén completas** (H4)
- [ ] **`index` de las legales atado a `EMPRESA_CONFIGURADA`** (H4)

**Datos estructurados**
- [x] `SoftwareApplication` sin `aggregateRating`, sin `review`, sin cifras inventadas
- [x] `FAQPage` con las 15 preguntas, generado desde `lib/content.ts`
- [x] JSON-LD de FAQ solo en la página que contiene el FAQ
- [ ] **`offers` completo o ausente, nunca a medias** (H5)
- [ ] **Las 15 respuestas del FAQ, presentes en el HTML** (H2 — condición para el rich result)

**Semántica**
- [x] Un solo `<h1>` en la home (hero) y uno por página legal
- [x] Un `<h2>` por sección
- [x] `<h3>` para tarjetas, pilares, roles y preguntas
- [x] Tabla comparativa con `<caption>`, `scope="col"` y `scope="row"`
- [x] Sin `<img>` sin `alt` (no hay `<img>`)
- [x] URLs limpias, sin parámetros
- [ ] **Sin salto `h1` → `h4`: los mockups no deben usar etiquetas de encabezado** (H1)

**Pre-despliegue (no bloqueante para código)**
- [ ] `NEXT_PUBLIC_SITE_URL` definida en el entorno de producción
- [ ] Verificar la home en el Rich Results Test (`SoftwareApplication` + `FAQPage`)
- [ ] Verificar la tarjeta OG en el validador de LinkedIn/X
- [ ] Enviar el sitemap en Search Console
- [ ] Completar los datos de `EMPRESA` y revisar los textos legales antes de indexarlos
