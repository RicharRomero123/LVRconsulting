import {
  DASHBOARD_AGENDA,
  DASHBOARD_ATENCION,
  DASHBOARD_KPIS,
} from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import {
  Avatar,
  MockupFrame,
  Panel,
  PanelHeading,
  StatusPill,
  type Tone,
} from "./frame";

/**
 * Mockup del HERO. Es el más denso de los siete: KPIs + bandeja de atención + agenda.
 * Debe leerse como el panel real de una asesoría con 18 proyectos abiertos.
 */

const KPI_ACCENT: Record<Tone, { bar: string; chip: string; spark: string }> = {
  brand: { bar: "bg-brand", chip: "bg-brand-soft text-brand-dark", spark: "text-brand" },
  warning: {
    bar: "bg-warning",
    chip: "bg-warning/12 text-warning-ink",
    spark: "text-warning",
  },
  accent: { bar: "bg-accent", chip: "bg-accent/10 text-accent-ink", spark: "text-accent" },
  success: {
    bar: "bg-success",
    chip: "bg-success/10 text-success-ink",
    spark: "text-success",
  },
  danger: { bar: "bg-danger", chip: "bg-danger/10 text-danger-ink", spark: "text-danger" },
  neutral: { bar: "bg-ink-subtle", chip: "bg-canvas text-ink-muted", spark: "text-ink-subtle" },
};

/** Micro-gráfico de 12 semanas. Trazo original, sin librería de charts. */
function Sparkline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 20"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-16", className)}
      preserveAspectRatio="none"
    >
      <path
        d="M1 15.5 8 13 15 14.5 22 9.5 29 11 36 6.5 43 8 50 4 57 5.5 63 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

function iniciales(nombre: string) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

export function DashboardMockup({ instance }: { instance?: string } = {}) {
  return (
    <MockupFrame
      title="Panel general"
      subtitle="Estudio Aula · lunes 14 de julio"
      instance={instance}
    >
      <div className="space-y-3">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {DASHBOARD_KPIS.map((kpi) => {
            const a = KPI_ACCENT[kpi.tone as Tone];
            return (
              <div
                key={kpi.label}
                className="relative overflow-hidden rounded-xl border border-line bg-surface p-3 shadow-soft"
              >
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 w-[3px] rounded-r-full",
                    a.bar,
                  )}
                />
                <p className="pl-1.5 text-[11px] leading-tight font-medium text-ink-muted">
                  {kpi.label}
                </p>
                <div className="mt-1 flex items-end justify-between gap-2 pl-1.5">
                  <span className="tabular font-display text-2xl leading-none font-extrabold text-ink sm:text-[28px]">
                    {kpi.value}
                  </span>
                  <Sparkline className={cn("hidden sm:block", a.spark)} />
                </div>
                <p className="mt-2 truncate pl-1.5 text-[10px] text-ink-subtle sm:text-[11px]">
                  {kpi.hint}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-3 lg:grid-cols-5">
          {/* Requiere tu atención hoy */}
          <Panel flush className="lg:col-span-3">
            <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Requiere tu atención hoy" />
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
                {DASHBOARD_ATENCION.length} pendientes
              </span>
            </div>

            <ul className="divide-y divide-line">
              {DASHBOARD_ATENCION.map((item) => (
                <li
                  key={item.cliente}
                  className="flex items-start gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-4"
                >
                  <Avatar
                    initials={iniciales(item.cliente)}
                    tone={item.tone as Tone}
                    className="mt-0.5"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-ink sm:text-[13px]">
                        {item.cliente}
                      </p>
                      <StatusPill tone={item.tone as Tone}>{item.estado}</StatusPill>
                    </div>
                    <p className="truncate text-[11px] text-ink-subtle">
                      {item.proyecto}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-ink-muted">
                      {item.detalle}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          {/* Agenda del día */}
          <Panel flush className="lg:col-span-2">
            <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Agenda de hoy" />
              <span className="text-[10px] font-medium text-ink-subtle">14 jul</span>
            </div>

            <ol className="relative px-3 py-3 sm:px-4">
              {/* Línea de conexión entre las citas del día. */}
              <span
                aria-hidden="true"
                className="absolute top-5 bottom-5 left-[1.32rem] w-px bg-line sm:left-[1.57rem]"
              />

              {DASHBOARD_AGENDA.map((cita, i) => {
                const esProxima = i === DASHBOARD_AGENDA.length - 1;
                return (
                  <li key={cita.hora} className="relative flex gap-3 pb-3 last:pb-0">
                    <span
                      className={cn(
                        "relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-surface",
                        esProxima ? "bg-brand" : "bg-line",
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="tabular text-[11px] font-semibold text-ink-muted">
                          {cita.hora}
                        </p>
                        {esProxima ? (
                          <StatusPill tone="brand" dot={false}>
                            Siguiente
                          </StatusPill>
                        ) : (
                          <span className="text-[10px] font-medium text-ink-subtle">
                            Realizada
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs font-semibold text-ink">
                        {cita.titulo}
                      </p>
                      <p className="truncate text-[11px] text-ink-subtle">
                        {cita.cliente}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="border-t border-line px-3 py-2.5 sm:px-4">
              <p className="text-[11px] text-ink-muted">
                <span className="font-semibold text-ink">3 reuniones</span> · recordatorios
                enviados
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </MockupFrame>
  );
}
