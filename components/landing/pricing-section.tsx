"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PRICING } from "@/lib/content";
import {
  PRECIO_DISPONIBLE,
  PRECIO_DISPLAY,
  WHATSAPP_ENABLED,
  whatsappHref,
} from "@/lib/constants";
import { track } from "@/lib/analytics";

const PLAN = PRICING.plan;

const CONSULTA_PRECIO =
  "Hola, quiero conocer el precio de lanzamiento de Tesela para mi negocio de asesoría de tesis.";

export function PricingSection() {
  return (
    <section id="precio" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={PRICING.eyebrow}
            title={PRICING.title}
            subtitle={PRICING.subtitle}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-brand/20 bg-surface shadow-panel">
            <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              {/* Columna del precio */}
              <div className="flex flex-col gap-6 border-b border-line bg-brand-soft/60 p-8 lg:border-b-0 lg:border-r lg:p-10">
                <div className="flex flex-col items-start gap-3">
                  <Badge tone="brand">{PLAN.badge}</Badge>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {PLAN.name}
                  </h3>
                </div>

                <div>
                  {PRECIO_DISPONIBLE ? (
                    <p className="flex items-end gap-2">
                      <span className="tabular font-display text-5xl font-extrabold leading-none text-ink">
                        {PRECIO_DISPLAY}
                      </span>
                      <span className="pb-1 text-sm font-medium text-ink-muted">
                        {PLAN.period}
                      </span>
                    </p>
                  ) : (
                    // Sin precio confirmado no inventamos una cifra: la invitación
                    // es a consultarlo. `NEXT_PUBLIC_PRECIO_MENSUAL` activa el número.
                    <p className="font-display text-3xl font-extrabold leading-tight text-ink text-balance">
                      Solicita el precio de lanzamiento
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {PLAN.note}
                  </p>
                </div>

                <div className="mt-auto flex flex-col gap-3 pt-2">
                  <Button
                    href={PLAN.ctaPrimary.href}
                    size="lg"
                    onClick={() => track("pricing_demo_clicked")}
                  >
                    {PLAN.ctaPrimary.label}
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Button>

                  {WHATSAPP_ENABLED ? (
                    <Button
                      href={whatsappHref(CONSULTA_PRECIO)}
                      variant="secondary"
                      size="lg"
                      onClick={() => {
                        track("pricing_price_requested");
                        track("whatsapp_clicked", { origen: "precio" });
                      }}
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      {PLAN.ctaSecondary.label}
                    </Button>
                  ) : (
                    <Button
                      href="#solicitar-demo"
                      variant="secondary"
                      size="lg"
                      onClick={() => track("pricing_price_requested")}
                    >
                      {PLAN.ctaSecondary.label}
                    </Button>
                  )}

                  <p className="text-xs leading-relaxed text-ink-subtle">
                    {PLAN.microcopy}
                  </p>
                </div>
              </div>

              {/* Columna de lo que incluye */}
              <div className="p-8 lg:p-10">
                <h4 className="font-display text-sm font-bold uppercase tracking-wide text-ink-subtle">
                  Todo esto viene incluido
                </h4>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {PLAN.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Icon
                        name="Check"
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        strokeWidth={2.5}
                      />
                      <span className="text-sm leading-snug text-ink-muted">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 flex gap-2.5 rounded-xl bg-canvas p-4 text-xs leading-relaxed text-ink-muted">
                  <Icon
                    name="ShieldCheck"
                    className="mt-0.5 h-4 w-4 shrink-0 text-success-ink"
                  />
                  Un solo plan mensual. Sin módulos que se cobran aparte y sin pago
                  anual.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
