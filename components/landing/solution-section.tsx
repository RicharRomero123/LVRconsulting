import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ProjectMockup } from "@/components/mockups/project-mockup";
import { SOLUTION } from "@/lib/content";

export function SolutionSection() {
  return (
    <section
      id="solucion"
      className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={SOLUTION.eyebrow}
            title={SOLUTION.title}
            subtitle={SOLUTION.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <ProjectMockup />
          </Reveal>

          <div className="flex flex-col gap-5">
            {SOLUTION.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.08 * i}>
                <Card interactive className="flex gap-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon name={pillar.icon} className="h-5 w-5" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-lg font-bold leading-snug text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                      {pillar.text}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
