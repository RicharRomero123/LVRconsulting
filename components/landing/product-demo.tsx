"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { DashboardMockup } from "@/components/mockups/dashboard-mockup";
import { ProjectMockup } from "@/components/mockups/project-mockup";
import { MilestonesMockup } from "@/components/mockups/milestones-mockup";
import { DeliverablesMockup } from "@/components/mockups/deliverables-mockup";
import { MeetingsMockup } from "@/components/mockups/meetings-mockup";
import { FinancesMockup } from "@/components/mockups/finances-mockup";
import { ClientPortalMockup } from "@/components/mockups/client-portal-mockup";
import { PRODUCT_DEMO } from "@/lib/content";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * `instance` distingue esta copia del mockup de la que ya vive en otra sección: el
 * dashboard se monta a la vez aquí y en el hero, y el expediente aquí y en la sección
 * de solución. Sin el sufijo, sus gradientes SVG comparten `id` en el mismo documento.
 */
type MockupProps = { instance?: string };

const MOCKUPS: Record<string, (props: MockupProps) => ReactNode> = {
  dashboard: DashboardMockup,
  proyecto: ProjectMockup,
  hitos: MilestonesMockup,
  entregables: DeliverablesMockup,
  reuniones: MeetingsMockup,
  finanzas: FinancesMockup,
  portal: ClientPortalMockup,
};

const TABS = PRODUCT_DEMO.tabs;

export function ProductDemo() {
  const [activeId, setActiveId] = useState<string>(TABS[0].id);
  const reduced = useReducedMotion();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const Mockup = MOCKUPS[active.id] ?? DashboardMockup;

  const selectTab = (id: string) => {
    if (id === activeId) return;
    setActiveId(id);
    track("product_tab_viewed", { tab: id });
  };

  // Flechas para moverse entre pestañas, como espera un lector de pantalla.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();

    const i = TABS.findIndex((t) => t.id === activeId);
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % TABS.length
        : e.key === "ArrowLeft"
          ? (i - 1 + TABS.length) % TABS.length
          : e.key === "Home"
            ? 0
            : TABS.length - 1;

    const tab = TABS[next];
    if (!tab) return;

    selectTab(tab.id);
    tabRefs.current[tab.id]?.focus();
  };

  return (
    <section id="demo" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={PRODUCT_DEMO.eyebrow}
            title={PRODUCT_DEMO.title}
            subtitle={PRODUCT_DEMO.subtitle}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12">
            {/* En móvil la lista de pestañas se desliza en su propio carril:
                nunca provoca scroll horizontal en la página. */}
            <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
              <div
                role="tablist"
                aria-label="Pantallas del producto"
                className="inline-flex min-w-full gap-1 rounded-2xl border border-line bg-surface p-1.5 shadow-soft sm:min-w-0"
              >
                {TABS.map((tab) => {
                  const selected = tab.id === activeId;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      role="tab"
                      id={`tab-${tab.id}`}
                      type="button"
                      aria-selected={selected}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectTab(tab.id)}
                      onKeyDown={onKeyDown}
                      className={cn(
                        "relative inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200",
                        selected
                          ? "text-white"
                          : "text-ink-muted hover:bg-brand-soft hover:text-brand-dark",
                      )}
                    >
                      {/**
                       * El fondo va SIN z-index negativo: con `-z-10` salía del contexto
                       * de apilamiento del botón y quedaba detrás del fondo blanco de la
                       * barra, así que el texto blanco de la pestaña activa desaparecía.
                       * El contenido se pone por encima con `z-10` sobre el mismo fondo.
                       *
                       * Con movimiento reducido, un span estático: un `spring` ignora
                       * `duration`, así que el fondo seguía saltando de pestaña.
                       */}
                      {selected && reduced ? (
                        <span className="absolute inset-0 rounded-lg bg-brand" />
                      ) : null}
                      {selected && !reduced ? (
                        <motion.span
                          layoutId="tab-activa"
                          className="absolute inset-0 rounded-lg bg-brand"
                          transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}
                        />
                      ) : null}
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <Icon name={tab.icon} className="h-4 w-4 shrink-0" />
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              tabIndex={0}
              className="mt-8 grid items-start gap-8 rounded-3xl lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-12"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`texto-${active.id}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduced ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-4 lg:pt-6"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <Icon name={active.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-bold leading-snug text-ink text-balance">
                    {active.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-ink-muted text-pretty">
                    {active.text}
                  </p>
                  <p className="mt-2 text-xs font-medium text-ink-subtle">
                    Datos de demostración. El flujo es el del producto real.
                  </p>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`mockup-${active.id}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: reduced ? 0.15 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Mockup instance="tour" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* El visitante acaba de ver el producto: aquí es donde decide, no diez
                secciones más abajo. Sin este CTA, el tour no tenía salida. */}
            <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-line bg-surface px-6 py-8 text-center shadow-soft sm:px-10">
              <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                {PRODUCT_DEMO.cta.title}
              </h3>
              <p className="max-w-xl text-[0.95rem] leading-relaxed text-ink-muted text-pretty">
                {PRODUCT_DEMO.cta.text}
              </p>
              <Button
                href={PRODUCT_DEMO.cta.href}
                size="lg"
                className="mt-1"
                onClick={() => track("demo_section_cta_clicked", { tab: active.id })}
              >
                {PRODUCT_DEMO.cta.label}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
