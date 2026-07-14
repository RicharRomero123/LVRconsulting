"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_ENABLED, whatsappHref } from "@/lib/constants";
import { track } from "@/lib/analytics";

/**
 * Botón flotante de WhatsApp. Solo existe si hay número configurado
 * (NEXT_PUBLIC_WHATSAPP_NUMBER): nunca dejamos un botón sin destino.
 *
 * Aparece tras el primer scroll (para no tapar el hero) y se RETIRA cuando el
 * formulario de demostración entra en pantalla: en móvil se superponía justo
 * encima del botón de enviar, es decir, tapaba la conversión principal.
 */
export function WhatsAppButton() {
  const [scrolled, setScrolled] = useState(false);
  const [formularioVisible, setFormularioVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!WHATSAPP_ENABLED) return;

    const onScroll = () => setScrolled(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!WHATSAPP_ENABLED) return;

    const formulario = document.getElementById("solicitar-demo");
    if (!formulario) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFormularioVisible(entry?.isIntersecting ?? false),
      { threshold: 0 },
    );

    observer.observe(formulario);
    return () => observer.disconnect();
  }, []);

  if (!WHATSAPP_ENABLED) return null;

  const visible = scrolled && !formularioVisible;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_clicked", { origen: "boton_flotante" })}
          aria-label="Hablar por WhatsApp"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: reduced ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] px-5 text-sm font-bold text-[#04371c] shadow-lift transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:bottom-8 sm:right-8"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" strokeWidth={2} />
          <span className="hidden sm:inline">Hablar por WhatsApp</span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
