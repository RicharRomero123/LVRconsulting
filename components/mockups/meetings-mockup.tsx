import { REUNIONES } from "@/lib/demo-data";
import { Avatar, MockupFrame, Panel, PanelHeading, StatusPill } from "./frame";

/**
 * Reuniones: la próxima sesión con su agenda, los acuerdos de la anterior
 * (para que nada se pierda entre una reunión y otra) y la cola de lo que viene.
 */

function iniciales(nombre: string) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

export function MeetingsMockup() {
  const { proxima, anterior, proximas } = REUNIONES;

  return (
    <MockupFrame title="Reuniones" subtitle="Agenda del estudio · julio">
      <div className="grid gap-3 lg:grid-cols-5">
        {/* Próxima reunión */}
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-xl border border-brand/20 bg-surface shadow-soft">
            <div className="flex items-center justify-between gap-2 border-b border-brand/15 bg-brand-soft px-3 py-2 sm:px-4">
              <span className="text-[10px] font-semibold tracking-[0.08em] text-brand-dark uppercase">
                Próxima reunión
              </span>
              <StatusPill tone="brand" dot={false} variant="surface">
                En 4 días
              </StatusPill>
            </div>

            <div className="p-3 sm:p-4">
              <div className="flex items-start gap-3">
                {/* Bloque de fecha tipo calendario. */}
                <div className="w-12 shrink-0 overflow-hidden rounded-lg border border-line text-center">
                  <p className="bg-brand py-0.5 text-[9px] font-bold tracking-wide text-surface uppercase">
                    Jul
                  </p>
                  <p className="tabular bg-surface py-1 font-display text-lg leading-none font-extrabold text-ink">
                    18
                  </p>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold tracking-tight text-ink sm:text-base">
                    {proxima.titulo}
                  </p>
                  <p className="tabular mt-1 text-[11px] font-medium text-ink-muted sm:text-xs">
                    {proxima.fecha} · {proxima.hora} · {proxima.duracion}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <StatusPill tone="accent" dot={false}>
                      {proxima.modalidad}
                    </StatusPill>
                    <span className="flex items-center gap-1.5">
                      {proxima.participantes.map((p) => (
                        <span key={p} className="flex items-center gap-1">
                          <Avatar initials={iniciales(p)} tone="neutral" size="sm" />
                          <span className="hidden text-[11px] text-ink-muted sm:inline">
                            {p}
                          </span>
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              </div>

              {/* Agenda */}
              <div className="mt-3 rounded-lg border border-line bg-canvas p-2.5">
                <p className="text-[10px] font-semibold tracking-[0.08em] text-ink-subtle uppercase">
                  Agenda
                </p>
                <ol className="mt-1.5 space-y-1.5">
                  {proxima.agenda.map((punto, i) => (
                    <li key={punto} className="flex items-start gap-2">
                      <span className="tabular mt-px inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[9px] font-bold text-brand-dark">
                        {i + 1}
                      </span>
                      <span className="text-[11px] leading-snug text-ink-muted sm:text-xs">
                        {punto}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-ink-subtle">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
                  <path
                    d="M4 6.6a4 4 0 1 1 8 0c0 2.3.5 3.3 1.1 4H2.9c.6-.7 1.1-1.7 1.1-4Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.6 12.9a1.6 1.6 0 0 0 2.8 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
                {proxima.recordatorio}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-2">
          {/* Acuerdos de la reunión anterior */}
          <Panel flush>
            <div className="border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Acuerdos anteriores" meta={anterior.fecha} />
              <p className="mt-0.5 truncate text-[11px] text-ink-subtle">
                {anterior.titulo}
              </p>
            </div>

            <ul className="space-y-2 px-3 py-3 sm:px-4">
              {anterior.acuerdos.map((acuerdo) => (
                <li key={acuerdo} className="flex items-start gap-2">
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success/12 text-success-ink">
                    <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
                      <path
                        d="m4 8.4 2.7 2.6L12 5.4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[11px] leading-snug text-ink-muted">
                    {acuerdo}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          {/* Próximas reuniones */}
          <Panel flush>
            <div className="border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Próximas reuniones" meta="Esta semana" />
            </div>

            <ul className="divide-y divide-line">
              {proximas.map((r) => (
                <li
                  key={r.fecha}
                  className="flex items-center gap-2.5 px-3 py-2.5 sm:px-4"
                >
                  <span className="tabular w-11 shrink-0 rounded-md bg-canvas py-1 text-center text-[10px] font-bold text-ink-muted ring-1 ring-line ring-inset">
                    {r.fecha}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-semibold text-ink sm:text-xs">
                      {r.titulo}
                    </span>
                    <span className="block truncate text-[11px] text-ink-subtle">
                      {r.cliente}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </MockupFrame>
  );
}
