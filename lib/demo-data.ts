/**
 * lib/demo-data.ts — Datos de DEMOSTRACIÓN de los mockups del producto.
 *
 * Son inventados a propósito y así se declaran en la landing ("datos de demostración").
 * No son clientes, cifras de negocio ni resultados reales: eso está prohibido (prompt.txt §20).
 * Lo que sí es real es el FLUJO: cliente → proyecto → hitos → entregables → reuniones → cuotas → portal.
 *
 * El caso guía es el mismo en las 7 pantallas para que el visitante siga una sola historia:
 * María Fernández, 64 % de avance, próximo hito "Marco metodológico", saldo S/ 1,200.
 */

export const CASO = {
  cliente: "María Fernández",
  iniciales: "MF",
  universidad: "Universidad Nacional Mayor de San Marcos",
  carrera: "Ingeniería Industrial",
  programa: "Titulación por tesis",
  proyecto: "Implementación de un sistema de control de inventarios",
  asesor: "Luis Ramírez",
  avance: 64,
  proximoHito: "Desarrollo del marco metodológico",
  proximaReunion: "18 de julio, 7:00 p. m.",
  montoTotal: 3200,
  montoCobrado: 2000,
  saldoPendiente: 1200,
} as const;

/** Tarjetas de indicadores del dashboard. `tone` mapea a los tokens de estado. */
export const DASHBOARD_KPIS = [
  { label: "Proyectos activos", value: 18, hint: "3 iniciados este mes", tone: "brand" },
  { label: "Hitos por vencer", value: 5, hint: "En los próximos 7 días", tone: "warning" },
  { label: "Entregables por revisar", value: 7, hint: "2 esperan hace 3 días", tone: "accent" },
  { label: "Pagos por validar", value: 4, hint: "S/ 3,450 por confirmar", tone: "success" },
] as const;

export const DASHBOARD_ATENCION = [
  {
    cliente: "María Fernández",
    proyecto: "Sistema de control de inventarios",
    detalle: "Marco metodológico vence en 2 días",
    estado: "Por vencer",
    tone: "warning",
  },
  {
    cliente: "Jorge Ccahuana",
    proyecto: "Clima laboral y rotación de personal",
    detalle: "Entregable v2 esperando revisión",
    estado: "Por revisar",
    tone: "accent",
  },
  {
    cliente: "Ana Quispe",
    proyecto: "Estrategias de fidelización en retail",
    detalle: "Cuota 2 vencida hace 5 días",
    estado: "Vencido",
    tone: "danger",
  },
  {
    cliente: "Diego Salazar",
    proyecto: "Modelo predictivo de demanda",
    detalle: "Comprobante cargado, falta validar",
    estado: "Por validar",
    tone: "success",
  },
] as const;

export const DASHBOARD_AGENDA = [
  { hora: "10:00 a. m.", titulo: "Revisión de resultados", cliente: "Jorge Ccahuana" },
  { hora: "4:30 p. m.", titulo: "Ajustes de instrumentos", cliente: "Ana Quispe" },
  { hora: "7:00 p. m.", titulo: "Marco metodológico", cliente: "María Fernández" },
] as const;

/** Hitos del caso guía. El estado refleja la máquina real: hecho → en curso → pendiente. */
export const HITOS = [
  {
    n: 1,
    titulo: "Plan de tesis",
    entregable: "Plan de tesis aprobado",
    fecha: "12 de abril",
    estado: "Completado",
    cuota: 800,
    cuotaEstado: "Pagada",
  },
  {
    n: 2,
    titulo: "Marco teórico",
    entregable: "Capítulo II — v3",
    fecha: "30 de mayo",
    estado: "Completado",
    cuota: 800,
    cuotaEstado: "Pagada",
  },
  {
    n: 3,
    titulo: "Marco metodológico",
    entregable: "Capítulo III + instrumentos",
    fecha: "20 de julio",
    estado: "En curso",
    cuota: 800,
    cuotaEstado: "Por cobrar",
  },
  {
    n: 4,
    titulo: "Resultados y discusión",
    entregable: "Capítulo IV",
    fecha: "5 de setiembre",
    estado: "Pendiente",
    cuota: 400,
    cuotaEstado: "Programada",
  },
  {
    n: 5,
    titulo: "Preparación de sustentación",
    entregable: "Presentación y ensayo",
    fecha: "10 de octubre",
    estado: "Pendiente",
    cuota: 400,
    cuotaEstado: "Programada",
  },
] as const;

/** Versiones del entregable en revisión. La v3 es la vigente; las anteriores se conservan. */
export const ENTREGABLE = {
  titulo: "Capítulo III — Marco metodológico",
  hito: "Hito 3 · Marco metodológico",
  versiones: [
    {
      version: "v3",
      archivo: "marco-metodologico-v3.docx",
      autor: "María Fernández",
      fecha: "14 de julio, 9:42 p. m.",
      peso: "1.8 MB",
      estado: "En revisión",
      vigente: true,
    },
    {
      version: "v2",
      archivo: "marco-metodologico-v2.docx",
      autor: "María Fernández",
      fecha: "2 de julio, 11:15 a. m.",
      peso: "1.6 MB",
      estado: "Observado",
      vigente: false,
    },
    {
      version: "v1",
      archivo: "marco-metodologico-v1.docx",
      autor: "María Fernández",
      fecha: "24 de junio, 6:03 p. m.",
      peso: "1.4 MB",
      estado: "Observado",
      vigente: false,
    },
  ],
  observaciones: [
    {
      autor: "Luis Ramírez",
      rol: "Asesor",
      fecha: "3 de julio",
      sobre: "v2",
      texto:
        "La población y la muestra no coinciden con el objetivo específico 2. Corregir el criterio de inclusión.",
      resuelta: true,
    },
    {
      autor: "Luis Ramírez",
      rol: "Asesor",
      fecha: "3 de julio",
      sobre: "v2",
      texto:
        "Falta la matriz de operacionalización de variables. Adjuntarla como anexo.",
      resuelta: true,
    },
    {
      autor: "Luis Ramírez",
      rol: "Asesor",
      fecha: "15 de julio",
      sobre: "v3",
      texto:
        "Revisar la validez del instrumento: falta el juicio de expertos y el alfa de Cronbach.",
      resuelta: false,
    },
  ],
} as const;

export const REUNIONES = {
  proxima: {
    titulo: "Revisión del marco metodológico",
    fecha: "18 de julio",
    hora: "7:00 p. m.",
    duracion: "45 min",
    modalidad: "Videollamada",
    participantes: ["María Fernández", "Luis Ramírez"],
    agenda: [
      "Revisar la validez del instrumento",
      "Definir el tamaño de la muestra",
      "Cerrar el hito 3 y habilitar la cuota",
    ],
    recordatorio: "Recordatorio automático 24 h antes",
  },
  anterior: {
    titulo: "Ajustes al marco teórico",
    fecha: "27 de junio",
    acuerdos: [
      "Incorporar dos antecedentes internacionales de los últimos 5 años.",
      "Reemplazar la teoría base del capítulo II por el modelo de gestión de inventarios ABC.",
      "Entregar la v3 antes del 15 de julio.",
    ],
  },
  proximas: [
    { fecha: "18 jul", titulo: "Marco metodológico", cliente: "María Fernández" },
    { fecha: "21 jul", titulo: "Revisión de instrumentos", cliente: "Ana Quispe" },
    { fecha: "24 jul", titulo: "Avance de resultados", cliente: "Jorge Ccahuana" },
  ],
} as const;

export const FINANZAS = {
  totalProyecto: 3200,
  cobrado: 2000,
  pendiente: 1200,
  cuotas: [
    {
      n: 1,
      concepto: "Cuota 1 · Plan de tesis",
      monto: 800,
      vence: "12 de abril",
      estado: "Pagada",
      comprobante: "Yape · validado",
    },
    {
      n: 2,
      concepto: "Cuota 2 · Marco teórico",
      monto: 800,
      vence: "30 de mayo",
      estado: "Pagada",
      comprobante: "Transferencia · validada",
    },
    {
      n: 3,
      concepto: "Cuota 3 · Marco metodológico",
      monto: 800,
      vence: "20 de julio",
      estado: "Por cobrar",
      comprobante: "Se habilita al cerrar el hito 3",
    },
    {
      n: 4,
      concepto: "Cuota 4 · Resultados",
      monto: 400,
      vence: "5 de setiembre",
      estado: "Programada",
      comprobante: "—",
    },
    {
      n: 5,
      concepto: "Cuota 5 · Sustentación",
      monto: 400,
      vence: "10 de octubre",
      estado: "Programada",
      comprobante: "—",
    },
  ],
} as const;

/** Lo que ve el tesista en su portal: solo lo suyo. */
export const PORTAL = {
  saludo: "Hola, María",
  avance: 64,
  etapaActual: "Hito 3 · Marco metodológico",
  proximaEntrega: "20 de julio",
  documentos: [
    { nombre: "Contrato de servicio.pdf", fecha: "10 de abril", tipo: "Contrato" },
    { nombre: "Plan de tesis aprobado.pdf", fecha: "12 de abril", tipo: "Entregable" },
    { nombre: "Marco teórico v3.docx", fecha: "30 de mayo", tipo: "Entregable" },
  ],
  pendientes: [
    "Subir la v4 del marco metodológico con el juicio de expertos.",
    "Confirmar tu asistencia a la reunión del 18 de julio.",
  ],
} as const;
