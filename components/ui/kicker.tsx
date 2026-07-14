import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Antetítulo de sección: una regla corta y el texto en versalitas.
 *
 * Sustituye a la píldora pastel redondeada que llevábamos antes sobre cada titular.
 * Esa píldora es el tic más reconocible de las plantillas generadas: aparece en todas,
 * no comunica nada y compite con el titular. Una regla + versalitas es lo que usa la
 * prensa y el software serio, y deja que el <h1> lleve todo el peso.
 */
export function Kicker({
  children,
  align = "left",
  tone = "brand",
  className,
}: {
  children: ReactNode;
  align?: "left" | "center";
  tone?: "brand" | "muted";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase",
        align === "center" ? "justify-center" : "justify-start",
        tone === "brand" ? "text-brand-dark" : "text-ink-subtle",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-7 shrink-0",
          tone === "brand" ? "bg-brand/45" : "bg-line",
        )}
      />
      {children}
    </p>
  );
}
