import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { SECURITY } from "@/lib/content";

export function SecuritySection() {
  return (
    <section id="seguridad" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={SECURITY.eyebrow}
            title={SECURITY.title}
            subtitle={SECURITY.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECURITY.items.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 shadow-soft">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan-ink">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 flex max-w-3xl gap-3 rounded-2xl border border-line bg-canvas p-5 text-sm leading-relaxed text-ink-muted">
            <Icon
              name="ShieldCheck"
              className="mt-0.5 h-5 w-5 shrink-0 text-ink-subtle"
            />
            {SECURITY.disclaimer}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
