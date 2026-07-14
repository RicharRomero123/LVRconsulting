# Fase 1 — Estrategia de Producto y Marketing

**Documento base para el copywriter, el brand strategist y el equipo de UX.**
Todo lo que está aquí es la fuente de verdad del mensaje. Nada de lo escrito aquí puede contradecirse en la landing.

---

## 0. Reglas duras que atraviesan todo el documento

Estas reglas mandan sobre cualquier idea creativa posterior:

1. **La plataforma NO hace tesis.** No redacta, no corrige contenido académico, no garantiza aprobación, sustentación ni titulación. Gestiona el negocio que presta el servicio.
2. **No se inventan clientes, testimonios, cifras, porcentajes de mejora, premios, logotipos, certificaciones ni integraciones.** Donde falte prueba social, se usan bloques marcados como espacio reservado.
3. **Un solo plan de suscripción mensual.** Sin plan gratuito, sin plan pro, sin plan enterprise, sin precio anual.
4. **El precio es una variable**, nunca un número inventado: `S/ [PRECIO_MENSUAL] al mes`.
5. **Cero tecnicismos.** Nada de multitenant, API, JWT, endpoints, hashes, entidades, base64. La seguridad se explica en lenguaje humano.
6. **No prometer prueba gratuita, garantía de devolución ni implementación sin costo** mientras no estén confirmadas comercialmente.

---

## 1. Resumen del producto

### Qué es

Una plataforma en la nube que centraliza la **operación completa** de un negocio que vende asesoría, acompañamiento o gestión de proyectos de tesis.

Desde un solo lugar el negocio administra:

- **Clientes** (tesistas) con su expediente: datos personales, universidad, carrera, programa, historial.
- **Proyectos** de tesis con estado, avance y línea de tiempo.
- **Contratos**: plantillas, generación en PDF, alcance, monto, condiciones y aceptación.
- **Hitos**: etapas con fechas, entregables asociados y condiciones de pago.
- **Entregables**: documentos con versiones que no se sobrescriben, observaciones, correcciones y aprobaciones.
- **Reuniones**: agenda, participantes, acuerdos, actas y recordatorios.
- **Cuotas y pagos**: cobros por hito, cuotas parciales, comprobantes, validación y estado de cuenta.
- **Portal del cliente**: el tesista entra y ve su avance, sus documentos, sus fechas y sus pagos.
- **Reportes, roles e historial de acciones**: quién hizo qué, cuándo y sobre qué.

### Qué NO es

| No es | Por qué importa aclararlo |
|---|---|
| Un servicio que redacta o "hace" la tesis | Riesgo reputacional y ético. La landing debe decirlo explícitamente en las FAQ. |
| Una promesa de aprobación o titulación | El resultado académico depende del tesista y de la universidad. |
| Un ERP contable | El comprador no quiere un sistema pesado ni un contador para usarlo. |
| Un gestor de tareas genérico (Trello, Asana, Notion) | El producto está construido con el vocabulario del negocio: tesista, hito, entregable, sustentación, cuota. |
| Un aula virtual o LMS | No es un sistema universitario, no gestiona cursos ni notas. |
| Una herramienta para estudiantes | El cliente que paga es el **negocio**, no el tesista. El tesista es el usuario invitado. |

### Frase de una línea (uso interno)

> Es el sistema donde una asesoría de tesis gestiona a sus clientes, sus proyectos, sus entregas, sus reuniones y su dinero — sin WhatsApp, Excel y Drive sueltos.

---

## 2. ICP — Perfil del Cliente Ideal

### 2.1 Segmento primario

**Empresa o consultora de asesoría de tesis en Perú y LATAM con entre 3 y 60 tesistas activos y un equipo de 2 a 12 personas.**

| Dimensión | Descripción |
|---|---|
| **Tipo de organización** | Empresa formal de asesoría académica, consultora metodológica, centro de asesoría de investigación. |
| **Tamaño** | 2 a 12 personas: un dueño/coordinador, 1–8 asesores metodológicos o estadísticos, 1 administrativo/comercial. |
| **Volumen** | 3–60 proyectos activos en paralelo. Es el punto donde la memoria y el WhatsApp ya no alcanzan. |
| **Ticket de su servicio** | Servicios de varios meses cobrados por etapas o cuotas (típicamente 3 a 10 meses de acompañamiento). |
| **Geografía** | Perú (Lima, Arequipa, Trujillo, Cusco, Chiclayo), Ecuador, Bolivia, Colombia, México, Chile. |
| **Herramientas actuales** | WhatsApp (canal principal), Excel/Sheets, Google Drive, Gmail, Google Calendar, cuadernos. |
| **Nivel técnico** | Bajo o medio. Usan software de consumo, no de empresa. No hay área de sistemas. |
| **Quién decide** | El dueño o el coordinador de operaciones. Decisión rápida (1–3 conversaciones), sin comité de compras. |
| **Quién usa a diario** | Coordinador, asesores y administrativo. |
| **Cómo compra** | Le escribe por WhatsApp, pide ver el sistema, quiere que le muestren su propio caso. No lee documentación técnica. |
| **Presupuesto mental** | Compara contra "lo que me cuesta el desorden" y contra una suscripción de software conocida. Sensible al precio pero no barato: paga si ve control. |

**Disparador de compra (trigger):** creció el número de tesistas, se le perdió un documento, un cliente reclamó, se le pasó una fecha de sustentación, o contrató a su primer asesor y descubrió que nadie más entiende cómo va cada proyecto.

### 2.2 Segmentos secundarios

**S1 — Asesor independiente en crecimiento (10–25 tesistas).**
Un profesional que empezó solo, ya no da abasto y quiere verse profesional frente a sus clientes. Compra por **imagen + orden**, no por reportes. Es el segmento de entrada más numeroso y el de conversión más rápida por WhatsApp.

**S2 — Consultora académica multiservicio.**
Además de tesis hace artículos científicos, proyectos de investigación, capacitaciones. Compra por **estandarización y trazabilidad del equipo**. Le importa que la información no dependa de una persona.

**S3 — Coordinación académica interna (universidad, escuela de posgrado, centro de investigación).**
Coordina docentes asesores y estudiantes tesistas. Compra por **seguimiento y control del avance**. Ciclo de venta más largo, decisión con más firmas. No es el foco de la landing pero debe sentirse incluido en la sección "Para quién es".

**S4 — Equipos de asesoría estadística / metodológica que trabajan como proveedores de otras asesorías.**
Compra por **gestión de entregables y versiones**.

### 2.3 Anti-ICP (a quién NO le hablamos)

- Estudiantes buscando quién les haga la tesis.
- Negocios que venden tesis hechas o plagio.
- Empresas de 100+ personas que necesitan integraciones y ERP.
- Quien busca una herramienta gratuita.

---

## 3. Dolores operativos — redactados como los dice el cliente

Estos son los 10 dolores. **El copywriter debe usar esta voz, casi literal, en la sección de Problema.**

1. **"Tengo la información de mis tesistas repartida en veinte chats de WhatsApp."**
   Cada cliente es una conversación distinta. Para saber cómo va un proyecto tengo que subir y bajar por el chat leyendo mensajes de hace tres semanas.

2. **"No sé en qué va realmente cada proyecto sin preguntarle al asesor."**
   Si alguien me pregunta cuántos proyectos están atrasados hoy, no lo puedo responder. Tendría que escribirle a cada asesor uno por uno.

3. **"Se me pasan fechas y me entero cuando el cliente reclama."**
   La entrega del marco teórico, la reunión con el asesor, la fecha límite que puso la universidad. Todo depende de que alguien se acuerde.

4. **"Se me perdieron correcciones porque alguien reemplazó el archivo."**
   El asesor subió el documento corregido encima del anterior y perdimos las observaciones. Ahora tenemos 'Tesis_final_v3_ULTIMA_ok.docx' y nadie sabe cuál es la buena.

5. **"No sé con exactitud quién me debe y cuánto."**
   Tengo un Excel de pagos que actualizo cuando me acuerdo. Los comprobantes me llegan por WhatsApp como foto y se pierden entre los mensajes.

6. **"Cobro por etapas pero no tengo cómo controlar que la etapa se cerró antes de cobrar."**
   El pago de la segunda cuota va contra la entrega del capítulo dos, pero el vínculo entre lo que se entregó y lo que se cobró vive en mi cabeza.

7. **"Paso el día respondiendo '¿cómo va mi tesis?' por WhatsApp."**
   El mismo cliente me escribe tres veces por semana para preguntar lo mismo, y yo tengo que ir a buscar la respuesta.

8. **"Las reuniones se hacen y los acuerdos se olvidan."**
   Quedamos en algo, nadie lo anota, y a la siguiente reunión discutimos otra vez lo mismo.

9. **"Si mi asesor principal se va, se lleva la mitad del negocio en la cabeza."**
   Toda la historia del cliente está en su WhatsApp personal y en su carpeta de Drive.

10. **"Quiero atender más tesistas, pero cada cliente nuevo me suma desorden."**
    Sé que si duplico los clientes, duplico los errores. Hoy mi límite no es la demanda, es que no puedo controlarlo.

**Bonus (usar en aversión a la pérdida):**
- Horas semanales buscando un archivo o un dato que ya existía.
- Reprocesos porque se trabajó sobre la versión equivocada.
- Un cliente insatisfecho que no recomienda.

---

## 4. Objeciones de compra + respuesta

El copywriter debe resolver **todas** estas objeciones en la landing (FAQ, microcopy, sección de seguridad, sección de precio). Ninguna respuesta puede inventar hechos.

| # | Objeción (como la piensa el comprador) | Respuesta comercial |
|---|---|---|
| **1** | "Ya tengo WhatsApp, Excel y Drive. Me funcionan." | Te funcionan hasta cierto número de clientes. El problema no es la herramienta, es que la información está en cuatro lugares que no se hablan entre sí. Aquí el cliente, su contrato, sus entregas, sus reuniones y sus pagos son el mismo registro. Y no dejas de usar WhatsApp: dejas de depender de él para recordar. |
| **2** | "Es muy caro para el tamaño de mi negocio." | Una sola suscripción mensual cubre toda la operación: clientes, contratos, hitos, entregables, reuniones, pagos, portal del cliente y reportes. No hay módulos que se cobran aparte. Solicita el precio de lanzamiento y compáralo con lo que hoy pierdes en reprocesos y cobros sin seguimiento. |
| **3** | "No tengo tiempo ni gente para implementar un sistema." | La implementación es guiada y acompañada: te ayudamos a cargar tus clientes y proyectos activos y a dejar armadas tus etapas y plantillas de contrato. No necesitas conocimientos técnicos ni contratar a nadie. |
| **4** | "Mi equipo no va a usarlo. Son de WhatsApp." | Por eso el sistema está armado con el vocabulario que tu equipo ya usa: tesista, proyecto, hito, entregable, observación, cuota. Cada persona entra y ve solamente lo que le toca hacer hoy. No es un software que hay que aprender, es la misma operación ordenada. |
| **5** | "¿Mis datos y los de mis clientes están seguros? ¿Quién puede verlos?" | Cada empresa accede únicamente a su propia información, y cada cliente solamente a sus propios proyectos. Los permisos dependen del rol de cada usuario. Los documentos conservan sus versiones y las acciones importantes quedan registradas en un historial. |
| **6** | "¿Esto hace tesis? No quiero que me asocien con eso." | No. La plataforma no redacta, no corrige contenido académico ni garantiza aprobación. Es una herramienta de gestión de tu negocio: organiza clientes, contratos, entregas, reuniones y cobros. Precisamente por eso te hace ver más profesional. |
| **7** | "Ya probé sistemas genéricos (Trello, Notion, Asana) y terminé abandonándolos." | Los sistemas genéricos te obligan a inventar tu propio modelo de trabajo. Aquí el modelo ya existe: proyecto de tesis dividido en hitos, con entregables versionados, observaciones y cuotas atadas a cada etapa. No hay que configurarlo desde cero. |
| **8** | "¿Y si el cliente se confunde o no lo usa?" | El cliente entra a un portal simple donde solo ve lo suyo: su avance, sus documentos visibles, sus próximas fechas y sus pagos. No tiene que aprender nada. Y cada consulta que resuelve solo es una consulta menos por WhatsApp para ti. |
| **9** | "¿Qué pasa si dejo de pagar? ¿Pierdo mi información?" | La información es tuya. Podemos entregarte tus datos y documentos si decides dejar la plataforma. *(Nota interna: confirmar política de exportación antes de publicar esta redacción.)* |
| **10** | "Es un producto nuevo, no conozco a nadie que lo use." | Es cierto que somos un producto nuevo y no vamos a inventar clientes que no tenemos. Lo que sí podemos hacer es mostrarte el sistema completo funcionando con un caso igual al tuyo, para que juzgues por el producto y no por una lista de logotipos. |
| **11** | "No quiero pasar mis contratos y pagos a un sistema que no conozco." | Empieza con lo que quieras. Puedes cargar solo tus proyectos activos y ver cómo funciona antes de mover contratos y cobros. Tú decides el ritmo. |
| **12** | "¿Funciona desde el celular? Yo trabajo en la calle." | Sí. Se usa desde el navegador del celular, la tablet o la computadora. No hay que instalar nada. |

---

## 5. Propuesta de valor

### 5.1 Propuesta de valor central

> **Administra clientes, proyectos de tesis, contratos, hitos, entregables, reuniones y pagos desde un solo lugar.**
> Deja de reconstruir el estado de cada tesis en chats, hojas de cálculo y carpetas sueltas.

Formulación larga para el hero/solución:

> Centraliza toda la operación de tu asesoría en una plataforma diseñada específicamente para negocios que gestionan proyectos de tesis: sabes qué proyectos están atrasados, qué entregables esperan revisión y qué pagos siguen pendientes — sin preguntarle a nadie.

### 5.2 Los 3 pilares de valor

**Pilar A — CONTROL: sabes en qué va todo, sin preguntar.**
Cada proyecto tiene etapas, fechas y responsable. Abres el sistema y ves qué requiere atención hoy: hitos vencidos, entregables por revisar, reuniones de la jornada, pagos por validar. El estado del negocio deja de vivir en la cabeza de tu equipo.

**Pilar B — ORDEN: cada documento, acuerdo y pago tiene un lugar.**
Los documentos conservan todas sus versiones y no se sobrescriben. Las observaciones quedan atadas al entregable que las originó. Los acuerdos de reunión quedan registrados. Cada pago está vinculado al proyecto y al hito que corresponde.

**Pilar C — CRECIMIENTO: atiendes más clientes sin multiplicar el desorden.**
Estandarizas cómo trabaja todo el equipo, reduces el tiempo administrativo por cliente y le das al tesista un portal donde consulta su avance solo. Tu límite deja de ser el control y vuelve a ser la demanda.

---

## 6. Posicionamiento

### Declaración de posicionamiento

> **Para** empresas, consultoras y asesores que gestionan proyectos de tesis y ya no pueden controlarlos con WhatsApp, Excel y Drive,
> **[Marca]** es **el sistema operativo de tu negocio de asesoría académica**:
> **que** centraliza clientes, contratos, hitos, entregables, reuniones y pagos en un solo lugar,
> **a diferencia de** los gestores de tareas genéricos y las hojas de cálculo,
> **porque** está construido con el vocabulario y el flujo real del negocio de la tesis — no hay que adaptarlo, ya piensa como tú.

### Frase de posicionamiento pública

> El sistema operativo para negocios de asesoría y gestión de tesis.

### Atributos que debe transmitir (y cómo se materializan)

| Atributo | Cómo se demuestra en la landing |
|---|---|
| Control | Mockup del dashboard con proyectos atrasados, próximos hitos, pagos por validar. |
| Orden | Sección de entregables con historial de versiones visible. |
| Profesionalismo | Portal del cliente y contratos en PDF. |
| Seguimiento | Calendario, recordatorios y línea de tiempo del proyecto. |
| Transparencia | Estado de cuenta del cliente e historial de acciones. |
| Confianza | Sección de seguridad en lenguaje humano, sin certificaciones inventadas. |
| Crecimiento | Sección "Antes y después" y beneficios de negocio. |
| Especialización | Repetir que está hecho para este negocio, no para cualquiera. |
| Tecnología accesible | "Sin conocimientos técnicos", implementación guiada. |

### Territorio que NO ocupamos

No parecer: sistema universitario anticuado · ERP contable · gestor de tareas genérico · página informal para estudiantes · servicio que promete aprobar tesis · producto oscuro y saturado.

### Diferenciación frente a alternativas reales

| Alternativa | Su punto débil que atacamos |
|---|---|
| WhatsApp + Excel + Drive | Información fragmentada, dependiente de la memoria, sin trazabilidad. |
| Trello / Asana / Notion | Genéricos: hay que inventar el modelo, no entienden "hito con cuota" ni "entregable con observaciones". |
| CRM comercial genérico | Piensa en ventas, no en proyectos largos con entregables versionados. |
| Sistema hecho a medida | Caro, lento, y luego nadie lo mantiene. |
| Nada / la cabeza del dueño | No escala y no se puede delegar. |

---

## 7. Jerarquía de mensajes

Orden de prioridad. **Mensaje 1 debe entenderse en 5 segundos, sin scroll.**

### Mensaje 1 (prioritario — hero, navbar, CTA final, metadata)

> **Administra cada cliente, tesis, entrega y pago desde un solo lugar.**

*Qué comunica:* qué es, para quién, qué problema resuelve.
*Dónde vive:* headline del hero, meta title, título del CTA final, mensaje del anuncio pagado (consistencia anuncio → landing → formulario).

### Mensaje 2 (problema → dolor reconocible — sección de problema y antes/después)

> **Cuando tu negocio crece, WhatsApp y Excel dejan de ser suficientes.**
> Documentos repartidos en chats, fechas que dependen de la memoria, pagos sin relación con el avance y clientes preguntando todos los días cómo va su tesis.

*Qué comunica:* "esta plataforma entiende exactamente cómo funciona mi negocio".
*Dónde vive:* sección de problema, comparativa desordenado/centralizado, aversión a la pérdida.

### Mensaje 3 (especialización + resultado — solución, módulos, roles)

> **No es un gestor de tareas genérico. Es una plataforma creada específicamente para empresas que gestionan proyectos de tesis.**
> Consulta en segundos qué proyectos están atrasados, qué entregables esperan revisión y qué pagos continúan pendientes.

*Qué comunica:* por qué esto y no otra cosa.
*Dónde vive:* sección de solución, los 7 pilares, demo interactiva, sección por roles.

### Mensajes de soporte (orden 4 a 7)

4. **Reducción de riesgo:** "Implementación guiada. Sin conocimientos técnicos. Te mostramos el flujo aplicado a un caso similar al tuyo."
5. **Confianza / seguridad:** "Cada empresa accede únicamente a su información. Cada cliente consulta solamente sus proyectos. Las acciones importantes quedan registradas."
6. **Simplicidad de decisión:** "Una sola suscripción mensual. Todo incluido."
7. **Límite ético (siempre presente, nunca escondido):** "La plataforma no realiza la tesis ni garantiza resultados académicos. Organiza y gestiona tu servicio de acompañamiento."

---

## 8. Estrategia de conversión

Tres caminos, siempre visibles, sin competir entre sí.

### 8.1 Conversión principal — Solicitar una demostración

**Por qué:** el comprador no compra software por una página; compra cuando ve **su propio caso** funcionando. La demo es donde se cierra.

- **CTA:** `Solicitar una demostración`
- **Ubicaciones:** navbar (sticky, siempre visible), hero, sección de precio, CTA final.
- **Formulario (7 campos, ninguno más):** Nombre · Empresa o nombre del negocio · WhatsApp · Correo · Cantidad aproximada de clientes · Principal dificultad · Mensaje opcional.
- **Por qué "cantidad de clientes" y "principal dificultad":** califican el lead y permiten personalizar la demo. Son los dos únicos campos "extra" justificados.
- **Microcopy de reducción de riesgo (bajo el botón):** *"Te mostraremos el flujo completo aplicado a un caso similar al de tu negocio."*
- **Mensaje de éxito:** confirmar recepción y decir el siguiente paso concreto (te escribimos por WhatsApp o correo para coordinar el horario).
- **Eventos:** `hero_demo_clicked`, `navbar_demo_clicked`, `pricing_demo_clicked`, `final_cta_clicked`, `demo_form_started`, `demo_form_submitted`.

### 8.2 Conversión secundaria — WhatsApp

**Por qué:** el ICP vive en WhatsApp. Para el asesor independiente (S1) es el canal natural y el de menor fricción psicológica: no es "un formulario", es "una conversación".

- **CTA:** `Hablar por WhatsApp`
- **Ubicaciones:** botón flotante persistente (que **no** tape contenido ni el CTA principal en móvil) + CTA secundario del bloque final.
- **Número:** variable `NEXT_PUBLIC_WHATSAPP_NUMBER`. Nunca hardcodeado.
- **Mensaje precargado:** *"Hola, deseo conocer la plataforma para gestionar mi negocio de asesoría de tesis."*
- **Evento:** `whatsapp_clicked`.

### 8.3 Conversión de baja fricción — Tour interactivo del producto

**Por qué:** la mayoría del tráfico no está listo para dar sus datos. El tour permite que se autoconvenza viendo el producto, y es lo que reemplaza a la prueba social que todavía no tenemos. **Es el mecanismo de confianza principal de esta landing.**

- **CTA:** `Ver cómo funciona`
- **Ubicaciones:** CTA secundario del hero (ancla a la sección de demostración interactiva).
- **Mecánica:** pestañas — Dashboard · Proyecto · Hitos · Entregables · Reuniones · Finanzas · Portal del cliente. Al cambiar de pestaña cambia el mockup, con datos de demostración realistas (nunca lorem ipsum).
- **Objetivo secundario:** que el visitante llegue al final del tour ya convencido y encuentre ahí un CTA de demo.
- **Eventos:** `hero_product_tour_clicked`, `product_tab_viewed` (con el nombre de la pestaña), `faq_opened`, `login_clicked`.

### 8.4 Recorrido de conversión previsto

```
Hero (Mensaje 1)
  → Barra de confianza (conceptos verificables, no logos)
  → Problema (Mensaje 2, dolor reconocible)
  → Solución (Mensaje 3, especialización)
  → Cómo funciona (7 pasos, educativo)
  → 7 pilares (función → beneficio)
  → Demo interactiva  ←── conversión de baja fricción
  → Roles (yo veo lo mío, mi cliente ve lo suyo)
  → Antes y después (visualización del resultado)
  → Beneficios de negocio
  → Seguridad (elimina la objeción 5)
  → Precio (un solo plan, precio como variable) ←── conversión principal
  → FAQ (elimina objeciones 6, 8, 12 y el límite ético)
  → CTA final ←── conversión principal + secundaria
```

### 8.5 Manejo de la ausencia de prueba social

No tenemos clientes que mostrar y **no los vamos a inventar**. La sustituimos con:

1. **Profundidad funcional visible** (demo interactiva con datos realistas).
2. **Barra de confianza con conceptos verificables**: "Diseñado para empresas de asesoría" · "Gestión completa por cliente" · "Accesos según cada usuario" · "Historial de cambios" · "Información separada por empresa".
3. **Bloques reservados y etiquetados**: `Espacio para testimonio verificado` · `Espacio para caso de éxito` · `Espacio para empresas piloto`.
4. **Honestidad como argumento** (ver objeción 10): decir que somos nuevos y ofrecer que juzguen por el producto.

---

## 9. Traducción función → beneficio (los 7 pilares)

**Regla para el copywriter:** en la landing manda la columna "Cómo se dice". La columna de funciones es solo el soporte de credibilidad y va como bullets pequeños.

### Pilar 1 — Clientes y proyectos
*Funciones:* expediente completo, datos académicos (universidad, carrera, programa), proyectos activos y pausados, estado del servicio, avance general, línea de tiempo.

> **Cómo se dice:** Conoce toda la relación con cada cliente sin buscar información en diferentes lugares.
> **Frase de refuerzo:** Abres el expediente y ves su universidad, su proyecto, en qué etapa va, qué entregó y qué debe — todo en la misma pantalla.
> **Dolor que resuelve:** 1, 2, 9.

### Pilar 2 — Contratos e hitos
*Funciones:* plantillas de contrato, generación en PDF, aceptación, etapas del proyecto, fechas, condiciones de inicio y cierre, reprogramaciones.

> **Cómo se dice:** Define desde el inicio qué se hará, cuándo se entregará y cuánto corresponde pagar.
> **Frase de refuerzo:** Divide cada proyecto en etapas claras, con su plazo, su entregable y su condición de pago. Si una fecha cambia, se reprograma y queda registrado.
> **Dolor que resuelve:** 3, 6, 10.

### Pilar 3 — Entregables y observaciones
*Funciones:* documentos, versiones, comentarios, correcciones, observaciones, aprobaciones, historial.

> **Cómo se dice:** Mantén las correcciones organizadas y evita reemplazar accidentalmente documentos anteriores.
> **Frase de refuerzo:** Conserva cada versión del documento. Las observaciones quedan atadas a la entrega que las originó, y nunca más aparece un "versión_final_v3_ok".
> **Dolor que resuelve:** 4, 8.

### Pilar 4 — Reuniones y calendario
*Funciones:* agenda, participantes, acuerdos, actas, recordatorios, próximas reuniones, fechas importantes.

> **Cómo se dice:** Conserva cada compromiso y evita que una fecha importante dependa de la memoria del equipo.
> **Frase de refuerzo:** Programa la sesión, registra los acuerdos y deja el recordatorio corriendo. Lo que se acordó queda escrito donde todos lo ven.
> **Dolor que resuelve:** 3, 8.

### Pilar 5 — Cuotas y pagos
*Funciones:* pagos por hito, cuotas parciales, adelantos opcionales, validación, comprobantes, constancias, estado de cuenta.

> **Cómo se dice:** Ten claridad sobre lo cobrado, lo pendiente y el avance financiero de cada proyecto.
> **Frase de refuerzo:** Cada pago queda vinculado al proyecto y al hito que corresponde. El comprobante deja de ser una foto perdida en un chat.
> **Dolor que resuelve:** 5, 6.

### Pilar 6 — Portal del cliente
*Funciones:* acceso a sus proyectos, contratos, entregables visibles, reuniones, pagos, notificaciones, fechas próximas.

> **Cómo se dice:** Ofrece una experiencia profesional y reduce las consultas repetitivas por WhatsApp.
> **Frase de refuerzo:** Tu cliente entra y ve su avance, sus documentos, su próxima reunión y su saldo. Deja de preguntarte lo mismo cada semana.
> **Dolor que resuelve:** 7.

### Pilar 7 — Reportes, seguridad e historial
*Funciones:* dashboard, indicadores, roles, separación de información, historial de acciones, auditoría, reportes operativos y financieros.

> **Cómo se dice:** Toma decisiones con información real y mantén control sobre las acciones realizadas.
> **Frase de refuerzo:** Consulta en segundos qué proyectos están atrasados, qué entregables esperan revisión y qué pagos continúan pendientes. Cada usuario ve lo que le corresponde, y las acciones importantes quedan registradas.
> **Dolor que resuelve:** 2, 9, 10.

---

## 10. Insumos listos para el copywriter

### Verbos permitidos (usar)
Organiza · Controla · Centraliza · Consulta · Programa · Registra · Revisa · Cobra · Escala · Acompaña · Define · Conserva.

### Frases prohibidas (no usar)
Solución innovadora · Tecnología de última generación · Experiencia única · Plataforma revolucionaria · Lleva tu negocio al siguiente nivel · Optimiza/Revoluciona/Transforma como muletillas · Seguridad bancaria · Certificación ISO · Cifrado militar · Cumplimiento certificado.

### Variables que el copy debe respetar
`S/ [PRECIO_MENSUAL]` · `NEXT_PUBLIC_WHATSAPP_NUMBER` · datos de contacto, legales y de empresa como variables configurables.

### Datos de demostración canónicos (usar estos, no otros)
```
Proyecto: Implementación de un sistema de control de inventarios
Cliente: María Fernández
Avance: 64 %
Próximo hito: Desarrollo del marco metodológico
Próxima reunión: 18 de julio, 7:00 p. m.
Saldo pendiente: S/ 1,200
```

### Aclaración obligatoria (debe aparecer literal en las FAQ)
> La plataforma no reemplaza el trabajo académico ni garantiza resultados. Su función es organizar y gestionar el servicio de acompañamiento.
