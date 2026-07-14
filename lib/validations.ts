import { DEMO_FORM } from "./content";

/**
 * Validación del formulario de demostración. Sin dependencias: las reglas son pocas
 * y explícitas, y así el bundle del cliente no crece. Los mensajes de error salen de
 * DEMO_FORM.errors para que el copy siga viviendo en un solo archivo.
 */

export interface DemoFormValues {
  nombre: string;
  empresa: string;
  whatsapp: string;
  correo: string;
  cantidadClientes: string;
  dificultad: string;
  mensaje: string;
  /** Honeypot: invisible para personas. Si viene lleno, es un bot. */
  empresa_web: string;
}

export type DemoFormField = keyof DemoFormValues;
export type DemoFormErrors = Partial<Record<DemoFormField, string>>;

export const EMPTY_DEMO_FORM: DemoFormValues = {
  nombre: "",
  empresa: "",
  whatsapp: "",
  correo: "",
  cantidadClientes: "",
  dificultad: "",
  mensaje: "",
  empresa_web: "",
};

export const MENSAJE_MAX_LENGTH = 500;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{9,20}$/;

const E = DEMO_FORM.errors;

export function validateField(
  field: DemoFormField,
  value: string,
): string | undefined {
  const v = value.trim();

  switch (field) {
    case "nombre":
      if (!v) return E.nombre.required;
      if (v.length < 2) return E.nombre.min;
      return undefined;

    case "empresa":
      if (!v) return E.empresa.required;
      return undefined;

    case "whatsapp":
      if (!v) return E.whatsapp.required;
      if (!PHONE_RE.test(v) || v.replace(/\D/g, "").length < 9) {
        return E.whatsapp.invalid;
      }
      return undefined;

    // Opcional (el WhatsApp ya alcanza para contactar): solo validamos el formato
    // si escribió algo. Un correo vacío no bloquea el envío.
    case "correo":
      if (!v) return undefined;
      if (!EMAIL_RE.test(v)) return E.correo.invalid;
      return undefined;

    // El único campo de calificación obligatorio: nos dice si el negocio entra en el ICP.
    case "cantidadClientes":
      if (!v) return E.cantidadClientes.required;
      return undefined;

    // Opcional: era el último muro antes del envío.
    case "dificultad":
      return undefined;

    case "mensaje":
      if (v.length > MENSAJE_MAX_LENGTH) return E.mensaje.max;
      return undefined;

    case "empresa_web":
      return undefined;

    default:
      return undefined;
  }
}

export function validateDemoForm(values: DemoFormValues): DemoFormErrors {
  const errors: DemoFormErrors = {};
  (Object.keys(values) as DemoFormField[]).forEach((key) => {
    const error = validateField(key, values[key]);
    if (error) errors[key] = error;
  });
  return errors;
}

export function hasErrors(errors: DemoFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

/** Un bot llenó el campo trampa: descartamos el envío sin decírselo. */
export function isBot(values: DemoFormValues): boolean {
  return values.empresa_web.trim().length > 0;
}
