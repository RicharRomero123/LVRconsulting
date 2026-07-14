"use client";

import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Kicker } from "@/components/ui/kicker";
import { Icon } from "@/components/ui/icon";
import { DashboardMockup } from "@/components/mockups/dashboard-mockup";
import { HERO, TRUST_BAR } from "@/lib/content";
import { track } from "@/lib/analytics";

/**
 * El hero NO usa `motion`: su entrada es CSS (`.animate-rise` en globals.css).
 * El <h1> es el elemento LCP y `motion` lo serializaba con `opacity: 0` inline en el
 * HTML del servidor, así que la portada no pintaba hasta hidratar. Con CSS el texto
 * llega visible al primer frame y la animación es puro compositor.
 * Solo queda "use client" por los `track()` de los CTA.
 *
 * Nada de halo violeta detrás del mockup, titular con degradado ni píldora pastel
 * de antetítulo: son los tres tics que hacen que una landing se lea como plantilla.
 * El énfasis del titular es color sólido de marca; el fondo, una rejilla tenue.
 */
const DELAY = {
  kicker: "0ms",
  headline: "70ms",
  subheadline: "140ms",
  ctas: "210ms",
  microcopy: "270ms",
  mockup: "160ms",
  trust: "340ms",
} as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-14 sm:pt-14 lg:pt-16 lg:pb-20">
      {/* Rejilla técnica: un plano de trabajo, no un resplandor de color. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        aria-hidden="true"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="flex flex-col items-start gap-5">
            <div className="animate-rise" style={{ animationDelay: DELAY.kicker }}>
              <Kicker>{HERO.eyebrow}</Kicker>
            </div>

            <h1
              className="animate-rise font-display text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.35rem]"
              style={{ animationDelay: DELAY.headline }}
            >
              {HERO.headline}{" "}
              <span className="text-brand">{HERO.headlineHighlight}</span>
            </h1>

            <p
              className="animate-rise max-w-xl text-base leading-relaxed text-ink-muted text-pretty sm:text-lg"
              style={{ animationDelay: DELAY.subheadline }}
            >
              {HERO.subheadline}
            </p>

            <div
              className="animate-rise mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
              style={{ animationDelay: DELAY.ctas }}
            >
              <Button
                href={HERO.ctaPrimary.href}
                size="lg"
                onClick={() => track("hero_demo_clicked")}
              >
                {HERO.ctaPrimary.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={HERO.ctaSecondary.href}
                variant="secondary"
                size="lg"
                onClick={() => track("hero_product_tour_clicked")}
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                {HERO.ctaSecondary.label}
              </Button>
            </div>

            <p
              className="animate-rise text-sm leading-relaxed text-ink-subtle"
              style={{ animationDelay: DELAY.microcopy }}
            >
              {HERO.microcopy}
            </p>
          </div>

          <div className="animate-rise relative" style={{ animationDelay: DELAY.mockup }}>
            <DashboardMockup />
          </div>
        </div>

        {/**
         * Barra de confianza: hechos verificables del producto, no logotipos inventados.
         * Va como una franja de filetes —lo que usaría una ficha técnica—, no como cinco
         * tarjetitas con iconos de colores.
         */}
        <ul
          className="animate-rise mt-14 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-5"
          style={{ animationDelay: DELAY.trust }}
        >
          {TRUST_BAR.items.map((item) => (
            <li
              key={item.label}
              className="flex items-start gap-2.5 border-b border-line py-4 sm:border-b-0 lg:border-r lg:border-b-0 lg:px-5 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <Icon
                name={item.icon}
                className="mt-px h-4 w-4 shrink-0 text-ink-subtle"
                strokeWidth={1.6}
              />
              <span className="text-[0.8125rem] leading-snug font-medium text-ink-muted">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
