import { CASO, HITOS } from "@/lib/demo-data";
import { cn, formatSoles } from "@/lib/utils";
import { MockupFrame, ProgressBar, StatusPill, type Tone } from "./frame";

/**
 * Línea de tiempo vertical de hitos: la columna vertebral del método.
 * Cada hito lleva su entregable y su cuota enganchada — así se ve que el cobro
 * no es un evento aparte, sino la consecuencia de cerrar el hito.
 */

type Estado = (typeof HITOS)[number]["estado"];
type CuotaEstado = (typeof HITOS)[number]["cuotaEstado"];

const ESTADO_TONE: Record<Estado, Tone> = {
  Completado: "success",
  "En curso": "brand",
  Pendiente: "neutral",
};

const CUOTA_TONE: Record<CuotaEstado, Tone> = {
  Pagada: "success",
  "Por cobrar": "warning",
  Programada: "neutral",
};

/** Nodo del hito: check si está hecho, anillo si está en curso, punto hueco si falta. */
function Nodo({ estado }: { estado: Estado }) {
  if (estado === "Completado") {
    return (
      <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-success text-surface ring-4 ring-canvas">
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
          <path
            d="m4 8.4 2.7 2.6L12 5.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  if (estado === "En curso") {
    return (
      <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-brand bg-surface ring-4 ring-canvas">
        <span className="h-2.5 w-2.5 rounded-full bg-brand" />
      </span>
    );
  }

  return (
    <span className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-line bg-surface ring-4 ring-canvas">
      <span className="h-2 w-2 rounded-full bg-line" />
    </span>
  );
}

export function MilestonesMockup() {
  const completados = HITOS.filter((h) => h.estado === "Completado").length;

  return (
    <MockupFrame
      title="Hitos del proyecto"
      subtitle={`${CASO.cliente} · ${CASO.proyecto}`}
    >
      <div className="space-y-3">
        {/* Resumen de la ruta */}
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5 sm:px-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-ink-muted">
              Ruta de trabajo ·{" "}
              <span className="font-semibold text-ink">
                {completados} de {HITOS.length} hitos completados
              </span>
            </p>
            <ProgressBar value={CASO.avance} className="mt-1.5" size="sm" />
          </div>
          <span className="tabular font-display text-lg leading-none font-extrabold text-brand sm:text-xl">
            {CASO.avance}%
          </span>
        </div>

        {/* Timeline */}
        <ol className="relative pl-1">
          {/* Línea de conexión continua entre hitos. */}
          <span
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-[0.85rem] w-0.5 rounded-full bg-line"
          />

          {HITOS.map((hito) => {
            const enCurso = hito.estado === "En curso";
            const pendiente = hito.estado === "Pendiente";

            return (
              <li key={hito.n} className="relative flex gap-3 pb-2.5 last:pb-0">
                <Nodo estado={hito.estado} />

                <div
                  className={cn(
                    "min-w-0 flex-1 rounded-xl border p-3",
                    enCurso
                      ? "border-brand/25 bg-surface shadow-soft ring-1 ring-brand/10"
                      : "border-line bg-surface",
                    pendiente && "bg-surface/70",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "truncate text-xs font-bold sm:text-[13px]",
                          pendiente ? "text-ink-muted" : "text-ink",
                        )}
                      >
                        <span className="text-ink-subtle">Hito {hito.n} · </span>
                        {hito.titulo}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-ink-subtle">
                        {hito.entregable}
                      </p>
                    </div>
                    <StatusPill tone={ESTADO_TONE[hito.estado]}>
                      {hito.estado}
                    </StatusPill>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5 text-ink-subtle"
                        aria-hidden="true"
                      >
                        <rect
                          x="2.2"
                          y="3.4"
                          width="11.6"
                          height="10.4"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.3"
                        />
                        <path
                          d="M2.2 6.6h11.6M5.5 2.2v2.4M10.5 2.2v2.4"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="tabular font-medium">{hito.fecha}</span>
                    </span>

                    <span className="ml-auto inline-flex items-center gap-1.5">
                      <span className="tabular text-[11px] font-semibold text-ink">
                        {formatSoles(hito.cuota)}
                      </span>
                      <StatusPill tone={CUOTA_TONE[hito.cuotaEstado]} dot={false}>
                        {hito.cuotaEstado}
                      </StatusPill>
                    </span>
                  </div>

                  {enCurso ? (
                    <p className="mt-2 rounded-lg bg-brand-soft px-2.5 py-1.5 text-[11px] font-medium text-brand-dark">
                      Al aprobar el entregable se cierra el hito y se habilita la
                      cuota 3.
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </MockupFrame>
  );
}
