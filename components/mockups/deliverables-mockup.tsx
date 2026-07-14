import { ENTREGABLE } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import {
  MockupFrame,
  Panel,
  PanelHeading,
  StatusPill,
  type Tone,
} from "./frame";

/**
 * Entregables: historial de versiones + observaciones.
 * El mensaje visual es "nada se sobrescribe": la v3 manda, pero la v2 y la v1
 * siguen ahí, atenuadas, no borradas.
 */

const VERSION_TONE: Record<string, Tone> = {
  "En revisión": "brand",
  Observado: "warning",
  Aprobado: "success",
};

/** Icono de documento .docx, dibujado, no descargado. */
function DocIcon({ vigente }: { vigente: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-md border",
        vigente
          ? "border-brand/25 bg-brand-soft text-brand"
          : "border-line bg-canvas text-ink-subtle",
      )}
    >
      <svg viewBox="0 0 20 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M4 2.5h8.2L17 7.2V21a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 21V4a1.5 1.5 0 0 1 1-1.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M12 2.6v4.7h4.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M6.4 12.4h7.2M6.4 15.4h7.2M6.4 18.4h4.4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function DeliverablesMockup() {
  const pendientes = ENTREGABLE.observaciones.filter((o) => !o.resuelta).length;
  const resueltas = ENTREGABLE.observaciones.length - pendientes;

  return (
    <MockupFrame title="Entregables" subtitle={ENTREGABLE.hito}>
      <div className="space-y-3">
        {/* Cabecera del entregable */}
        <Panel className="shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-[0.08em] text-ink-subtle uppercase">
                {ENTREGABLE.hito}
              </p>
              <p className="mt-1 text-sm font-bold tracking-tight text-ink sm:text-base">
                {ENTREGABLE.titulo}
              </p>
              <p className="mt-1 text-[11px] text-ink-muted">
                {ENTREGABLE.versiones.length} versiones ·{" "}
                <span className="font-semibold text-ink">v3 vigente</span> · entrega
                el 20 de julio
              </p>
            </div>
            <StatusPill tone="brand">En revisión</StatusPill>
          </div>
        </Panel>

        <div className="grid gap-3 lg:grid-cols-5">
          {/* Historial de versiones */}
          <Panel flush className="lg:col-span-3">
            <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Historial de versiones" />
              <span className="text-[10px] font-medium text-ink-subtle">
                Nada se sobrescribe
              </span>
            </div>

            <ul className="divide-y divide-line">
              {ENTREGABLE.versiones.map((v) => (
                <li
                  key={v.version}
                  className={cn(
                    "flex items-start gap-3 px-3 py-3 sm:px-4",
                    v.vigente ? "bg-brand-soft/40" : "opacity-70",
                  )}
                >
                  <DocIcon vigente={v.vigente} />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex min-w-0 items-center gap-1.5">
                        <span
                          className={cn(
                            "tabular shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold",
                            v.vigente
                              ? "bg-brand text-surface"
                              : "bg-canvas text-ink-muted ring-1 ring-line ring-inset",
                          )}
                        >
                          {v.version}
                        </span>
                        <span className="truncate text-[11px] font-semibold text-ink sm:text-xs">
                          {v.archivo}
                        </span>
                      </p>
                      <StatusPill
                        tone={v.vigente ? VERSION_TONE[v.estado] : "neutral"}
                        dot={v.vigente}
                      >
                        {v.estado}
                      </StatusPill>
                    </div>

                    <p className="mt-1 truncate text-[11px] text-ink-subtle">
                      {v.autor} · {v.fecha}
                      <span className="hidden sm:inline"> · {v.peso}</span>
                    </p>

                    {v.vigente ? (
                      <p className="mt-1.5 text-[11px] font-medium text-brand-dark">
                        Versión vigente — la que ve el tesista en su portal.
                      </p>
                    ) : (
                      <p className="mt-1.5 text-[11px] text-ink-subtle">
                        Conservada · descargable
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          {/* Observaciones */}
          <Panel flush className="lg:col-span-2">
            <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Observaciones" />
              <span className="text-[10px] font-medium text-ink-subtle">
                <span className="text-warning-ink">{pendientes} abierta</span> ·{" "}
                {resueltas} resueltas
              </span>
            </div>

            <ul className="space-y-2.5 px-3 py-3 sm:px-4">
              {ENTREGABLE.observaciones.map((obs, i) => (
                <li
                  key={i}
                  className={cn(
                    "rounded-lg border p-2.5",
                    obs.resuelta
                      ? "border-line bg-canvas"
                      : "border-warning/30 bg-warning/8",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        className={cn(
                          "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                          obs.resuelta
                            ? "bg-success text-surface"
                            : "bg-warning text-surface",
                        )}
                      >
                        {obs.resuelta ? (
                          <svg
                            viewBox="0 0 16 16"
                            className="h-3 w-3"
                            aria-hidden="true"
                          >
                            <path
                              d="m4 8.4 2.7 2.6L12 5.4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <span className="text-[9px] font-bold leading-none">!</span>
                        )}
                      </span>
                      <span className="truncate text-[11px] font-semibold text-ink">
                        {obs.autor}
                      </span>
                      <span className="shrink-0 text-[10px] text-ink-subtle">
                        {obs.rol}
                      </span>
                    </span>
                    <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted ring-1 ring-line ring-inset">
                      sobre {obs.sobre}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "mt-1.5 text-[11px] leading-snug",
                      obs.resuelta
                        ? "text-ink-subtle line-through decoration-ink-subtle/50"
                        : "font-medium text-ink",
                    )}
                  >
                    {obs.texto}
                  </p>

                  <p className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-ink-subtle">{obs.fecha}</span>
                    {obs.resuelta ? (
                      <span className="text-[10px] font-semibold text-success-ink">
                        Resuelta en v3
                      </span>
                    ) : (
                      <StatusPill tone="warning" dot={false} variant="surface">
                        Pendiente
                      </StatusPill>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </MockupFrame>
  );
}
