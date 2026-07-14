import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { ROLES } from "@/lib/content";
import { cn } from "@/lib/utils";

export function RolesSection() {
  return (
    <section
      id="roles"
      className="scroll-mt-24 border-y border-line bg-surface py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={ROLES.eyebrow}
            title={ROLES.title}
            subtitle={ROLES.subtitle}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-start">
          {ROLES.roles.map((role, i) => (
            <Reveal
              key={role.name}
              delay={0.08 * i}
              className={cn(role.highlight && "lg:-mt-4")}
            >
              <article
                className={cn(
                  "flex h-full flex-col gap-5 rounded-2xl border p-6 sm:p-7",
                  role.highlight
                    ? "border-brand/25 bg-brand-soft/50 shadow-lift"
                    : "border-line bg-canvas/60 shadow-soft",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-xl",
                      role.highlight
                        ? "bg-brand text-white"
                        : "bg-surface text-brand ring-1 ring-line",
                    )}
                  >
                    <Icon name={role.icon} className="h-6 w-6" />
                  </span>
                  {role.highlight ? <Badge tone="brand">Tu equipo</Badge> : null}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {role.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-dark">
                    {role.tagline}
                  </p>
                </div>

                <ul className="flex flex-col gap-3">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <Icon
                        name="Check"
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          role.highlight ? "text-brand" : "text-ink-subtle",
                        )}
                        strokeWidth={2.5}
                      />
                      <span className="text-sm leading-snug text-ink-muted">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
