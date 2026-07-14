import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { BENEFITS } from "@/lib/content";

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={BENEFITS.eyebrow}
            title={BENEFITS.title}
            subtitle={BENEFITS.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.items.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <Card interactive tone="canvas" className="flex h-full flex-col gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
