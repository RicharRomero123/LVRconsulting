"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Entrada al hacer scroll. Un solo componente para toda la landing: así el
 * comportamiento de animación (y su desactivación con prefers-reduced-motion)
 * se decide en un único lugar.
 *
 * `as="li"` existe porque un <ol>/<ul> no admite un <div> entre la lista y sus
 * elementos: envolver cada <li> en un Reveal genérico producía HTML inválido.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduced = useReducedMotion();

  // Con movimiento reducido no animamos NADA: ni siquiera un fundido. Devolvemos el
  // contenido tal cual, para que nunca pueda quedarse atascado en `opacity: 0`.
  if (reduced) {
    return as === "li" ? (
      <li className={className}>{children}</li>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  // Dos returns con el JSX repetido, a propósito: extraer las props a un objeto les
  // quita el tipado contextual de `motion` (el `ease` pasaría a ser un number[] y el
  // `margin` un string genérico), y una unión `motion.li | motion.div` no es invocable.
  if (as === "li") {
    return (
      <motion.li
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
