import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "brand" | "success" | "warning" | "neutral" | "accent";

/**
 * Etiqueta compacta. Ya NO es la píldora pastel redondeada de las plantillas:
 * esquina de 6 px, borde fino y color contenido. Se usa para marcar algo concreto
 * ("Tu equipo", "Todo incluido"), nunca como antetítulo decorativo: para eso está
 * el <Kicker>.
 */
const TONES: Record<Tone, string> = {
  brand: "bg-brand-soft text-brand-dark ring-brand/20",
  accent: "bg-accent/8 text-accent-ink ring-accent/20",
  success: "bg-success/8 text-success-ink ring-success/25",
  warning: "bg-warning/10 text-warning-ink ring-warning/30",
  neutral: "bg-canvas text-ink-muted ring-line",
};

export function Badge({
  children,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide ring-1 ring-inset",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
