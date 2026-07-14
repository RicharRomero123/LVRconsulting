"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/lib/content";
import { WHATSAPP_ENABLED, whatsappHref } from "@/lib/constants";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number, question: string) => {
    const isOpening = openIndex !== index;
    setOpenIndex(isOpening ? index : null);
    if (isOpening) track("faq_opened", { pregunta: question });
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow={FAQ.eyebrow}
                title={FAQ.title}
                subtitle={FAQ.subtitle}
                align="left"
              />

              {WHATSAPP_ENABLED ? (
                <Button
                  href={whatsappHref()}
                  variant="secondary"
                  className="mt-8"
                  onClick={() => track("whatsapp_clicked", { origen: "faq" })}
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Resolver mi duda por WhatsApp
                </Button>
              ) : (
                <Button href="#solicitar-demo" variant="secondary" className="mt-8">
                  Escríbenos tu duda
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="flex flex-col gap-3">
              {FAQ.items.map((item, i) => {
                const open = openIndex === i;
                return (
                  <li
                    key={item.q}
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-canvas/60 transition-colors duration-200",
                      open ? "border-brand/30 bg-brand-soft/40" : "border-line",
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-boton-${i}`}
                        onClick={() => toggle(i, item.q)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:text-brand-dark sm:px-6 sm:py-5"
                      >
                        <span className="font-display text-[0.98rem] font-bold leading-snug text-ink sm:text-base">
                          {item.q}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-5 w-5 shrink-0 text-brand transition-transform duration-300 motion-reduce:transition-none",
                            open && "rotate-180",
                          )}
                        />
                      </button>
                    </h3>

                    {/**
                     * La respuesta vive SIEMPRE en el DOM, colapsada con grid (0fr → 1fr).
                     * Montarla solo al abrirla dejaba al crawler con 15 preguntas sin
                     * respuesta, mientras el JSON-LD de FAQPage sí las declaraba: contenido
                     * estructurado que no existe en la página. Además, animar `grid-template-rows`
                     * en CSS evita el reflow por frame que provocaba animar `height`.
                     */}
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-boton-${i}`}
                      aria-hidden={!open}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-ink-muted sm:px-6 sm:pb-6">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
