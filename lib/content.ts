/**
 * lib/content.ts — Fuente única de verdad de todo el texto visible de la landing.
 *
 * Reglas duras respetadas (prompt.txt §20, docs/01-estrategia.md §0):
 *  - Cero testimonios, clientes, cifras, certificaciones o integraciones inventadas.
 *  - Un solo plan mensual. El precio es la variable literal "S/ [PRECIO_MENSUAL]".
 *  - Tesela NO hace tesis: gestiona el negocio que presta el servicio de asesoría.
 *  - Sin tecnicismos. Español latinoamericano, tuteo.
 *  - Los iconos se referencian por NOMBRE de lucide-react (string), no se importan aquí.
 */

export const BRAND = {
  name: "Tesela",
  tagline: "Organiza, controla y escala tu servicio de asesoría académica.",
  description:
    "Plataforma de gestión para empresas de asesoría de tesis. Centraliza clientes, proyectos, contratos, hitos, entregables, reuniones y pagos en un solo lugar.",
} as const;

export const NAV = {
  links: [
    { label: "Producto", href: "#solucion" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Funcionalidades", href: "#funcionalidades" },
    { label: "Para quién es", href: "#roles" },
    { label: "Seguridad", href: "#seguridad" },
    { label: "Precio", href: "#precio" },
    { label: "Preguntas frecuentes", href: "#faq" },
  ],
  login: { label: "Iniciar sesión", href: "" },
  cta: { label: "Solicitar una demostración", href: "#solicitar-demo" },
} as const;

export const HERO = {
  eyebrow: "Gestión especializada para empresas de asesoría académica",
  headline: "Administra cada cliente, tesis, entrega y pago",
  headlineHighlight: "desde un solo lugar.",
  // 246 caracteres empujaban los CTA bajo el pliegue en pantallas de 360-390 px.
  subheadline:
    "Centraliza contratos, hitos, documentos, reuniones y cobros en una plataforma creada para negocios que gestionan proyectos de tesis.",
  ctaPrimary: { label: "Solicitar una demostración", href: "#solicitar-demo" },
  ctaSecondary: { label: "Ver cómo funciona", href: "#demo" },
  microcopy:
    "Sabes qué está atrasado, qué espera revisión y qué falta cobrar sin preguntarle a nadie.",
} as const;

export const TRUST_BAR = {
  items: [
    { icon: "Building2", label: "Diseñado para empresas de asesoría" },
    { icon: "FolderKanban", label: "Gestión completa por cliente" },
    { icon: "KeyRound", label: "Accesos según cada usuario" },
    { icon: "History", label: "Historial de cambios" },
    { icon: "ShieldCheck", label: "Información separada por empresa" },
  ],
} as const;

export const PROBLEM = {
  eyebrow: "El día real de tu operación",
  title: "Cuando tu negocio crece, WhatsApp y Excel dejan de ser suficientes.",
  subtitle:
    "Documentos repartidos en chats, fechas que dependen de la memoria, pagos sin relación con el avance y clientes preguntando todos los días cómo va su tesis. No es falta de esfuerzo: es que la información vive en cuatro lugares que no se hablan entre sí.",
  chaos: {
    title: "Operación desordenada",
    items: [
      {
        icon: "MessageSquare",
        text: "La información de cada tesista está repartida en veinte chats distintos.",
      },
      {
        icon: "HelpCircle",
        text: "No sabes en qué va realmente un proyecto sin escribirle al asesor.",
      },
      {
        icon: "CalendarX",
        text: "Se pasan fechas y te enteras cuando el cliente reclama.",
      },
      {
        icon: "FileWarning",
        text: "Alguien reemplazó el archivo y se perdieron las correcciones anteriores.",
      },
      {
        icon: "Receipt",
        text: "Los comprobantes llegan como foto y se pierden entre los mensajes.",
      },
      {
        icon: "ClipboardX",
        text: "Las reuniones se hacen y los acuerdos se olvidan hasta la siguiente sesión.",
      },
      {
        icon: "UserX",
        text: "Si tu asesor principal se va, se lleva media operación en la cabeza.",
      },
    ],
  },
  order: {
    title: "Operación centralizada",
    items: [
      {
        icon: "FolderKanban",
        text: "Cada cliente tiene un expediente: su proyecto, sus entregas y su saldo en la misma pantalla.",
      },
      {
        icon: "Activity",
        text: "Abres el sistema y ves qué proyectos requieren atención hoy.",
      },
      {
        icon: "BellRing",
        text: "Las fechas y los recordatorios corren solos. Nadie tiene que acordarse.",
      },
      {
        icon: "Files",
        text: "Cada versión del documento se conserva y las observaciones quedan atadas a su entrega.",
      },
      {
        icon: "Wallet",
        text: "Cada pago queda vinculado al proyecto y al hito que corresponde.",
      },
      {
        icon: "ClipboardCheck",
        text: "Los acuerdos de cada reunión quedan escritos donde todo el equipo los ve.",
      },
      {
        icon: "Share2",
        text: "La historia del cliente vive en la empresa, no en el WhatsApp de una persona.",
      },
    ],
  },
} as const;

export const SOLUTION = {
  eyebrow: "La salida",
  title: "Todo tu servicio de asesoría, organizado en una sola plataforma.",
  subtitle:
    "Tesela no es un gestor de tareas genérico. Es el sistema operativo de tu negocio de asesoría de tesis: ya piensa en clientes, proyectos, hitos, entregables, observaciones, reuniones y cuotas. No tienes que inventar el modelo, ya existe.",
  pillars: [
    {
      icon: "Target",
      title: "Control: sabes en qué va todo, sin preguntar",
      text: "Cada proyecto tiene etapas, fechas y responsable. Consulta en segundos qué proyectos están atrasados, qué entregables esperan revisión y qué pagos continúan pendientes.",
    },
    {
      icon: "Layers",
      title: "Orden: cada documento, acuerdo y pago tiene su lugar",
      text: "Los documentos conservan todas sus versiones. Las observaciones quedan atadas a la entrega que las originó. Cada cobro está vinculado a su hito.",
    },
    {
      icon: "TrendingUp",
      title: "Crecimiento: atiendes más clientes sin multiplicar el desorden",
      text: "Estandarizas cómo trabaja el equipo, reduces el tiempo administrativo por cliente y le das al tesista un portal donde consulta su avance solo.",
    },
  ],
} as const;

export const WORKFLOW = {
  eyebrow: "Cómo funciona",
  title: "Tu operación completa, paso a paso.",
  subtitle:
    "Los mismos siete momentos por los que ya pasa cada uno de tus clientes. La diferencia es que ahora quedan registrados.",
  steps: [
    {
      n: 1,
      icon: "UserPlus",
      title: "Registra al cliente",
      text: "Centraliza sus datos, su universidad, su carrera, su programa y los proyectos que tiene contigo.",
      benefit: "Abres su expediente y ves toda la relación, sin buscar en el chat.",
    },
    {
      n: 2,
      icon: "FileSignature",
      title: "Crea el proyecto y el contrato",
      text: "Define alcance, fechas, monto y condiciones. Genera el contrato en PDF a partir de tus plantillas y registra la aceptación.",
      benefit: "Todos parten del mismo acuerdo, escrito y guardado.",
    },
    {
      n: 3,
      icon: "Milestone",
      title: "Divide el trabajo en hitos",
      text: "Arma cada etapa con su plazo, su entregable y su condición de pago. Si una fecha cambia, la reprogramas y queda registrada.",
      benefit: "Sabes qué está pendiente y qué habilita el siguiente avance.",
    },
    {
      n: 4,
      icon: "FileStack",
      title: "Gestiona avances y correcciones",
      text: "Carga el documento, conserva la versión anterior y registra las observaciones sobre la entrega que las originó.",
      benefit: "Nunca más un 'tesis_final_v3_ULTIMA_ok'.",
    },
    {
      n: 5,
      icon: "CalendarClock",
      title: "Coordina reuniones y fechas",
      text: "Programa la sesión, anota los participantes, deja el acta con los acuerdos y activa el recordatorio.",
      benefit: "Lo acordado deja de depender de la memoria del equipo.",
    },
    {
      n: 6,
      icon: "Wallet",
      title: "Controla cuotas y pagos",
      text: "Relaciona cada cuota con su hito, valida los comprobantes y consulta el estado de cuenta del proyecto.",
      benefit: "Sabes con exactitud quién te debe, cuánto y desde cuándo.",
    },
    {
      n: 7,
      icon: "MonitorSmartphone",
      title: "Brinda acceso al cliente",
      text: "El tesista entra a su portal y consulta su avance, sus documentos visibles, sus próximas reuniones y sus pagos.",
      benefit: "Se responde solo, y tú recuperas tus tardes de WhatsApp.",
    },
  ],
} as const;

export const MODULES = {
  eyebrow: "Los 7 pilares",
  title: "Todo lo que tu asesoría necesita administrar, en un solo sistema.",
  subtitle:
    "No son treinta funciones sueltas. Son siete pilares que cubren la operación completa de tu negocio, del primer contacto al último pago.",
  pillars: [
    {
      id: "clientes",
      icon: "Users",
      title: "Clientes y proyectos",
      features: [
        "Expediente completo de cada tesista",
        "Datos académicos: universidad, carrera y programa",
        "Proyectos activos y pausados",
        "Estado del servicio y avance general",
        "Línea de tiempo del proyecto",
      ],
      benefit:
        "Conoce toda la relación con cada cliente sin buscar información en diferentes lugares.",
    },
    {
      id: "contratos",
      icon: "FileSignature",
      title: "Contratos e hitos",
      features: [
        "Plantillas de contrato reutilizables",
        "Generación en PDF y registro de aceptación",
        "Etapas con fechas y responsables",
        "Condiciones de inicio y de cierre",
        "Reprogramaciones registradas",
      ],
      benefit:
        "Define desde el inicio qué se hará, cuándo se entregará y cuánto corresponde pagar.",
    },
    {
      id: "entregables",
      icon: "FileStack",
      title: "Entregables y observaciones",
      features: [
        "Documentos con todas sus versiones",
        "Observaciones y correcciones atadas a la entrega",
        "Comentarios del asesor",
        "Aprobaciones",
        "Historial completo de cambios",
      ],
      benefit:
        "Mantén las correcciones organizadas y evita reemplazar accidentalmente documentos anteriores.",
    },
    {
      id: "reuniones",
      icon: "CalendarClock",
      title: "Reuniones y calendario",
      features: [
        "Agenda con participantes",
        "Acuerdos y actas de cada sesión",
        "Recordatorios automáticos",
        "Próximas reuniones a la vista",
        "Fechas importantes del proyecto",
      ],
      benefit:
        "Conserva cada compromiso y evita que una fecha importante dependa de la memoria del equipo.",
    },
    {
      id: "pagos",
      icon: "Wallet",
      title: "Cuotas y pagos",
      features: [
        "Cobros vinculados a cada hito",
        "Cuotas parciales y adelantos opcionales",
        "Comprobantes y constancias",
        "Validación de pagos",
        "Estado de cuenta por proyecto",
      ],
      benefit:
        "Ten claridad sobre lo cobrado, lo pendiente y el avance financiero de cada proyecto.",
    },
    {
      id: "portal",
      icon: "MonitorSmartphone",
      title: "Portal del cliente",
      features: [
        "Acceso a sus proyectos y contratos",
        "Entregables visibles para el cliente",
        "Sus reuniones y fechas próximas",
        "Sus pagos y su saldo",
        "Notificaciones de cada avance",
      ],
      benefit:
        "Ofrece una experiencia profesional y reduce las consultas repetitivas por WhatsApp.",
    },
    {
      id: "reportes",
      icon: "BarChart3",
      title: "Reportes, roles e historial",
      features: [
        "Dashboard con lo que requiere atención hoy",
        "Indicadores operativos y financieros",
        "Roles y permisos por usuario",
        "Información separada por empresa",
        "Historial de acciones y cambios",
      ],
      benefit:
        "Toma decisiones con información real y mantén control sobre las acciones realizadas.",
    },
  ],
} as const;

export const PRODUCT_DEMO = {
  eyebrow: "Demostración interactiva",
  title: "Mira el producto funcionando, sin dejar tus datos.",
  subtitle:
    "Recorre las siete pantallas con las que trabajarías todos los días. Los datos que ves son de demostración, pero el flujo es el real.",
  tabs: [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "LayoutDashboard",
      title: "Empiezas el día sabiendo qué requiere tu atención",
      text: "Proyectos activos, hitos por vencer, entregables esperando revisión, reuniones de hoy y pagos por validar. Todo en la primera pantalla, sin preguntarle a nadie.",
    },
    {
      id: "proyecto",
      label: "Proyecto",
      icon: "FolderKanban",
      title: "El expediente completo de un proyecto",
      text: "Proyecto «Implementación de un sistema de control de inventarios» de María Fernández: 64 % de avance, etapa actual, asesor asignado, contrato firmado y saldo pendiente de S/ 1,200. Una sola pantalla en lugar de cuatro herramientas.",
    },
    {
      id: "hitos",
      label: "Hitos",
      icon: "Milestone",
      title: "El proyecto dividido en etapas claras",
      text: "Plan de tesis y marco teórico completados. En curso: desarrollo del marco metodológico. Cada hito lleva su plazo, su entregable y su cuota asociada, y al cerrarse habilita el siguiente avance.",
    },
    {
      id: "entregables",
      label: "Entregables",
      icon: "FileStack",
      title: "Cada versión se conserva. Ninguna corrección se pierde",
      text: "Marco teórico en su versión 3, con las observaciones del asesor atadas a la entrega que las originó y las versiones anteriores intactas. Sabes quién subió qué, cuándo y qué se le observó.",
    },
    {
      id: "reuniones",
      label: "Reuniones",
      icon: "CalendarClock",
      title: "Las reuniones y sus acuerdos quedan escritos",
      text: "Próxima reunión con María Fernández: 18 de julio, 7:00 p. m. Con participantes, agenda, acta de la sesión anterior y recordatorio activo. Lo que se acordó no vuelve a discutirse.",
    },
    {
      id: "finanzas",
      label: "Finanzas",
      icon: "Wallet",
      title: "Sabes exactamente quién te debe y cuánto",
      text: "Cuotas vinculadas a los hitos del proyecto, comprobantes validados y saldo pendiente de S/ 1,200 en el proyecto de María Fernández. El estado de cuenta deja de ser un Excel que actualizas cuando te acuerdas.",
    },
    {
      id: "portal",
      label: "Portal del cliente",
      icon: "MonitorSmartphone",
      title: "Tu cliente consulta su avance sin escribirte",
      text: "Así ve María Fernández su proyecto: 64 % de avance, su próximo hito, su reunión del 18 de julio, sus documentos visibles y su saldo. Solo ve lo suyo, y deja de preguntar lo mismo cada semana.",
    },
  ],
  // El tour es el activo que sustituye a los testimonios que no tenemos: no puede
  // terminar en un párrafo. Aquí es donde el visitante ya vio el producto y decide.
  cta: {
    title: "¿Así se vería tu operación?",
    text: "Te mostramos este mismo flujo, pero con los proyectos, las etapas y las cuotas de tu propio negocio.",
    label: "Solicitar una demostración con mi caso",
    href: "#solicitar-demo",
  },
} as const;

export const ROLES = {
  eyebrow: "Para quién es",
  title: "Cada usuario entra y ve exactamente lo que le toca.",
  subtitle:
    "Tu equipo trabaja sobre lo suyo, tu cliente consulta lo suyo y nadie ve información que no le corresponde.",
  roles: [
    {
      icon: "Building2",
      name: "Empresa de asesoría",
      tagline: "Tu equipo, tu operación completa.",
      bullets: [
        "Administra clientes, proyectos, contratos e hitos.",
        "Revisa entregables, deja observaciones y aprueba avances.",
        "Programa reuniones, registra acuerdos y activa recordatorios.",
        "Controla cuotas, valida comprobantes y consulta el estado de cuenta.",
        "Asigna asesores y define qué ve cada uno.",
        "Consulta reportes operativos y financieros del negocio.",
      ],
      highlight: true,
    },
    {
      icon: "GraduationCap",
      name: "Cliente (tesista)",
      tagline: "Solo su información, siempre disponible.",
      bullets: [
        "Consulta el avance de su proyecto y su etapa actual.",
        "Descarga su contrato y los documentos visibles para él.",
        "Ve sus próximas reuniones y fechas importantes.",
        "Revisa sus cuotas, sus pagos y su saldo.",
        "Recibe notificaciones de cada avance.",
        "No accede a información de otros clientes ni del negocio.",
      ],
      highlight: false,
    },
    {
      icon: "Settings",
      name: "Administrador de la plataforma",
      tagline: "El soporte detrás del sistema.",
      bullets: [
        "Da de alta a cada empresa y su suscripción.",
        "Acompaña la implementación inicial.",
        "Mantiene el funcionamiento general de la plataforma.",
        "No interviene en la operación diaria de tu negocio.",
      ],
      highlight: false,
    },
  ],
} as const;

export const BEFORE_AFTER = {
  eyebrow: "Antes y después",
  title: "La misma asesoría, con otra forma de operar.",
  subtitle:
    "No cambias la manera en que acompañas a tus clientes. Cambias el lugar donde vive la información.",
  rows: [
    {
      concept: "Información del cliente",
      before: "Repartida entre chats de WhatsApp, correos y carpetas de Drive.",
      after: "Un expediente por cliente con su proyecto, sus entregas y su saldo.",
    },
    {
      concept: "Avance del proyecto",
      before: "Solo lo sabe el asesor que lo lleva. Hay que preguntarle.",
      after: "Proyecto dividido en hitos, con avance visible para todo el equipo.",
    },
    {
      concept: "Documentos",
      before: "Versiones duplicadas y correcciones perdidas al sobrescribir un archivo.",
      after: "Cada versión se conserva y las observaciones quedan atadas a su entrega.",
    },
    {
      concept: "Pagos",
      before: "Un Excel que se actualiza cuando alguien se acuerda y fotos de comprobantes en el chat.",
      after: "Cuotas vinculadas a cada hito, comprobantes validados y estado de cuenta al día.",
    },
    {
      concept: "Fechas y reuniones",
      before: "Recordatorios manuales y acuerdos que nadie anotó.",
      after: "Calendario, recordatorios automáticos y actas con los acuerdos de cada sesión.",
    },
    {
      concept: "Experiencia del cliente",
      before: "Pregunta por WhatsApp tres veces por semana cómo va su tesis.",
      after: "Entra a su portal y consulta su avance, sus documentos y su saldo cuando quiere.",
    },
    {
      concept: "Crecimiento",
      before: "Cada cliente nuevo suma desorden. El límite es el control, no la demanda.",
      after: "Un mismo estándar de trabajo para todo el equipo, sin importar cuántos proyectos entren.",
    },
  ],
} as const;

export const BENEFITS = {
  eyebrow: "Beneficios de negocio",
  title: "Lo que cambia en tu empresa, no solo en tu pantalla.",
  subtitle:
    "El orden no es el objetivo. El objetivo es que puedas atender más clientes, cobrar mejor y depender menos de la memoria de tu equipo.",
  items: [
    {
      icon: "TrendingUp",
      title: "Atiende más clientes sin perder el control",
      text: "El número de proyectos deja de ser un riesgo: cada uno tiene sus etapas, sus fechas y su responsable.",
    },
    {
      icon: "Workflow",
      title: "Estandariza la forma de trabajar",
      text: "Todos los asesores siguen el mismo flujo, usan las mismas plantillas y registran igual. La calidad deja de depender de quién atienda.",
    },
    {
      icon: "Clock",
      title: "Reduce el tiempo administrativo",
      text: "Deja de reconstruir el estado de un proyecto leyendo chats de hace tres semanas.",
    },
    {
      icon: "Sparkles",
      title: "Mejora la percepción de tu servicio",
      text: "Contratos en PDF, portal del cliente y avances visibles. Tu negocio se ve como lo que es: profesional.",
    },
    {
      icon: "Wallet",
      title: "Mantén claridad financiera",
      text: "Sabes qué se cobró, qué falta cobrar y qué hito habilita la siguiente cuota.",
    },
    {
      icon: "Users",
      title: "Coordina mejor a tu equipo",
      text: "Cada asesor ve sus proyectos y sus pendientes del día. Nadie duplica trabajo ni pisa el de otro.",
    },
    {
      icon: "History",
      title: "Obtén trazabilidad",
      text: "Quién hizo qué, cuándo y sobre qué proyecto. Las acciones importantes quedan registradas.",
    },
    {
      icon: "RefreshCcw",
      title: "Reduce reprocesos",
      text: "Nadie vuelve a trabajar sobre la versión equivocada de un documento.",
    },
    {
      icon: "Smile",
      title: "Mejora la experiencia del tesista",
      text: "Tu cliente sabe en qué va, qué sigue y cuánto debe. Sin escribirte para averiguarlo.",
    },
  ],
} as const;

export const SECURITY = {
  eyebrow: "Seguridad y privacidad",
  title: "Tu información es tuya, y cada quien ve solo lo suyo.",
  subtitle:
    "Explicado en simple, sin tecnicismos y sin promesas que no podamos sostener.",
  items: [
    {
      icon: "Building2",
      title: "Información separada por empresa",
      text: "Cada empresa accede únicamente a su propia información. Los datos de tu negocio no se mezclan con los de nadie más.",
    },
    {
      icon: "GraduationCap",
      title: "Cada cliente ve solo sus proyectos",
      text: "El tesista entra a su portal y consulta lo suyo. No puede ver a otros clientes ni la información interna de tu negocio.",
    },
    {
      icon: "KeyRound",
      title: "Permisos según el rol",
      text: "Defines qué puede ver y hacer cada persona de tu equipo. Un asesor puede quedar limitado a sus propios proyectos.",
    },
    {
      icon: "Files",
      title: "Documentos que no se sobrescriben",
      text: "Cada versión de un entregable se conserva. Subir una corrección nunca borra la entrega anterior.",
    },
    {
      icon: "History",
      title: "Historial de acciones",
      text: "Las acciones importantes quedan registradas: quién las hizo, cuándo y sobre qué proyecto. El historial no se edita libremente.",
    },
    {
      icon: "Lock",
      title: "Contraseñas protegidas",
      text: "Las contraseñas se guardan protegidas y no son visibles para nadie, tampoco para nosotros.",
    },
  ],
  disclaimer:
    "No usamos frases como «seguridad bancaria» ni afirmamos certificaciones que todavía no tenemos. Contamos lo que la plataforma hace hoy. Si tienes requisitos específicos de tratamiento de datos, conversémoslos en la demostración.",
} as const;

export const PRICING = {
  eyebrow: "Precio",
  title: "Un solo plan. Toda la plataforma incluida.",
  subtitle:
    "Sin plan gratuito, sin plan profesional, sin módulos que se cobran aparte. Una sola suscripción mensual con todo lo que necesita tu operación.",
  plan: {
    name: "Plan mensual Tesela",
    badge: "Todo incluido",
    price: "S/ [PRECIO_MENSUAL]",
    period: "al mes",
    // No basta con ocultar la cifra: hay que decir POR QUÉ no está y CÓMO se obtiene,
    // o el visitante asume que es cara y se va. Sin urgencia falsa y sin descuentos.
    note: "Estamos fijando el precio de lanzamiento junto a las primeras asesorías que entran a la plataforma. Te lo damos por WhatsApp en la misma conversación: no hace falta agendar una reunión para conocerlo.",
    features: [
      "Gestión de clientes y expedientes",
      "Proyectos con avance y línea de tiempo",
      "Contratos con plantillas y generación en PDF",
      "Hitos con fechas y condiciones de pago",
      "Entregables con versiones y observaciones",
      "Reuniones, acuerdos y actas",
      "Calendario y recordatorios",
      "Cuotas, pagos y estado de cuenta",
      "Portal del cliente",
      "Notificaciones de avance",
      "Reportes operativos y financieros",
      "Implementación guiada y soporte inicial",
    ],
    ctaPrimary: { label: "Solicitar una demostración", href: "#solicitar-demo" },
    ctaSecondary: { label: "Consultar precio de lanzamiento", href: "whatsapp" },
    microcopy:
      "Sin conocimientos técnicos. Te acompañamos a cargar tus proyectos activos y a dejar armadas tus etapas y plantillas.",
  },
} as const;

export const FAQ = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que suelen preguntarnos antes de decidir.",
  subtitle:
    "Si te queda una duda que no está aquí, escríbenos por WhatsApp y la resolvemos en la conversación.",
  items: [
    {
      q: "¿Para quién está diseñada la plataforma?",
      a: "Para empresas, consultoras y asesores que prestan servicios de asesoría, acompañamiento metodológico, revisión académica o preparación para sustentación, y que necesitan gestionar varios tesistas a la vez. El cliente que paga es el negocio; el tesista es un usuario invitado con acceso a su propio portal.",
    },
    {
      q: "¿Puedo gestionar varios clientes al mismo tiempo?",
      a: "Sí. Tesela está pensada precisamente para el momento en que ya no puedes controlar todos tus proyectos de memoria. Cada cliente tiene su expediente, cada proyecto sus hitos, y el dashboard te muestra en una sola pantalla qué requiere atención hoy en todos ellos.",
    },
    {
      q: "¿El cliente tendrá su propio acceso?",
      a: "Sí. Cada tesista entra a un portal donde consulta su avance, sus documentos visibles, sus próximas reuniones, sus cuotas y su saldo. Solo ve su información: nunca la de otros clientes ni la operación interna de tu negocio.",
    },
    {
      q: "¿Puedo organizar un proyecto por etapas?",
      a: "Sí. Divides cada proyecto en hitos, y cada hito lleva su plazo, su entregable y su condición de pago. Al cerrarse una etapa se habilita el siguiente avance. Si una fecha cambia, la reprogramas y el cambio queda registrado.",
    },
    {
      q: "¿Se conservan las versiones anteriores de los documentos?",
      a: "Sí. Al subir una corrección no se borra la entrega anterior: la versión previa se conserva junto con sus observaciones. Se acabaron los archivos llamados «tesis_final_v3_ULTIMA_ok».",
    },
    {
      q: "¿Puedo registrar observaciones y correcciones?",
      a: "Sí. Las observaciones quedan atadas al entregable y a la versión que las originó, con el autor y la fecha. Cuando el cliente entrega de nuevo, ves qué se le observó y si lo corrigió.",
    },
    {
      q: "¿Puedo controlar pagos por cada hito?",
      a: "Sí. Cada cuota se vincula al hito que la habilita, de modo que el vínculo entre lo que se entregó y lo que corresponde cobrar deja de vivir en tu cabeza. Registras el comprobante, lo validas y el estado de cuenta se actualiza.",
    },
    {
      q: "¿Se pueden dividir los pagos en varias cuotas?",
      a: "Sí. Puedes definir cuotas parciales por proyecto o por hito y registrar adelantos si tu negocio los usa. En todo momento ves lo cobrado, lo pendiente y desde cuándo.",
    },
    {
      q: "¿Puedo programar reuniones y recordatorios?",
      a: "Sí. Programas la sesión con sus participantes, dejas el acta con los acuerdos y activas el recordatorio. Las próximas reuniones y las fechas importantes aparecen en el calendario y en el dashboard.",
    },
    {
      q: "¿La plataforma realiza la tesis del estudiante?",
      a: "No. La plataforma no reemplaza el trabajo académico ni garantiza resultados. Su función es organizar y gestionar el servicio de acompañamiento. Tesela no redacta, no corrige contenido académico y no garantiza aprobación, sustentación ni titulación: eso depende del tesista y de su universidad.",
    },
    {
      q: "¿Puedo acceder desde celular o computadora?",
      a: "Desde ambos. Tesela se usa en el navegador del celular, la tablet o la computadora. No hay que instalar nada.",
    },
    {
      q: "¿La información de cada empresa está separada?",
      a: "Sí. Cada empresa accede únicamente a su propia información y los permisos dependen del rol de cada usuario. Las acciones importantes quedan registradas en un historial que no se edita libremente.",
    },
    {
      q: "¿Necesito conocimientos técnicos?",
      a: "No. La plataforma usa el vocabulario que tu equipo ya maneja: tesista, proyecto, hito, entregable, observación, cuota. La implementación es guiada: te acompañamos a cargar tus clientes y proyectos activos y a dejar armadas tus etapas y plantillas de contrato.",
    },
    {
      q: "¿Cómo solicito una demostración?",
      a: "Llena el formulario de esta página con tus datos, cuántos tesistas atiendes y cuál es tu principal dificultad. Te escribimos por WhatsApp o correo para coordinar el horario y te mostramos el flujo completo aplicado a un caso similar al de tu negocio. Si prefieres hablar antes, escríbenos por WhatsApp.",
    },
    {
      q: "¿Existe una suscripción mensual?",
      a: "Sí, y es la única forma de contratar Tesela: una sola suscripción mensual con toda la plataforma incluida. No hay plan gratuito, ni módulos que se cobran aparte, ni pago anual. Solicita el precio de lanzamiento y lo conversamos.",
    },
    {
      q: "¿Por qué no muestran el precio en la página?",
      a: "Porque todavía lo estamos fijando, y preferimos decírtelo a inventar una cifra que cambie en un mes. Estamos definiendo el precio de lanzamiento junto a las primeras asesorías que entran a la plataforma. Escríbenos por WhatsApp y te lo damos en la misma conversación: no necesitas agendar una reunión ni pasar por el formulario para conocerlo.",
    },
    {
      q: "¿Cuántas empresas usan Tesela hoy?",
      a: "Somos un producto nuevo y estamos incorporando a las primeras asesorías, así que no vas a encontrar aquí testimonios ni logotipos de clientes: no los tenemos, y no vamos a inventarlos. Lo que sí puedes hacer es recorrer la demostración interactiva de esta página, ver el flujo completo de las siete pantallas y pedirnos una demostración con tu propio caso. Entrar temprano significa que tus procesos influyen en cómo evoluciona la plataforma.",
    },
  ],
} as const;

export const FINAL_CTA = {
  eyebrow: "Da el primer paso",
  title:
    "Lleva tu servicio de asesoría de tesis a una operación más organizada y profesional.",
  subtitle:
    "Descubre cómo centralizar clientes, proyectos, entregas, reuniones y pagos en una sola plataforma. Te mostramos el sistema completo funcionando, y tú decides.",
  ctaPrimary: { label: "Solicitar una demostración", href: "#solicitar-demo" },
  ctaSecondary: { label: "Hablar por WhatsApp", href: "whatsapp" },
  microcopy:
    "Te mostraremos el flujo completo aplicado a un caso similar al de tu negocio.",
} as const;

export const DEMO_FORM = {
  title: "Solicita tu demostración",
  subtitle:
    "Cuéntanos cómo trabajas hoy y preparamos la demostración con tu propio caso. Son dos minutos.",
  fields: [
    {
      name: "nombre",
      label: "Nombre y apellido",
      tipo: "text",
      requerido: true,
      placeholder: "Ej. María Fernández",
      autocomplete: "name",
    },
    {
      name: "empresa",
      label: "Empresa o nombre de tu negocio",
      tipo: "text",
      requerido: true,
      placeholder: "Ej. Consultora Andes",
      help: "Si trabajas solo, escribe tu nombre.",
      autocomplete: "organization",
    },
    {
      name: "whatsapp",
      label: "WhatsApp",
      tipo: "tel",
      requerido: true,
      placeholder: "+51 999 999 999",
      autocomplete: "tel",
    },
    {
      // Opcional: el WhatsApp ya es un canal de contacto suficiente y prometemos
      // escribir "por WhatsApp o correo". Exigir los dos era fricción sin contrapartida.
      name: "correo",
      label: "Correo electrónico (opcional)",
      tipo: "email",
      requerido: false,
      placeholder: "nombre@tuempresa.com",
      autocomplete: "email",
    },
    {
      name: "cantidadClientes",
      label: "¿Cuántos tesistas atiendes actualmente?",
      tipo: "select",
      requerido: true,
      placeholder: "Selecciona un rango",
      opciones: ["1-5", "6-15", "16-30", "31-60", "Más de 60"],
    },
    {
      // Opcional: era el último muro antes del envío. Quien tiene intención lo llena igual.
      name: "dificultad",
      label: "¿Cuál es tu principal dificultad hoy? (opcional)",
      tipo: "select",
      requerido: false,
      placeholder: "Selecciona una opción",
      help: "Nos ayuda a enfocar la demostración en lo que más te cuesta.",
      opciones: [
        "Seguimiento del avance de cada proyecto",
        "Documentos y versiones desordenados",
        "Control de pagos y cuotas",
        "Fechas y reuniones que se pasan",
        "Coordinación del equipo",
        "Atención al cliente / consultas por WhatsApp",
        "Otra",
      ],
    },
    {
      name: "mensaje",
      label: "Cuéntanos algo más (opcional)",
      tipo: "textarea",
      requerido: false,
      placeholder:
        "Ej. Tengo 3 asesores y quiero que cada uno vea solo sus proyectos.",
      maxLength: 500,
    },
    {
      name: "empresa_web",
      label: "Deja este campo vacío",
      tipo: "hidden",
      requerido: false,
      placeholder: "",
    },
  ],
  errors: {
    nombre: {
      required: "Escribe tu nombre.",
      min: "El nombre es demasiado corto.",
    },
    empresa: {
      required: "Escribe el nombre de tu empresa. Si trabajas solo, usa tu nombre.",
    },
    whatsapp: {
      required: "Necesitamos tu WhatsApp para coordinar la demostración.",
      invalid: "Revisa el número. Ejemplo: +51 999 999 999.",
    },
    // El correo es opcional: solo se valida el formato si el visitante escribió algo.
    correo: {
      invalid: "Ese correo no parece válido. Revisa que esté bien escrito.",
    },
    cantidadClientes: {
      required: "Selecciona un rango. Nos ayuda a preparar la demostración con tu caso.",
    },
    mensaje: {
      max: "El mensaje supera los 500 caracteres.",
    },
  },
  submit: "Solicitar demostración",
  submitting: "Enviando…",
  successTitle: "Recibimos tu solicitud.",
  successText:
    "Te escribiremos por WhatsApp o correo dentro de las próximas 24 horas hábiles para coordinar el horario de la demostración. Vamos a preparar el flujo completo con un caso similar al de tu negocio.",
  successCta: "¿Prefieres hablar ahora? Escríbenos por WhatsApp",
  errorText:
    "No pudimos enviar tu solicitud. Vuelve a intentarlo o escríbenos por WhatsApp.",
  rateLimitText:
    "Ya recibimos tu solicitud. Si necesitas hablar ahora, escríbenos por WhatsApp.",
  privacy:
    "Al enviar aceptas que te contactemos por WhatsApp o correo para coordinar la demostración. Consulta nuestra Política de privacidad.",
  privacyLink: { label: "Política de privacidad", href: "/privacidad" },
} as const;

export const FOOTER = {
  description:
    "Tesela es la plataforma de gestión para empresas de asesoría de tesis. Organiza clientes, proyectos, contratos, hitos, entregables, reuniones y pagos en un solo lugar. Tesela gestiona tu servicio de acompañamiento: no elabora tesis ni garantiza resultados académicos.",
  columns: [
    {
      title: "Producto",
      links: [
        { label: "Qué es Tesela", href: "#solucion" },
        { label: "Cómo funciona", href: "#como-funciona" },
        { label: "Funcionalidades", href: "#funcionalidades" },
        { label: "Demostración interactiva", href: "#demo" },
        { label: "Para quién es", href: "#roles" },
        { label: "Precio", href: "#precio" },
      ],
    },
    {
      title: "Recursos",
      links: [
        { label: "Seguridad y privacidad", href: "#seguridad" },
        { label: "Preguntas frecuentes", href: "#faq" },
        { label: "Solicitar demostración", href: "#solicitar-demo" },
      ],
    },
    {
      title: "Contacto",
      links: [
        { label: "Hablar por WhatsApp", href: "whatsapp" },
        { label: "Escríbenos por correo", href: "email" },
        { label: "Iniciar sesión", href: "app" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Política de privacidad", href: "/privacidad" },
        { label: "Términos y condiciones", href: "/terminos" },
        { label: "Libro de reclamaciones", href: "/reclamaciones" },
      ],
    },
  ],
  legal:
    "Tesela no redacta, no corrige contenido académico y no garantiza aprobación, sustentación ni titulación. Es una herramienta de gestión para el negocio que presta el servicio de acompañamiento.",
  madeIn: "Hecho en Perú para asesorías de Latinoamérica.",
} as const;

export const SEO_COPY = {
  title: "Software de gestión para empresas de asesoría de tesis | Tesela",
  description:
    "Gestiona clientes, proyectos, contratos, hitos, entregables, reuniones y pagos en una plataforma creada para empresas de asesoría de tesis. Solicita una demostración.",
  keywords: [
    "software para empresas de asesoría de tesis",
    "sistema de gestión de proyectos de tesis",
    "plataforma para asesores de tesis",
    "software para gestionar tesistas",
    "sistema para consultoras académicas",
    "gestión de entregables de tesis",
    "control de pagos para asesorías",
    "plataforma de seguimiento de tesis",
    "portal para clientes de asesoría académica",
    "CRM para asesorías de tesis",
  ],
  ogTitle: "Tesela — Administra cada cliente, tesis, entrega y pago desde un solo lugar",
  ogDescription:
    "La plataforma de gestión para empresas de asesoría de tesis. Centraliza contratos, hitos, entregables, reuniones y cobros, y dale a tu cliente un portal donde consulta su avance.",
} as const;
