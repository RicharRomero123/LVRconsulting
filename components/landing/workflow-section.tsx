import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { WORKFLOW } from "@/lib/content";

export function WorkflowSection() {
  return (
    <section id="como-funciona" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={WORKFLOW.eyebrow}
            title={WORKFLOW.title}
            subtitle={WORKFLOW.subtitle}
          />
        </Reveal>

        <ol className="relative mt-14 flex flex-col gap-4 lg:gap-5">
          {/* Línea de conexión entre pasos: refuerza que es un flujo, no una lista. */}
          <span
            className="absolute left-[27px] top-8 bottom-8 hidden w-px bg-gradient-to-b from-brand/40 via-accent/30 to-cyan/30 sm:block"
            aria-hidden="true"
          />

          {WORKFLOW.steps.map((step, i) => (
            <Reveal
              key={step.n}
              as="li"
              delay={0.05 * i}
              className="group relative flex gap-5 rounded-2xl border border-line bg-surface p-5 shadow-soft transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
            >
              <>
                <span className="relative z-10 inline-flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-brand/15 bg-brand-soft text-brand">
                  <Icon name={step.icon} className="h-5 w-5" />
                  <span className="font-display text-[0.7rem] font-extrabold leading-none text-brand-dark">
                    {step.n}
                  </span>
                </span>

                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-8">
                  <div className="sm:flex-1">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-muted">
                      {step.text}
                    </p>
                  </div>

                  <p className="flex items-start gap-2 rounded-xl bg-canvas px-3.5 py-3 text-sm font-medium leading-snug text-ink sm:w-[16.5rem] sm:shrink-0">
                    <Icon
                      name="CheckCircle2"
                      className="mt-0.5 h-4 w-4 shrink-0 text-success-ink"
                    />
                    {step.benefit}
                  </p>
                </div>
              </>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
