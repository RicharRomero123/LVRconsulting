import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Isotipo } from "@/components/brand/logo";

/**
 * Chrome compartido de los mockups del producto.
 *
 * No imita un navegador (nada de barra de URL ni semáforo de macOS): imita la
 * ventana de la propia app —barra de sección + usuario— para que el visitante
 * lea "esto es Tesela", no "esto es una captura".
 *
 * Todos los mockups son presentacionales puros: sin "use client", sin estado,
 * sin handlers. Se pueden renderizar en el servidor.
 */

export type Tone = "brand" | "success" | "warning" | "danger" | "accent" | "neutral";

const PILL_TONES: Record<Tone, string> = {
  brand: "bg-brand-soft text-brand-dark ring-brand/15",
  accent: "bg-accent/10 text-accent-ink ring-accent/20",
  success: "bg-success/10 text-success-ink ring-success/20",
  warning: "bg-warning/12 text-warning-ink ring-warning/25",
  danger: "bg-danger/10 text-danger-ink ring-danger/20",
  neutral: "bg-canvas text-ink-muted ring-line",
};

const DOT_TONES: Record<Tone, string> = {
  brand: "bg-brand",
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  neutral: "bg-ink-subtle",
};

/** Variante para pills sobre fondos ya tintados (p. ej. una caja brand-soft). */
const PILL_SURFACE: Record<Tone, string> = {
  brand: "bg-surface text-brand-dark ring-brand/25",
  accent: "bg-surface text-accent-ink ring-accent/25",
  success: "bg-surface text-success-ink ring-success/25",
  warning: "bg-surface text-warning-ink ring-warning/30",
  danger: "bg-surface text-danger-ink ring-danger/25",
  neutral: "bg-surface text-ink-muted ring-line",
};

/** Etiqueta de estado. El punto de color hace el estado legible sin depender solo del color del texto. */
export function StatusPill({
  tone = "neutral",
  children,
  dot = true,
  variant = "soft",
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  dot?: boolean;
  /** `surface` = fondo blanco: úsalo cuando la pill va sobre una caja ya tintada. */
  variant?: "soft" | "surface";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ring-1 ring-inset",
        variant === "surface" ? PILL_SURFACE[tone] : PILL_TONES[tone],
        className,
      )}
    >
      {dot ? (
        <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", DOT_TONES[tone])} />
      ) : null}
      {children}
    </span>
  );
}

/** Barra de progreso. `value` es 0–100. */
export function ProgressBar({
  value,
  tone = "brand",
  className,
  size = "md",
}: {
  value: number;
  tone?: Tone;
  className?: string;
  size?: "sm" | "md";
}) {
  const pct = Math.max(0, Math.min(100, value));
  const fill: Record<Tone, string> = {
    brand: "bg-brand",
    accent: "bg-accent",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-danger",
    neutral: "bg-ink-subtle",
  };

  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "w-full overflow-hidden rounded-full bg-line",
        size === "sm" ? "h-1.5" : "h-2",
        className,
      )}
    >
      <div
        className={cn("h-full rounded-full", fill[tone])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/**
 * Avatar de iniciales: nada de fotos de stock.
 * El tamaño es una prop (no una clase suelta) para no pisar utilidades con `cn`.
 */
const AVATAR_SIZES = {
  sm: "h-5 w-5 text-[9px]",
  md: "h-7 w-7 text-[11px]",
  lg: "h-10 w-10 text-xs sm:h-11 sm:w-11 sm:text-sm",
} as const;

export function Avatar({
  initials,
  tone = "brand",
  size = "md",
  className,
}: {
  initials: string;
  tone?: Tone;
  size?: keyof typeof AVATAR_SIZES;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold ring-1 ring-inset",
        PILL_TONES[tone],
        AVATAR_SIZES[size],
        className,
      )}
    >
      {initials}
    </span>
  );
}

/**
 * Tarjeta interior de un mockup. Bordes suaves; la sombra fuerte la carga el frame.
 *
 * `flush` quita el padding (para listas y tablas que llegan al borde) y `variant`
 * cambia el color: NO se pasan clases en conflicto por `className`, porque `cn` no
 * resuelve conflictos de Tailwind — el orden lo decide la hoja de estilos, no el string.
 */
export function Panel({
  children,
  className,
  flush = false,
  variant = "plain",
}: {
  children: ReactNode;
  className?: string;
  flush?: boolean;
  variant?: "plain" | "brand";
}) {
  return (
    <div
      className={cn(
        "rounded-xl border",
        variant === "brand"
          ? "border-brand/20 bg-brand-soft/60"
          : "border-line bg-surface",
        flush ? "" : "p-3 sm:p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Cabecera de una tarjeta interior: título a la izquierda, meta discreta a la derecha. */
export function PanelHeading({
  title,
  meta,
  className,
}: {
  title: ReactNode;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    // <p>, no <h4>: es el título de una interfaz simulada. Como encabezado real
    // rompía el esquema del documento (h1 del hero → h4) y confundía al crawler.
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <p className="text-xs font-semibold tracking-tight text-ink sm:text-sm">
        {title}
      </p>
      {meta ? (
        <span className="text-[11px] font-medium text-ink-subtle">{meta}</span>
      ) : null}
    </div>
  );
}

/** Etiqueta pequeña en mayúsculas para campos de ficha. */
export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="block text-[10px] font-semibold tracking-[0.08em] text-ink-subtle uppercase">
      {children}
    </span>
  );
}

export function MockupFrame({
  title,
  subtitle,
  children,
  className,
  /** Iniciales del usuario de la sesión. Por defecto el estudio; el portal usa las del tesista. */
  user = "EA",
  userTone = "brand",
  instance,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  user?: string;
  userTone?: Tone;
  /**
   * Distingue dos copias del MISMO mockup en la página (el dashboard vive a la vez
   * en el hero y en la pestaña activa del tour). Sin esto los ids de los gradientes
   * SVG del isotipo se duplican en el DOM.
   */
  instance?: string;
}) {
  return (
    /**
     * Toda la ventana simulada es decorativa para un lector de pantalla: son datos
     * ficticios y cientos de nodos sin valor narrativo. La alternativa textual la da
     * la sección que la contiene (titular + descripción), que sí se lee.
     */
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-surface shadow-panel",
        className,
      )}
    >
      {/* Barra de app: sección actual + estado de la cuenta. */}
      <div className="flex items-center gap-3 border-b border-line bg-canvas/80 px-3 py-2.5 sm:px-4">
        <Isotipo
          className="h-5 w-5 shrink-0"
          id={`frame-${slug(title)}${instance ? `-${instance}` : ""}`}
        />

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold tracking-tight text-ink sm:text-[13px]">
            {title}
          </p>
          {subtitle ? (
            <p className="truncate text-[10px] text-ink-subtle sm:text-[11px]">
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* Chips decorativos de la barra: buscador + notificación. Solo en pantallas medianas. */}
        <span className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] text-ink-subtle sm:inline-flex">
          <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
            <circle
              cx="7"
              cy="7"
              r="4.25"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M10.2 10.2 13.5 13.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          Buscar
        </span>

        <span className="relative hidden sm:inline-flex">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-ink-muted">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M4 6.5a4 4 0 1 1 8 0c0 2.2.5 3.2 1 3.8H3c.5-.6 1-1.6 1-3.8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M6.6 12.3a1.5 1.5 0 0 0 2.8 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-brand ring-2 ring-canvas" />
        </span>

        <Avatar initials={user} tone={userTone} />
      </div>

      <div className="bg-canvas p-3 sm:p-4">{children}</div>
    </div>
  );
}

/** Id estable para los gradientes SVG del isotipo: evita colisiones si hay varios mockups en la página. */
function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
