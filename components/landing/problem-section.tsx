import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { PROBLEM } from "@/lib/content";

export function ProblemSection() {
  return (
    <section id="problema" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={PROBLEM.eyebrow}
            title={PROBLEM.title}
            subtitle={PROBLEM.subtitle}
          />
        </Reveal>

        {/* Comparativa: el desorden a la izquierda, la operación centralizada a la derecha. */}
        <div className="relative mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-danger/10 text-danger-ink">
                  <Icon name="MessageSquare" className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  {PROBLEM.chaos.title}
                </h3>
              </div>

              <ul className="mt-6 flex flex-col gap-4">
                {PROBLEM.chaos.items.map((item) => (
                  <li key={item.text} className="flex gap-3">
                    <Icon
                      name={item.icon}
                      className="mt-0.5 h-5 w-5 shrink-0 text-ink-subtle"
                    />
                    <span className="text-[0.95rem] leading-relaxed text-ink-muted">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Flecha de tránsito entre los dos lados. Decorativa. */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
            aria-hidden="true"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-brand shadow-lift">
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-brand/20 bg-brand-soft/50 p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3 border-b border-brand/15 pb-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
                  <Icon name="FolderKanban" className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  {PROBLEM.order.title}
                </h3>
              </div>

              <ul className="mt-6 flex flex-col gap-4">
                {PROBLEM.order.items.map((item) => (
                  <li key={item.text} className="flex gap-3">
                    <Icon
                      name={item.icon}
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                    />
                    <span className="text-[0.95rem] leading-relaxed text-ink">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
