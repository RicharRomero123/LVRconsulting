# Fase 6 — Auditoría CRO de cierre (Tesela)

> Documento del **CRO Auditor**. Contrasta el código real (`app/page.tsx`, `lib/content.ts`, `lib/constants.ts`, `lib/analytics.ts` y los componentes de conversión) contra `prompt.txt` §7, §10, §13, §22 y `docs/01-estrategia.md` §4 y §8, y `docs/03-ux.md` §3, §4, §6, §7.
>
> Reglas duras respetadas en todas las recomendaciones: **no se propone urgencia falsa, ni contadores, ni cupos, ni descuentos, ni prueba gratuita, ni garantía, ni precio inventado.** Todas las correcciones de copy que se proponen abajo son afirmaciones que el producto ya sostiene en otra parte de la landing o son afirmaciones de proceso comercial (no de producto).

---

## 1. Checklist de conversión

### 1.1 Prueba de los 5 segundos (hero)

- [x] **Qué es** — se entiende, pero **no está en el H1**: la categoría ("plataforma / software") vive en el badge del eyebrow y recién en la 3.ª línea de la subheadline. Ver H-02.
- [x] **Para quién es** — sí: *"empresas de asesoría académica"* (eyebrow) y *"negocios que gestionan proyectos de tesis"* (subheadline).
- [x] **Qué problema resuelve** — sí: *"Sabes qué está atrasado, qué espera revisión y qué falta cobrar sin preguntarle a nadie."*
- [ ] **Qué hago ahora** — **falla en móvil**: los dos CTA quedan bajo el pliegue en 360–375 px. Ver H-01.
- [ ] El H1 nombra la categoría de producto sin depender del badge.

### 1.2 Visibilidad y continuidad del CTA

- [x] Navbar sticky con CTA visible en **desktop**.
- [ ] Navbar con CTA visible en **móvil** → **el CTA está dentro del menú hamburguesa** (`navbar.tsx:131-151`). Contradice `docs/03-ux.md` §5 ("el CTA vive fuera del menú"). **Crítico.**
- [ ] CTA principal del hero visible sin scroll en 360 px.
- [ ] Ninguna sección a más de una sección de scroll de un CTA → **falso**: entre el hero y `#precio` hay **9 secciones sin ningún CTA** (problema, solución, cómo funciona, módulos, demo interactiva, roles, antes/después, beneficios, seguridad).
- [ ] La demostración interactiva (pico de convencimiento) termina en un CTA → **no existe** (`product-demo.tsx` no tiene ningún botón). **Crítico.**
- [ ] "Cómo funciona" cierra con el enlace `Ver el flujo en el producto` → **no existe**.
- [x] Todos los CTA tienen destino real (no hay `href="#"`).
- [ ] El botón flotante de WhatsApp **no tapa** el formulario, el CTA final ni el footer → **falso**: `whatsapp-button.tsx` solo se oculta por `scrollY <= 600`; nunca se retira sobre `#solicitar-demo` ni sobre el footer.
- [x] El botón flotante no se renderiza si no hay `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- [ ] "Iniciar sesión" no compite con el CTA ni queda sin destino real → cae a `#demo` cuando no hay `NEXT_PUBLIC_APP_LOGIN_URL` (`constants.ts:40`): manda a un cliente existente al tour del producto.

### 1.3 Fricción del formulario

- [x] 7 campos exactos, ninguno más (§4.1 de UX).
- [x] Labels reales, `aria-invalid`, `aria-describedby`, foco al primer error, `role="status"` en el éxito.
- [x] Honeypot silencioso; el envío no se bloquea por formulario inválido.
- [ ] **6 de 7 campos son obligatorios.** `correo` y `whatsapp` piden **dos canales de contacto a la vez** para una promesa que solo necesita uno.
- [ ] `dificultad` (select de 7 opciones, obligatorio) es el último muro antes del envío.
- [ ] Los dos selects son `<select>` nativos: 3 toques en móvil cada uno.
- [ ] No hay persistencia en `sessionStorage` (§4.4 de UX): un scroll accidental o una recarga borran los 6 campos.
- [ ] No hay evento `demo_form_field_error` → no se puede saber **qué campo** rompe el envío.

### 1.4 Objeciones (contraste contra `docs/01-estrategia.md` §4)

| # | Objeción | ¿Respondida antes del CTA? | Dónde |
|---|---|---|---|
| 1 | "Ya tengo WhatsApp, Excel y Drive" | Sí | Problema + Antes/Después |
| 2 | **"Es muy caro"** | **Parcial** | Precio dice "todo incluido" pero **el precio no existe** y no se explica por qué. Ver H-04. |
| 3 | "No tengo tiempo de implementar" | Parcial | Solo en microcopy de precio y FAQ 13 (después del precio) |
| 4 | **"Mi equipo no va a usarlo"** | **No** | No hay FAQ ni copy que lo aborde |
| 5 | "¿Están seguros mis datos?" | Sí | Sección Seguridad + FAQ 12 |
| 6 | "¿Esto hace tesis?" | Sí | FAQ 10 + footer |
| 7 | **"Ya abandoné Trello/Notion"** | **Parcial** | Una línea en Solución; sin FAQ |
| 8 | "¿Y si el cliente no lo usa?" | Sí | Roles + Portal + FAQ 3 |
| 9 | **"¿Si dejo de pagar pierdo mi información?"** | **No** | Sin respuesta en ninguna parte |
| 10 | **"Es nuevo, no lo usa nadie"** | **No** | La landing no tiene prueba social **ni** la honestidad que la estrategia propone como sustituto |
| 11 | **"No quiero mudar mis contratos y pagos"** | **No** | Sin respuesta |
| 12 | "¿Funciona en celular?" | Sí | FAQ 11 |

**5 objeciones sin respuesta (4, 9, 10, 11) o con respuesta insuficiente (2, 7)** antes del punto de decisión.

### 1.5 Consistencia del mensaje

- [x] Hero ↔ CTA final ↔ metadata: mismo Mensaje 1 ("desde un solo lugar").
- [x] Formulario ↔ promesa del CTA: *"un caso similar al de tu negocio"* aparece en `FINAL_CTA.microcopy`, en la lista del `demo-form` y en la FAQ 14. Coherente.
- [ ] **Etiqueta del CTA inconsistente**: `Solicitar demostración` (navbar, precio, botón del form) vs. `Solicitar una demostración` (hero, CTA final). Ruido menor pero medible en tests.
- [ ] **Mensaje de WhatsApp genérico en 5 de 6 orígenes**: solo `pricing-section.tsx` precarga un mensaje contextual. El botón flotante, la FAQ, el CTA final, el footer y el éxito del formulario envían todos el mismo texto → el vendedor no sabe de dónde viene el lead ni qué estaba mirando.
- [x] El mensaje base coincide literalmente con `prompt.txt` §10 y `docs/01-estrategia.md` §8.2.

### 1.6 Los tres caminos de conversión

| Camino | Estado |
|---|---|
| **Demo (principal)** | Presente en navbar (desktop), hero, precio, CTA final, FAQ (fallback), footer. **Ausente en la sección de demo interactiva**, que es el pico de intención. |
| **WhatsApp (secundaria)** | Presente y bien gateado por `WHATSAPP_ENABLED`. Falla en no ocultarse sobre el formulario. |
| **Tour interactivo (baja fricción)** | Presente y bien construido, pero es **un callejón sin salida**: se ve, se convence, y no hay dónde hacer clic. |

### 1.7 Analítica (`lib/analytics.ts`)

- [x] Los 11 eventos de `prompt.txt` §10 están implementados.
- [x] Ningún evento transporta PII.
- [x] La capa no carga scripts de terceros por sí sola.
- [ ] **Bug de medición**: en `final-cta.tsx:57-58` el botón de WhatsApp dispara **también** `final_cta_clicked`. El CTA primario del cierre queda inflado y la tasa demo→formulario es inmedible. **Debe eliminarse.**
- [ ] Sin `scroll_depth` → **no se pueden medir las hipótesis A/B de abandono** (H-04 lo necesita).
- [ ] Sin `demo_form_failed` ni `demo_form_field_error` → los abandonos del formulario son invisibles.
- [ ] Sin `demo_section_cta_clicked` (no existe el CTA que lo dispararía).
- [ ] Desalineación de nombres con `docs/03-ux.md` §7: el doc dice `pricing_price_inquiry_clicked`, el código usa `pricing_price_requested`. Ganan los nombres del código; hay que corregir el doc.

---

## 2. Hallazgos priorizados

### CRÍTICO

**H-01 · En móvil no hay ningún CTA de demo visible durante ~80 % de la página.**
Dos fallos que se suman:
1. El CTA del navbar vive dentro del menú hamburguesa (`navbar.tsx:131-151`), así que en móvil **el navbar sticky no tiene CTA**.
2. Los CTA del hero caen bajo el pliegue en 360–375 px: navbar (80 px) + `pt-12` + badge + H1 de 4 líneas + subheadline de 6–7 líneas + gaps ≈ 660 px antes del primer botón, contra ~560–640 px de viewport útil.
Resultado: entre el hero y `#precio` el usuario móvil no ve **ni un solo** botón de conversión, solo el flotante de WhatsApp. Rompe `prompt.txt` §13 y §22.

**H-02 · La demostración interactiva no tiene CTA.**
`product-demo.tsx` es el activo de confianza que reemplaza a los testimonios (`docs/01-estrategia.md` §8.3) y el destino del CTA secundario del hero. El visitante recorre 7 pantallas, se convence, y la sección termina en un párrafo. `docs/03-ux.md` §3 especifica aquí un CTA primario `Solicitar una demostración con mi caso`. No está implementado.

**H-03 · El botón flotante de WhatsApp se queda encima del formulario y del footer.**
`whatsapp-button.tsx:21` solo evalúa `scrollY > 600`. No se oculta al entrar `#solicitar-demo` en viewport (lo exige `docs/03-ux.md` §3 y §6, y `prompt.txt` §13). En móvil, un botón de 56 px fijo en `bottom-5 right-5` se superpone al botón de envío y al texto de privacidad del formulario — es decir, **tapa el CTA principal justo en el momento del envío** y ofrece una salida competidora en el paso más caro del embudo.

### MEDIO

**H-04 · La objeción de precio no está mitigada; solo está aplazada.**
El precio hoy es `PRECIO_DISPONIBLE === false` → la tarjeta muestra *"Solicita el precio de lanzamiento"*. El problema no es la ausencia de cifra (es una regla dura del proyecto), sino que **no se explica por qué no está y cómo se obtiene**. El lector de LatAm interpreta "precio oculto" como "venta enterprise, me van a perseguir, va a ser caro". Se mitiga sin inventar cifras: (a) diciendo por qué no hay número todavía, (b) prometiendo que el precio se entrega **en la misma conversación de WhatsApp, sin agendar reunión**, y (c) reforzando lo que ya es verdad ("una sola suscripción, sin módulos aparte, sin pago anual"). Nada de eso inventa un número ni una promesa comercial nueva.

**H-05 · Cuatro objeciones de la estrategia no aparecen en el copy: 4, 9, 10 y 11.**
La más cara es la **10** ("es nuevo, no lo usa nadie"), porque la landing renunció deliberadamente a la prueba social pero **no aplicó el sustituto que la propia estrategia definió** (§8.5.4: honestidad como argumento). Hoy el visitante detecta la ausencia de clientes y nadie la nombra. La **9** ("¿si dejo de pagar pierdo mi información?") queda pendiente de confirmar la política de exportación (nota interna de la estrategia); si no está confirmada, **no debe redactarse**.

**H-06 · El formulario pide 6 campos obligatorios; dos son evitables sin perder calificación.**
- `correo` (obligatorio) duplica el canal de contacto: el ICP compra por WhatsApp y la promesa del microcopy y de la pantalla de éxito ya es *"te escribimos por WhatsApp **o** correo"*. Bajarlo a opcional no reduce la contactabilidad ni la calificación del lead.
- `dificultad` (select de 7 opciones, obligatorio) es el último muro antes del botón. Es el campo que más personaliza la demo, pero también el que más cuesta. Como **opcional visible** sigue rellenándose por los leads de alta intención (que son los que importan) y deja de bloquear a los demás.
- `cantidadClientes` **debe seguir obligatorio**: es el único campo que califica contra el ICP (3–60 tesistas) y cuesta un solo toque.
Resultado: de 6 obligatorios a 4 (nombre, empresa, WhatsApp, cantidad de tesistas), sin perder ni un dato de calificación.

**H-07 · La subheadline del hero es un párrafo, no una subheadline.**
246 caracteres, dos frases. En 360 px son 6–7 líneas que empujan los CTA fuera del pliegue (causa directa de H-01) y compiten con el H1 en la prueba de los 5 segundos.

### MENOR

**H-08 · El H1 no nombra la categoría.** *"Administra cada cliente, tesis, entrega y pago desde un solo lugar"* puede leerse como un servicio de asesoría, no como un software. La categoría está delegada al badge del eyebrow. El eyebrow actual (*"Gestión especializada para empresas de asesoría académica"*) además **no coincide con la keyword del anuncio ni con el meta title** ("Software de gestión para empresas de asesoría de tesis"), lo que rompe el *message match* anuncio → landing.

**H-09 · Etiqueta del CTA inconsistente**: `Solicitar demostración` vs. `Solicitar una demostración` según la sección.

**H-10 · El mensaje precargado de WhatsApp es el mismo en 5 de 6 orígenes.** Se pierde el contexto del lead (¿venía del precio?, ¿de una FAQ?, ¿del formulario fallido?).

**H-11 · `final_cta_clicked` se dispara también al pulsar WhatsApp** (`final-cta.tsx:58`). Contamina la métrica primaria de la conversión principal.

**H-12 · "Iniciar sesión" cae a `#demo` cuando no hay `NEXT_PUBLIC_APP_LOGIN_URL`.** `docs/03-ux.md` §1 dice que si la variable no existe, **el enlace no se renderiza**. Hoy manda a un cliente existente al tour del producto, y ocupa espacio al lado del CTA en el navbar.

**H-13 · Sin `scroll_depth`, `demo_form_failed` ni `demo_form_field_error`.** Sin ellos, tres de las hipótesis A/B de abajo no se pueden medir.

**H-14 · El formulario no persiste en `sessionStorage`** (previsto en `docs/03-ux.md` §4.4). Una recarga borra 6 campos.

---

## 3. Hipótesis de prueba A/B priorizadas (ICE)

ICE = promedio de Impacto / Confianza / Facilidad (1–10). Ordenadas de mayor a menor.

### A/B-1 — CTA de demo permanente en móvil · ICE 8.7 (I 9 · C 9 · F 8)
**Hipótesis:** si el CTA "Solicitar demostración" es visible en el navbar móvil (fuera del hamburguesa) durante todo el scroll, la tasa de solicitudes en móvil sube, porque hoy el usuario móvil pasa 9 secciones sin ninguna vía de conversión visible.
- **Variante A (control):** actual (CTA dentro del menú).
- **Variante B:** botón compacto `Demo` (≥ 44 px) a la izquierda del hamburguesa, siempre visible.
- **Métrica primaria:** `demo_form_submitted` / sesiones móviles.
- **Secundarias:** `navbar_demo_clicked` (móvil), `scroll_depth` 75 %.
- **Guardarraíl:** que no caiga `whatsapp_clicked`.

### A/B-2 — CTA al cierre de la demostración interactiva · ICE 8.3 (I 8 · C 8 · F 9)
**Hipótesis:** añadir un CTA primario al final del tour convierte el pico de convencimiento en solicitudes; hoy la sección es un callejón sin salida.
- **Variante B:** bloque de cierre bajo las pestañas con `Solicitar una demostración con mi caso` (→ `#solicitar-demo`) + microcopy *"Te mostramos este mismo flujo, pero con los proyectos y las etapas de tu negocio."*, disparando `demo_section_cta_clicked`.
- **Métrica primaria:** `demo_form_submitted` entre los usuarios que dispararon ≥ 2 `product_tab_viewed`.
- **Secundaria:** `demo_section_cta_clicked` / vistas de la sección.

### A/B-3 — Transparencia sobre el precio ausente · ICE 7.7 (I 7 · C 7 · F 9)
**Hipótesis:** el abandono en `#precio` no lo causa la falta de cifra, sino la sospecha de "venta enterprise". Explicar por qué no hay número y prometer que se entrega **en el chat, sin agendar reunión**, reduce el abandono en esa sección.
- **Variante B:** añadir bajo la tarjeta de precio un bloque de 3 líneas (texto exacto en §4, C-04) + una FAQ nueva ("¿Por qué no muestran el precio?"). Sin cifras, sin descuentos, sin urgencia.
- **Métrica primaria:** conversión total (`demo_form_submitted` + `whatsapp_clicked`) de las sesiones que vieron `#precio`.
- **Secundarias:** `pricing_price_requested`, `scroll_depth` 75 % (abandono tras el precio).

### A/B-4 — Correo opcional (6 → 5 obligatorios) · ICE 7.3 (I 7 · C 6 · F 9)
**Hipótesis:** pedir dos canales de contacto obligatorios a un ICP que compra por WhatsApp cuesta envíos sin mejorar la calificación.
- **Variante B:** `correo` opcional (label "Correo electrónico (opcional)").
- **Métrica primaria:** tasa de finalización = `demo_form_submitted` / `demo_form_started`.
- **Guardarraíl:** % de leads con al menos un canal válido (siempre 100 %: WhatsApp sigue obligatorio) y calidad del lead medida en la demo.

### A/B-5 — Hero compacto en móvil · ICE 7.3 (I 7 · C 7 · F 8)
**Hipótesis:** con una subheadline de 2 líneas los dos CTA entran sobre el pliegue en 360 px, y el CTR del hero móvil sube.
- **Variante B:** subheadline corta (texto exacto en §4, C-03) + `pt-8` en móvil; la segunda frase pasa a la microcopy bajo los botones.
- **Métrica primaria:** (`hero_demo_clicked` + `hero_product_tour_clicked`) / sesiones móviles.
- **Secundaria:** `scroll_depth` 50 %.

### A/B-6 — Message match del eyebrow · ICE 7.0 (I 6 · C 6 · F 9)
**Hipótesis:** alinear el eyebrow con la keyword del anuncio y del meta title ("Software de gestión para empresas de asesoría de tesis") reduce el rebote del tráfico de búsqueda pagada, porque el visitante ve en la landing la misma frase que hizo clic.
- **Variante A:** "Gestión especializada para empresas de asesoría académica".
- **Variante B:** "Software de gestión para empresas de asesoría de tesis".
- **Métrica primaria:** `scroll_depth` 50 % / sesiones de campaña (proxy de rebote).
- **Secundaria:** CTR del CTA del hero.

### A/B-7 — Selects como chips + `dificultad` opcional · ICE 5.7 (I 5 · C 6 · F 6)
**Hipótesis:** sustituir los dos `<select>` nativos (3 toques cada uno) por grupos de botones-chip de una sola pulsación, y hacer `dificultad` opcional, sube la finalización sin perder la personalización de la demo (los leads de alta intención responden igual).
- **Métrica primaria:** tasa de finalización del formulario.
- **Secundarias:** `demo_form_field_error` por campo; **% de envíos que traen `dificultad` rellenada** (si cae por debajo del 60 %, revertir el "opcional" y quedarse solo con los chips).

---

## 4. Correcciones concretas (texto final)

> Se listan aquí para que el orquestador las aplique. **Este documento no toca código.**

**C-01 · `components/landing/navbar.tsx`** — Sacar el CTA del menú móvil: botón compacto `Demo` (≥ 44 px) entre el logo y el hamburguesa, siempre visible. Mantener también el CTA a ancho completo dentro del panel.

**C-02 · `components/landing/product-demo.tsx`** — Bloque de cierre tras el `tabpanel`:
- Título: `¿Así se vería tu operación?`
- Texto: `Te mostramos este mismo flujo, pero con los proyectos, las etapas y las cuotas de tu propio negocio.`
- Botón primario: `Solicitar una demostración con mi caso` → `#solicitar-demo`, evento `demo_section_cta_clicked`.

**C-03 · `lib/content.ts` → `HERO`** — Subheadline corta y microcopy que absorbe la segunda frase:
- `subheadline`: `Centraliza contratos, hitos, documentos, reuniones y cobros en una plataforma creada para negocios que gestionan proyectos de tesis.`
- `microcopy`: `Sabes qué está atrasado, qué espera revisión y qué falta cobrar sin preguntarle a nadie.`
- (Opcional, A/B-6) `eyebrow`: `Software de gestión para empresas de asesoría de tesis`

**C-04 · `lib/content.ts` → `PRICING.plan`** — Reemplazar `note` por un texto que explique la ausencia de cifra sin inventar ninguna:
> `Estamos fijando el precio de lanzamiento junto a las primeras asesorías que entran a la plataforma. Te lo damos por WhatsApp en la misma conversación: no hace falta agendar una reunión para conocerlo.`

Y mantener debajo la línea que ya existe: *"Un solo plan mensual. Sin módulos que se cobran aparte y sin pago anual."*

**C-05 · `lib/content.ts` → `FAQ.items`** — Añadir 3 preguntas (objeciones 2, 4, 10 de la estrategia):
1. **`¿Por qué no muestran el precio en la página?`** → `Porque estamos definiendo el precio de lanzamiento con las primeras asesorías que entran a la plataforma, y preferimos decírtelo con tu caso delante en lugar de publicar una cifra que cambiará. Escríbenos por WhatsApp y te lo damos en la misma conversación, sin agendar nada. Lo que sí está definido: es una sola suscripción mensual, con toda la plataforma incluida, sin módulos aparte y sin pago anual.`
2. **`¿Y si mi equipo no lo usa? Están acostumbrados a WhatsApp.`** → `La plataforma usa el vocabulario que tu equipo ya maneja: tesista, proyecto, hito, entregable, observación, cuota. Cada asesor entra y ve solo sus proyectos y sus pendientes del día. No dejas de usar WhatsApp: dejas de depender de él para recordar quién entregó qué y quién debe cuánto.`
3. **`Es un producto nuevo. ¿Quién lo está usando?`** → `Somos un producto nuevo y no vamos a inventar clientes ni testimonios que no tenemos. Lo que sí podemos hacer es mostrarte la plataforma completa funcionando con un caso igual al de tu negocio, para que juzgues por el producto y no por una lista de logotipos.`

**C-06 · `lib/content.ts` → `DEMO_FORM.fields`** — `correo`: `requerido: false`, label `Correo electrónico (opcional)`. (A/B-7, si se aprueba: `dificultad` a `requerido: false` con label `¿Cuál es tu principal dificultad hoy? (opcional)` y ayuda `Nos permite preparar la demostración con tu caso.`)

**C-07 · `components/landing/whatsapp-button.tsx`** — `IntersectionObserver` sobre `#solicitar-demo` y el `<footer>`: mientras cualquiera de los dos esté en viewport, el botón se oculta. Ocultarlo también con el menú móvil abierto.

**C-08 · `components/landing/final-cta.tsx:58`** — Eliminar `track("final_cta_clicked", { via: "whatsapp" })`. El clic en WhatsApp ya dispara `whatsapp_clicked`; duplicarlo como CTA primario inutiliza la métrica.

**C-09 · `lib/content.ts`** — Unificar la etiqueta del CTA primario en **`Solicitar una demostración`** en navbar, hero, precio, CTA final y botón del formulario.

**C-10 · `lib/analytics.ts`** — Añadir al union type: `demo_section_cta_clicked`, `demo_form_failed`, `demo_form_field_error`, `scroll_depth`. Sin ellos no se pueden medir A/B-1, A/B-3, A/B-5 ni A/B-7.

**C-11 · `lib/constants.ts` + `navbar.tsx`/`footer.tsx`** — Si `NEXT_PUBLIC_APP_LOGIN_URL` no está definida, **no renderizar** "Iniciar sesión" (hoy cae a `#demo`).

**C-12 · `lib/constants.ts`** — `whatsappHref(message)` por origen. Textos:
- Flotante / genérico (sin cambios): `Hola, deseo conocer la plataforma para gestionar mi negocio de asesoría de tesis.`
- FAQ: `Hola, tengo una duda sobre Tesela para mi negocio de asesoría de tesis.`
- CTA final: `Hola, quiero ver una demostración de Tesela para mi negocio de asesoría de tesis.`
- Error del formulario: `Hola, intenté enviar el formulario de demostración y no pudo completarse. Quiero coordinar la demostración por aquí.`

**C-13 · `docs/03-ux.md` §7** — Corregir `pricing_price_inquiry_clicked` → `pricing_price_requested` (el código es la fuente de verdad).

---

## 5. Objeción 9 — pendiente de decisión comercial, NO redactar todavía

`docs/01-estrategia.md` §4 objeción 9 ("¿Qué pasa si dejo de pagar? ¿Pierdo mi información?") lleva una nota interna: *"confirmar política de exportación antes de publicar esta redacción"*. **Mientras no esté confirmada por el negocio, no puede escribirse en la landing**: sería una promesa no verificada, exactamente lo que prohíben `prompt.txt` §7.6 y §20. Queda como bloqueante de producto, no como hallazgo de copy.
