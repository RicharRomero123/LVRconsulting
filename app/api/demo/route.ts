import { NextResponse } from "next/server";
import {
  EMPTY_DEMO_FORM,
  hasErrors,
  isBot,
  validateDemoForm,
  type DemoFormValues,
} from "@/lib/validations";

/**
 * Recepción de las solicitudes de demostración.
 *
 * Hoy la solicitud se valida, se limita por IP y se registra en el log del servidor.
 * NO se envía a ningún servicio externo: conectar aquí el correo o el CRM es el
 * único paso pendiente para poner la landing en producción (ver README).
 * La validación se repite en el servidor porque la del cliente se puede saltar.
 */

export const runtime = "nodejs";

/** Límite por IP: en memoria, suficiente mientras no haya varias instancias. */
const VENTANA_MS = 60 * 60 * 1000;
const MAX_POR_VENTANA = 3;
const intentos = new Map<string, number[]>();

function limiteExcedido(ip: string): boolean {
  const ahora = Date.now();
  const previos = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);

  if (previos.length >= MAX_POR_VENTANA) {
    intentos.set(ip, previos);
    return true;
  }

  previos.push(ahora);
  intentos.set(ip, previos);
  return false;
}

function normalizar(body: unknown): DemoFormValues {
  const raw = (body ?? {}) as Record<string, unknown>;
  const values = { ...EMPTY_DEMO_FORM };

  (Object.keys(EMPTY_DEMO_FORM) as Array<keyof DemoFormValues>).forEach((key) => {
    const value = raw[key];
    values[key] = typeof value === "string" ? value.trim().slice(0, 1000) : "";
  });

  return values;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "desconocida";

  if (limiteExcedido(ip)) {
    return NextResponse.json(
      { ok: false, motivo: "limite" },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, motivo: "json" }, { status: 400 });
  }

  const values = normalizar(body);

  // Bot detectado por el honeypot: respondemos 200 para no darle señal, y descartamos.
  if (isBot(values)) {
    return NextResponse.json({ ok: true });
  }

  const errores = validateDemoForm(values);
  if (hasErrors(errores)) {
    return NextResponse.json({ ok: false, errores }, { status: 422 });
  }

  console.info("[solicitud-demo]", {
    nombre: values.nombre,
    empresa: values.empresa,
    whatsapp: values.whatsapp,
    correo: values.correo,
    cantidadClientes: values.cantidadClientes,
    dificultad: values.dificultad,
    mensaje: values.mensaje,
    recibidaEn: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
