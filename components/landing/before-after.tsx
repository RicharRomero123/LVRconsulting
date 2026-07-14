import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { BEFORE_AFTER } from "@/lib/content";

export function BeforeAfter() {
  return (
    <section id="antes-despues" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={BEFORE_AFTER.eyebrow}
            title={BEFORE_AFTER.title}
            subtitle={BEFORE_AFTER.subtitle}
          />
        </Reveal>

        <Reveal delay={0.1}>
          {/* Escritorio: tabla comparativa. Móvil: la misma información como tarjetas. */}
          <div className="mt-14 hidden overflow-hidden rounded-2xl border border-line bg-surface shadow-soft lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Comparación entre operar sin sistema y operar con Tesela
              </caption>
              <thead>
                <tr className="border-b border-line bg-canvas/70">
                  <th
                    scope="col"
                    className="w-[18%] px-6 py-4 text-xs font-bold uppercase tracking-wide text-ink-subtle"
                  >
                    En tu operación
                  </th>
                  <th scope="col" className="w-[41%] px-6 py-4">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-ink-muted">
                      <Icon name="MessageSquare" className="h-4 w-4" />
                      Antes: WhatsApp, Excel y memoria
                    </span>
                  </th>
                  <th scope="col" className="w-[41%] bg-brand-soft/60 px-6 py-4">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-brand-dark">
                      <Icon name="FolderKanban" className="h-4 w-4" />
                      Después: con Tesela
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {BEFORE_AFTER.rows.map((row) => (
                  <tr
                    key={row.concept}
                    className="border-b border-line last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-6 py-5 align-top text-sm font-semibold text-ink"
                    >
                      {row.concept}
                    </th>
                    <td className="px-6 py-5 align-top text-sm leading-relaxed text-ink-muted">
                      {row.before}
                    </td>
                    <td className="bg-brand-soft/30 px-6 py-5 align-top text-sm leading-relaxed text-ink">
                      <span className="flex gap-2.5">
                        <Icon
                          name="Check"
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          strokeWidth={2.5}
                        />
                        {row.after}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-12 flex flex-col gap-4 lg:hidden">
            {BEFORE_AFTER.rows.map((row) => (
              <li
                key={row.concept}
                className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft"
              >
                <h3 className="border-b border-line bg-canvas/70 px-5 py-3 font-display text-sm font-bold text-ink">
                  {row.concept}
                </h3>

                <div className="flex flex-col gap-4 p-5">
                  <div>
                    <p className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ink-subtle">
                      <Icon name="MessageSquare" className="h-3.5 w-3.5" />
                      Antes
                    </p>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {row.before}
                    </p>
                  </div>

                  <div className="rounded-xl bg-brand-soft/50 p-4">
                    <p className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-dark">
                      <Icon name="FolderKanban" className="h-3.5 w-3.5" />
                      Después
                    </p>
                    <p className="text-sm leading-relaxed text-ink">{row.after}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
