import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * El fondo es una PROP, no una clase que se pasa por `className`: `cn` no resuelve
 * conflictos de Tailwind (no es `tailwind-merge`), así que pasar `bg-canvas` cuando
 * la base ya trae `bg-surface` dependería del orden de la hoja de estilos, no del string.
 *
 * `canvas` se usa cuando la tarjeta va sobre una sección blanca y necesita separarse.
 */
type Tone = "surface" | "canvas";

const TONES: Record<Tone, string> = {
  surface: "bg-surface",
  canvas: "bg-canvas/60",
};

export function Card({
  children,
  className,
  tone = "surface",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line p-6 shadow-soft",
        TONES[tone],
        interactive &&
          "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
