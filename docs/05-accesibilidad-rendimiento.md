# 05 — Accesibilidad (WCAG 2.1 AA) y Rendimiento

Auditoría de cierre de la landing de Tesela. Revisión estática del código
(`app/`, `components/`, `lib/`), sin ejecución de Lighthouse: los cálculos de
contraste se hacen sobre los tokens reales de `app/globals.css` con la fórmula
de luminancia relativa de WCAG 2.1.

Alcance: `app/layout.tsx`, `app/page.tsx`, `components/landing/*`,
`components/ui/*`, `components/mockups/*`, `components/brand/logo.tsx`,
`components/legal/legal-shell.tsx`.

---

## 1. Resumen ejecutivo

| Área | Estado | Nota |
|---|---|---|
| Estructura semántica y landmarks | Bien | `header`/`nav`/`main`/`footer`, skip link, `lang="es-PE"` |
| Patrón tabs ARIA (product-demo) | Bien | roles, `aria-selected`, flechas, tabindex roving |
| Acordeón FAQ | Bien | `button` real, `aria-expanded`, `aria-controls`, `role="region"` |
| Formulario | Casi bien | labels, `aria-invalid`, `aria-describedby`, `role="alert"` OK; falla contraste de ayuda/placeholder y borde de control |
| Contraste de texto | **Falla** | `text-ink-subtle` sobre blanco = **2.55:1**; `text-slate-500` en footer = **3.75:1** |
| Contraste de componentes (1.4.11) | **Falla** | borde de inputs `border-line` = **1.23:1** |
| Menú móvil | Parcial | `aria-expanded`/`aria-controls`/Escape OK; sin foco gestionado |
| Mockups y lectores de pantalla | **Falla** | 7 mockups sin `aria-hidden`: ruido masivo, saltos de encabezado, `role="progressbar"` sin nombre |
| Botón flotante WhatsApp | **Falla (nivel A)** | 2.5.3 Label in Name: `aria-label` ≠ texto visible |
| `prefers-reduced-motion` | Parcial | CSS OK; `Reveal` y el hero dejan contenido en `opacity:0` si el JS no corre |
| LCP | **Riesgo alto** | el `h1` se renderiza en SSR con `opacity:0` (motion): el LCP espera a la hidratación |
| CLS | **Riesgo medio** | el navbar cambia `h-20 → h-16` al hacer scroll (desplazamiento de 16 px) |
| JS de cliente | Mejorable | los 7 mockups + `demo-data` + 40 iconos lucide viajan al bundle de cliente |
| SEO / Best Practices | Bien | metadata, canonical, sitemap, robots, JSON-LD, headers de seguridad |

---

## 2. Qué está bien (no tocar)

- **Skip link** correcto y con destino existente: `app/layout.tsx:31-36` → `#contenido` en `app/page.tsx:31` y `components/legal/legal-shell.tsx:27`.
- **Focus visible global**: `app/globals.css:70-74` (`:focus-visible` con `outline: 2px solid var(--color-brand)`, contraste 6.3:1 sobre blanco, cumple 1.4.11). `components/ui/button.tsx:31-32` refuerza con `focus-visible:ring-2`.
- **Patrón tabs completo** en `components/landing/product-demo.tsx:85-137`: `role="tablist"` con `aria-label`, `role="tab"` + `aria-selected` + `aria-controls`, `tabIndex` roving (`selected ? 0 : -1`), flechas + Home/End (`:47-67`), `role="tabpanel"` con `aria-labelledby` y `tabIndex={0}`.
- **Acordeón FAQ** en `components/landing/faq-section.tsx:71-114`: `<h3>` envolviendo un `<button>` real, `aria-expanded`, `aria-controls`, panel con `role="region"` + `aria-labelledby`, chevron `aria-hidden`.
- **Formulario** en `components/landing/demo-form.tsx`: `label htmlFor` ↔ `id` (`:209-219`), `aria-invalid` (`:226,256,273`), `aria-describedby` combinando error + ayuda (`:194-197`), foco al primer campo inválido en submit (`:68-74`), éxito con `role="status" aria-live="polite"` (`:156-160`), error/límite con `role="alert"` (`:319`), honeypot fuera del recorrido de teclado con `tabIndex={-1}` (`:305-316`).
- **Iconos decorativos**: `components/ui/icon.tsx:105` fuerza `aria-hidden="true"`; todos los `lucide` sueltos también lo llevan; todos los SVG inline de los mockups también.
- **Botón de menú icon-only** con `aria-label` dinámico y `aria-expanded`/`aria-controls`: `components/landing/navbar.tsx:97-110`.
- **Tabla comparativa accesible**: `components/landing/before-after.tsx:22-76` (`caption` sr-only, `scope="col"`, `scope="row"`, y variante en tarjetas para móvil).
- **`prefers-reduced-motion` en CSS**: `app/globals.css:89-102` (incluye `scroll-behavior: auto`), más `motion-reduce:` en botones y tarjetas (`button.tsx:33`, `card.tsx:35`, `workflow-section.tsx:28`).
- **Fuentes**: `next/font/google` con `display: "swap"` y `variable` (`app/layout.tsx:6-17`) → auto-host, preload y métricas de fallback ajustadas: sin FOIT y con CLS tipográfico mínimo.
- **Cero imágenes de mapa de bits**: no hay `<img>` ni `next/image` en toda la landing; los mockups y el logo son DOM/SVG → no hay CLS por imágenes ni peticiones de red extra.
- **Mockups puros de servidor**: `components/mockups/*` no llevan `"use client"`, no tienen estado ni handlers.
- **SEO / Best Practices**: `lib/seo.ts` (canonical, OG, Twitter, robots, JSON-LD `SoftwareApplication` + `FAQPage`), `app/sitemap.ts`, `app/robots.ts`, headers de seguridad en `next.config.ts:10-21`, sin scripts de terceros (`lib/analytics.ts` solo empuja al `dataLayer` si ya existe).

---

## 3. Contraste — pares reales usados

Cálculo con la fórmula WCAG 2.1 sobre los tokens de `app/globals.css:8-46`.
Umbrales: **4.5:1** texto normal · **3:1** texto grande (≥24 px, o ≥19 px bold) y elementos gráficos/UI.

### 3.1 Pares que FALLAN

| Par (texto sobre fondo) | Ratio | Umbral | Dónde se usa (archivo:línea) | Token de reemplazo |
|---|---|---|---|---|
| `text-ink-subtle` #94A3B8 sobre `bg-surface` #FFFFFF | **2.55:1** | 4.5 | `product-demo.tsx:157`, `demo-form.tsx:143` (trust bar), `demo-form.tsx:283` (texto de ayuda), `demo-form.tsx:345` (aviso de privacidad), `pricing-section.tsx:105` (microcopy), `pricing-section.tsx:113` (encabezado "Todo esto viene incluido"), `before-after.tsx:30,91`, `legal-shell.tsx:40` | **`text-ink-muted`** (#475569 → 7.6:1) |
| `text-ink-subtle` sobre `bg-canvas` #F8FAFC | **2.45:1** | 4.5 | `hero.tsx:83` (microcopy del hero), todos los mockups sobre el fondo `bg-canvas` del frame | **`text-ink-muted`** (7.2:1 sobre canvas) |
| `placeholder:text-ink-subtle` sobre input `bg-canvas/60` | **~2.5:1** | 4.5 | `demo-form.tsx:201` | **`placeholder:text-ink-muted`** |
| `text-slate-500` #64748B sobre `bg-ink` #0F172A | **3.75:1** | 4.5 | `footer.tsx:101` (aviso legal), `footer.tsx:106` (copyright), `footer.tsx:113,119,125` (enlaces legales + "Iniciar sesión") | **`text-slate-400`** (#94A3B8 → 7.0:1 sobre ink) |
| Borde de control `border-line` #E2E8F0 sobre blanco | **1.23:1** | 3.0 (SC 1.4.11) | `demo-form.tsx:204` (`border-line` en input/select/textarea) | **`border-ink-muted`** (7.6:1) o añadir token `--color-line-strong: #64748b` (4.8:1) y usarlo solo en controles de formulario |
| Icono informativo `text-ink-subtle` (transmite estado, no decorativo) | **2.55:1** | 3.0 (SC 1.4.11) | `problem-section.tsx:38` (iconos de la lista "caos"), `security-section.tsx:39`, `roles-section.tsx:69` | **`text-ink-muted`** |

> Nota sobre los mockups: el texto `[10px]/[11px]` en `text-ink-subtle` aparece decenas de veces (`dashboard-mockup.tsx:96,133`, `project-mockup.tsx:42,76,91,...`, `finances-mockup.tsx:51,96,111,...`, `deliverables-mockup.tsx:71,92,133,...`, `meetings-mockup.tsx:75,92,120,167`, `client-portal-mockup.tsx:92,147,199,218,239`). Aunque se marquen `aria-hidden` (ver §5), **siguen siendo texto visible en pantalla** y a 2.45:1 no cumplen. Se recomienda subir todos los `text-ink-subtle` de los mockups a `text-ink-muted`.

### 3.2 Pares que PASAN (verificados, no tocar)

| Par | Ratio | Uso |
|---|---|---|
| `text-ink` #0F172A / blanco | 17.9:1 | titulares y cuerpo principal |
| `text-ink-muted` #475569 / blanco · canvas | 7.6:1 · 7.2:1 | subtítulos, listas |
| blanco / `bg-brand` #4F46E5 | 6.3:1 | botón primario (`button.tsx:10`), pestaña activa (`product-demo.tsx:109,116`) |
| blanco / `bg-brand-dark` #3730A3 | 9.9:1 | CTA final (`final-cta.tsx:32`) |
| `text-brand-dark` / `bg-brand-soft` | 8.9:1 | badges (`badge.tsx:7`), pills de mockups |
| `text-brand` #4F46E5 / blanco | 6.3:1 | enlace de privacidad (`demo-form.tsx:353`), iconos de marca |
| `text-cyan-ink` #0E7490 / blanco | 5.4:1 | `security-section.tsx:23` |
| `text-accent-ink` #6D28D9 / blanco | 7.1:1 | badges accent, mockups |
| `text-success-ink` #047857 / blanco | 5.5:1 | `demo-form.tsx:129`, `workflow-section.tsx:49` |
| `text-warning-ink` #B45309 / blanco | 5.0:1 | pills "Por cobrar", `legal-shell.tsx:45` |
| `text-danger-ink` #B91C1C / blanco | 6.5:1 | errores de formulario (`demo-form.tsx:291`) |
| `text-brand-tint` #E0E7FF / `bg-brand-dark` | 8.1:1 (y 5.7:1 al 80 % de opacidad, `final-cta.tsx:67`) | CTA final |
| `text-slate-300` / `bg-ink` | 12.0:1 | footer, texto principal |
| `text-[#04371c]` / `bg-[#25D366]` | 6.7:1 | botón WhatsApp (`button.tsx:19`, `whatsapp-button.tsx:42`) |
| Anillo de foco `brand` sobre blanco | 6.3:1 | cumple 1.4.11 |

---

## 4. Hallazgos de accesibilidad

### A-01 · CRÍTICA — `Reveal` y el hero dejan el contenido invisible sin JS (y retrasan el LCP)
`components/ui/reveal.tsx:27` y `components/landing/hero.tsx:21,89`.
`motion` serializa el estado `initial` como **estilo inline en el HTML de SSR**: el `h1`, el subtítulo, los CTA y todas las secciones envueltas en `<Reveal>` salen del servidor con `opacity: 0` y solo se vuelven visibles cuando el JS de `motion` hidrata y dispara la animación (en `Reveal`, además, cuando el `IntersectionObserver` detecta la entrada).
Consecuencias: (a) si el JS falla, tarda o está bloqueado, **la landing entera queda en blanco**; (b) el elemento LCP (el `h1`) no pinta hasta después de la hidratación.
Con `prefers-reduced-motion` el contenido sí termina apareciendo (la animación de `opacity` se ejecuta con duración corta), pero se sigue dependiendo del JS.
**Corrección**: en `Reveal`, cuando `reduced === true` devolver el hijo sin `motion` (`<div className={className}>{children}</div>`); y en `hero.tsx` no animar con `motion` el `h1` ni el subtítulo (o animarlos con `opacity: 1` inicial y solo `y`), para que el LCP se pinte con el HTML.

### A-02 · ALTA — Botón flotante de WhatsApp incumple SC 2.5.3 "Label in Name" (nivel A)
`components/landing/whatsapp-button.tsx:37,45`: `aria-label="Escríbenos por WhatsApp"` mientras el texto visible en ≥sm es "Hablar por WhatsApp". El nombre accesible no contiene el texto visible → el usuario de control por voz no puede activarlo diciendo lo que lee.
**Corrección**: `aria-label="Hablar por WhatsApp"` (y mantener el texto visible idéntico).

### A-03 · ALTA — Los 7 mockups inyectan ruido y errores en el árbol de accesibilidad
`components/mockups/frame.tsx:236` (raíz de `MockupFrame`) y todos los mockups.
Tres problemas concretos:
1. **`role="progressbar"` sin nombre accesible** (`frame.tsx:101-104`): axe/Lighthouse lo marcan como violación (`aria-progressbar-name`). Se usa en `project-mockup.tsx:61,162`, `finances-mockup.tsx:94`, `milestones-mockup.tsx:78`.
2. **Saltos de jerarquía de encabezados**: `PanelHeading` emite `<h4>` (`frame.tsx:200`) y varios mockups emiten `<h3>` (`project-mockup.tsx:31`, `deliverables-mockup.tsx:74`, `meetings-mockup.tsx:48`, `client-portal-mockup.tsx:72`, `finances-mockup.tsx:108`). En el hero la secuencia es `h1` → `h4` (sin `h2`/`h3`) → violación `heading-order`.
3. **Cientos de nodos de texto de datos ficticios** ("Andrea Salazar", "S/ 1,200", "Vence el 20 jul"…) que un lector de pantalla lee como si fueran contenido real.
**Corrección**: `aria-hidden="true"` en el contenedor raíz de `MockupFrame` (`frame.tsx:236`). La alternativa textual ya existe y es suficiente: en el hero, `HERO.headline`/`subheadline`; en `product-demo`, el bloque `h3 + p` con `active.title`/`active.text` (`product-demo.tsx:151-156`); en `solution-section`, los pilares. Conviene además añadir un `<p className="sr-only">` describiendo la captura en las secciones que solo muestran el mockup.

### A-04 · MEDIA — Contraste de texto por debajo de AA
Ver §3.1. Afecta a `text-ink-subtle` (2.45–2.55:1) en 10+ ubicaciones de UI real (no solo mockups), al `placeholder` del formulario y a `text-slate-500` del footer (3.75:1).
**Corrección**: sustituir por `text-ink-muted` y `text-slate-400` respectivamente.

### A-05 · MEDIA — Borde de los campos del formulario por debajo de 3:1 (SC 1.4.11)
`components/landing/demo-form.tsx:204`: `border-line` (#E2E8F0) sobre fondo casi blanco = 1.23:1. El límite visual de un control de formulario debe alcanzar 3:1.
**Corrección**: `border-ink-muted` en el estado normal del control, o añadir `--color-line-strong: #64748b` a `@theme` y usar `border-line-strong` solo en inputs/selects/textarea (el resto de bordes decorativos pueden seguir con `border-line`).

### A-06 · MEDIA — Menú móvil: sin gestión de foco
`components/landing/navbar.tsx:26-39,114-154`.
- Al abrir, el foco permanece en el botón (aceptable), pero **al cerrar con Escape el foco no se devuelve** al botón de menú: se pierde.
- Se bloquea el scroll del `body` (`:27`), lo que lo convierte de facto en un diálogo modal, pero el contenido de detrás sigue siendo tabulable (sin `inert`/focus trap).
- El listener de Escape (`:33-39`) está siempre activo, incluso con el menú cerrado.
**Corrección**: guardar una ref al botón y hacer `botonRef.current?.focus()` al cerrar por Escape; registrar el listener solo cuando `open === true` (dependencia `[open]`); y o bien atrapar el foco dentro del panel (más `inert` en `main`/`footer`), o bien **no bloquear el scroll del body** y tratarlo como un simple disclosure (opción más simple y suficiente en este layout, porque el panel está en el flujo y no cubre la página).

### A-07 · BAJA — El `main` no recibe el foco tras el skip link
`app/layout.tsx:31` → `app/page.tsx:31`. `#contenido` no es focusable; el comportamiento del salto queda a merced del navegador.
**Corrección**: `tabIndex={-1}` en `<main id="contenido">` (en `page.tsx:31` y `legal-shell.tsx:27`), junto con `className="focus:outline-none"`.

### A-08 · BAJA — Tras enviar el formulario el foco queda huérfano
`components/landing/demo-form.tsx:155-184`: el `<form>` se desmonta y se reemplaza por el bloque de éxito. El `role="status"` sí se anuncia, pero el foco cae al `body`.
**Corrección**: `tabIndex={-1}` + `ref` en el `<h3>` de éxito (`:164`) y enfocarlo en el `useEffect` que reacciona a `estado === "ok"`.

### A-09 · BAJA — El envío en curso no se anuncia
`components/landing/demo-form.tsx:333-343`: el botón cambia de texto y se deshabilita, pero un lector de pantalla que no tenga el foco encima no se entera.
**Corrección**: `aria-busy={estado === "enviando"}` en el `<form>` (o un `<p aria-live="polite" className="sr-only">` con el estado).

### A-10 · BAJA — `<Reveal>` rompe la semántica de la lista en `workflow-section`
`components/landing/workflow-section.tsx:19,27-28`: `<ol>` → `<Reveal>` (renderiza un `<div>`) → `<li>`. El hijo directo de `ol` debe ser `li` (violación `list` de axe).
**Corrección**: mover el `<Reveal>` **dentro** del `<li>` (envolviendo su contenido), o dar a `Reveal` una prop `as="li"` que decida la etiqueta de `motion` (`motion.li`).

### A-11 · INFORMATIVA — `prefers-reduced-motion` en las animaciones JS
El bloque CSS de `globals.css:89-102` **no afecta a `motion`**, que anima con la Web Animations API / rAF. Los componentes ya usan `useReducedMotion()` (`reveal.tsx:22`, `hero.tsx:17`, `faq-section.tsx:17`, `product-demo.tsx:34`, `whatsapp-button.tsx:16`), pero siguen ejecutando fundidos de opacidad y, en `product-demo.tsx:114-122`, una animación de `layoutId` con `type: "spring"` y `duration: 0` (un spring ignora `duration`, así que el subrayado activo sigue "saltando" entre pestañas).
**Corrección**: con `reduced`, no montar el `motion.span` de `layoutId` (usar un `<span>` estático) y devolver los hijos sin `motion` en `Reveal` (ver A-01).

---

## 5. Hallazgos de rendimiento

### P-01 · ALTA — El LCP depende del JS
Mismo origen que A-01: el `h1` del hero sale del servidor con `opacity: 0` (`hero.tsx:45-51` vía `rise(0.08)`). El LCP no puede ocurrir antes de descargar + hidratar `motion` (~35 KB gz) y arrancar la animación (+80 ms de `delay`). En móvil 4G esto puede añadir fácilmente 500–1500 ms al LCP.
**Corrección**: el hero no debe animar `opacity` desde 0 en el titular, el subtítulo ni los CTA. Si se quiere entrada, usar una animación CSS que arranque sola (`@keyframes` + `animation-fill-mode`), que el bloque `prefers-reduced-motion` de `globals.css` ya neutraliza.

### P-02 · ALTA — Los 7 mockups + `lib/demo-data` viajan al bundle de cliente
`components/landing/product-demo.tsx:9-15` importa los 7 mockups **dentro de un componente `"use client"`**; `components/landing/hero.tsx:9` importa `DashboardMockup` en otro `"use client"`. En el App Router, un componente sin `"use client"` importado *desde* un cliente se compila **como componente de cliente**: los mockups (`frame.tsx` + 7 archivos, ~1.500 líneas de JSX) y `lib/demo-data.ts` acaban en el JS del navegador aunque nunca cambien.
**Corrección**: pasarlos como `children`/props desde un componente de servidor. Ejemplo: que `ProductDemo` reciba `panels: Record<string, ReactNode>` construido en `app/page.tsx` (servidor) y que solo conmute cuál muestra; y que `Hero` reciba `<DashboardMockup />` como `children` (o extraer solo el envoltorio animado a un `HeroMockupReveal` cliente). Ahorro estimado: 30–45 KB de JS sin comprimir.

### P-03 · MEDIA — CLS del navbar al hacer scroll
`components/landing/navbar.tsx:53-56`: `scrolled ? "h-16" : "h-20"` con `transition-[height]` sobre un `<header sticky>` **que ocupa espacio en el flujo**. Al pasar `scrollY > 8` toda la página se desplaza 16 px hacia arriba. El scroll no marca `hadRecentInput`, así que ese desplazamiento **sí puntúa como CLS**. Además `transition-[height]` anima una propiedad de layout (reflow en cada frame) y `transition-[backdrop-filter]` fuerza recomposición del blur en un elemento pegajoso.
**Corrección**: dejar el `<header>` con altura fija (`h-20`) y aplicar el "encogimiento" a un contenedor interno con `transform: scaleY`/padding, o usar `position: fixed` + un espaciador de altura constante. Como mínimo, quitar `height` y `backdrop-filter` de la lista de propiedades transicionadas (`:44`) y dejar solo `background-color, border-color, box-shadow`.

### P-04 · MEDIA — Secciones estáticas marcadas como `"use client"` solo por analítica
`components/landing/pricing-section.tsx:1`, `components/landing/final-cta.tsx:1`, `components/landing/footer.tsx:1`. Su único motivo para ser cliente es el `onClick={() => track(...)}`. Todo su marcado (tarjeta de precio completa, CTA final, footer entero con sus 4 columnas) se serializa como JS de cliente.
**Corrección**: extraer un único componente cliente mínimo (p. ej. `components/ui/tracked-link.tsx`, `"use client"`, que envuelva `Button`/`a` y dispare `track`) y devolver esas tres secciones a componentes de servidor. `footer.tsx` además llama a `new Date().getFullYear()` en el cliente (`:33`) — en servidor es igual de válido y evita cualquier desajuste de hidratación.

### P-05 · MEDIA — `lucide-react`: tree-shaking correcto, pero 40 iconos acaban en el cliente
`components/ui/icon.tsx:1-43` importa 40 iconos con imports nombrados (correcto: **no** hay `import * as lucide`), y Next 15 incluye `lucide-react` en la lista por defecto de `optimizePackageImports`, así que el barrel se reescribe a imports por archivo y el tree-shaking funciona.
El problema no es lucide, sino el **mapa `ICONS`**: al importarse `Icon` desde componentes cliente (`hero.tsx:8`, `product-demo.tsx:8`, `demo-form.tsx:8`), el módulo entero —con sus 40 componentes— entra en el grafo del cliente. Coste estimado: 15–25 KB sin comprimir (~6–8 KB gz) para renderizar 3–4 iconos en cliente.
**Corrección**: (a) resolver P-02/P-04, con lo que casi todos los usos de `Icon` vuelven a servidor; y/o (b) en los componentes cliente, importar el icono concreto de `lucide-react` en vez de pasar por el mapa (como ya se hace en `navbar.tsx:5`, `demo-form.tsx:5`, `hero.tsx:4`).

### P-06 · BAJA — El acordeón FAQ anima `height` (propiedad de layout)
`components/landing/faq-section.tsx:100-102`: `height: 0 → "auto"`. Cada frame provoca reflow del documento. Con 6–8 items no es dramático, pero es la única animación de la landing que no es `transform`/`opacity`.
**Corrección**: animar `grid-template-rows: 0fr → 1fr` (con `overflow: hidden`), o aceptar el coste y documentarlo. El resto de animaciones (`Reveal`, hero, tabs, WhatsApp) ya usan solo `opacity`, `y` (traducido a `transform`) y `scale`: correcto.

### P-07 · BAJA — `blur-3xl` y `backdrop-blur-md` permanentes
`components/landing/final-cta.tsx:24` (`blur-3xl` sobre un elemento de 36 rem) y `navbar.tsx:46` (`backdrop-blur-md` en un elemento sticky). El primero se pinta una vez (aceptable); el segundo obliga a recomponer el blur durante todo el scroll en móviles de gama baja.
**Corrección** (opcional): sustituir el `backdrop-blur-md` del navbar por un fondo sólido `bg-surface` cuando `scrolled`.

### P-08 · OK — Sin CLS por imágenes ni por fuentes
No hay `<img>`/`next/image` (los "mockups" son DOM), las fuentes usan `next/font` con `display: swap` y ajuste automático de métricas de fallback, y no hay anuncios ni embeds. El único CLS real es P-03.

---

## 6. Checklist WCAG 2.1 AA

### Perceptible
- [ ] **1.4.3 Contraste (mínimo)** — falla: `text-ink-subtle` (2.5:1), `text-slate-500` en footer (3.75:1), placeholder del formulario. Ver A-04.
- [x] 1.4.4 Redimensionar texto — todo en `rem`/utilidades relativas; `-webkit-text-size-adjust: 100%` (`globals.css:53`).
- [x] 1.4.10 Reflujo — sin scroll horizontal: `overflow-x: clip` en `body` (`globals.css:62`) y carril propio para las pestañas (`product-demo.tsx:84`).
- [ ] **1.4.11 Contraste no textual** — falla: borde de inputs (1.23:1) e iconos informativos en `ink-subtle`. Ver A-05.
- [x] 1.4.12 Espaciado del texto — `leading-relaxed`/`leading-snug`, sin alturas fijas en bloques de texto.
- [x] 1.1.1 Contenido no textual — iconos `aria-hidden`; **pendiente** el `aria-hidden` de los mockups (A-03).
- [x] 1.3.1 Información y relaciones — `label`/`id`, tabla con `scope` y `caption`, listas reales. **Salvo** `ol > div > li` en workflow (A-10) y los encabezados de los mockups (A-03).
- [x] 1.3.5 Identificar propósito de entrada — `autoComplete` desde `lib/content.ts`.

### Operable
- [x] 2.1.1 Teclado — todo interactivo es `button`/`a`/control nativo; tabs con flechas; no hay `div onClick`.
- [x] 2.1.2 Sin trampas de teclado — no hay focus trap (ver A-06: falta gestión de foco, no hay trampa).
- [x] 2.4.1 Evitar bloques — skip link operativo.
- [x] 2.4.3 Orden del foco — orden DOM = orden visual; `tabIndex` roving solo en tabs.
- [x] 2.4.6 Encabezados y etiquetas — descriptivos. **Salvo** los encabezados de mockups (A-03).
- [x] 2.4.7 Foco visible — `:focus-visible` global + `focus-visible:ring` en botones.
- [ ] **2.5.3 Etiqueta en el nombre** — falla en el botón flotante de WhatsApp (A-02).
- [x] 2.3.3 Animación por interacción — `prefers-reduced-motion` respetado en CSS y (parcialmente) en `motion`. Ver A-11.
- [x] 2.5.5 Tamaño del objetivo — botón de menú 44×44 (`h-11 w-11`), controles `h-12`, pestañas `py-2.5`.

### Comprensible
- [x] 3.1.1 Idioma de la página — `lang="es-PE"`.
- [x] 3.2.2 Al recibir entrada — ningún cambio de contexto automático.
- [x] 3.3.1 Identificación de errores — texto de error visible + `aria-invalid` + `aria-describedby`.
- [x] 3.3.2 Etiquetas o instrucciones — `label` en todos los campos + texto de ayuda.
- [x] 3.3.3 Sugerencia ante error — los mensajes de `DEMO_FORM.errors` explican cómo corregir.

### Robusto
- [ ] **4.1.2 Nombre, función, valor** — falla: `role="progressbar"` sin nombre accesible en los mockups (A-03).
- [x] 4.1.3 Mensajes de estado — `role="status"` en éxito, `role="alert"` en error. Pendiente `aria-busy` en el envío (A-09).

---

## 7. Checklist de rendimiento

- [ ] **LCP no depende del JS** — falla: el `h1` sale con `opacity:0` desde el servidor (P-01).
- [ ] **CLS < 0.1** — riesgo: el navbar encoge 16 px al hacer scroll (P-03).
- [x] Fuentes con `next/font` + `display: swap` + auto-host + preload (`layout.tsx:6-17`).
- [x] Sin imágenes de mapa de bits → sin CLS de imagen ni peticiones extra.
- [x] Sin scripts de terceros ni etiquetas de analítica cargadas por la landing (`lib/analytics.ts`).
- [x] Animaciones solo sobre `transform`/`opacity`… **excepto** la altura del acordeón FAQ (P-06) y la altura del navbar (P-03).
- [x] Listeners de scroll `passive: true` (`navbar.tsx:21`, `whatsapp-button.tsx:23`).
- [x] `lucide-react` con imports nombrados → tree-shaking correcto (P-05).
- [ ] **`"use client"` solo donde es imprescindible** — falla: `pricing-section`, `final-cta`, `footer` son cliente solo por `track()` (P-04); los 7 mockups + `demo-data` se arrastran al cliente desde `product-demo`/`hero` (P-02).
- [x] `compress`, `poweredByHeader: false` y headers de seguridad (`next.config.ts`).
- [x] SEO: metadata + canonical + OG/Twitter + `sitemap.ts` + `robots.ts` + JSON-LD (`lib/seo.ts`).

**Componentes cliente actuales (10):** `navbar`, `hero`, `product-demo`, `faq-section`, `demo-form`, `pricing-section`, `final-cta`, `footer`, `whatsapp-button`, `ui/reveal`.
**Imprescindibles (5):** `navbar` (estado del menú/scroll), `product-demo` (tabs), `faq-section` (acordeón), `demo-form` (formulario), `whatsapp-button` (scroll) — más `ui/reveal` como envoltorio genérico.
**Reconvertibles a servidor (3):** `pricing-section`, `final-cta`, `footer` (P-04). `hero` puede quedarse como cliente pero **sin** importar el mockup (P-02).
