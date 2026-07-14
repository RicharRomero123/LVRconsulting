import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { MODULES } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ModulesSection() {
  return (
    <section
      id="funcionalidades"
      className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={MODULES.eyebrow}
            title={MODULES.title}
            subtitle={MODULES.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.pillars.map((pillar, i) => (
            <Reveal
              key={pillar.id}
              delay={0.05 * i}
              // El séptimo pilar cierra la rejilla ocupando el ancho restante.
              className={cn(i === 6 && "sm:col-span-2 lg:col-span-1")}
            >
              <Card
                interactive
                tone="canvas"
                className="flex h-full flex-col gap-5"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                    <Icon name={pillar.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-ink">
                    {pillar.title}
                  </h3>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {pillar.features.map((feature) => (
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

                <p className="mt-auto border-t border-line pt-4 text-sm font-medium leading-relaxed text-ink">
                  {pillar.benefit}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
