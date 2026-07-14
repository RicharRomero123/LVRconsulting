/**
 * Une clases condicionales sin dependencias externas (clsx/tailwind-merge no son necesarios aquí:
 * los componentes nunca reciben clases en conflicto porque las variantes se resuelven con mapas).
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Formatea un monto en soles peruanos. */
export function formatSoles(amount: number): string {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
