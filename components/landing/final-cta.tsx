"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { FINAL_CTA } from "@/lib/content";
import { WHATSAPP_ENABLED, whatsappHref } from "@/lib/constants";
import { track } from "@/lib/analytics";

export function FinalCta() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-dark px-6 py-16 shadow-panel sm:px-12 lg:px-16 lg:py-20">
            {/* Halo y rejilla, en versión oscura. Discretos: no compiten con el texto. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
            />

            <div className="relative flex flex-col items-center gap-6 text-center">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-tint ring-1 ring-inset ring-white/15">
                {FINAL_CTA.eyebrow}
              </span>

              <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
                {FINAL_CTA.title}
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-brand-tint text-pretty sm:text-lg">
                {FINAL_CTA.subtitle}
              </p>

              <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Button
                  href={FINAL_CTA.ctaPrimary.href}
                  variant="inverse"
                  size="lg"
                  onClick={() => track("final_cta_clicked")}
                >
                  {FINAL_CTA.ctaPrimary.label}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>

                {WHATSAPP_ENABLED ? (
                  <Button
                    href={whatsappHref()}
                    variant="whatsapp"
                    size="lg"
                    // Solo `whatsapp_clicked`: disparar además `final_cta_clicked` inflaba
                    // la métrica del CTA primario y hacía inmedible la tasa demo → formulario.
                    onClick={() => track("whatsapp_clicked", { origen: "cta_final" })}
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {FINAL_CTA.ctaSecondary.label}
                  </Button>
                ) : null}
              </div>

              <p className="text-sm text-brand-tint/80">{FINAL_CTA.microcopy}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
