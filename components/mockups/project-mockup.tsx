import { CASO, HITOS } from "@/lib/demo-data";
import { formatSoles } from "@/lib/utils";
import {
  Avatar,
  FieldLabel,
  MockupFrame,
  Panel,
  ProgressBar,
  StatusPill,
} from "./frame";

/**
 * Expediente del proyecto: la ficha única del cliente. Todo lo que en una asesoría
 * suele estar repartido entre un WhatsApp, un Drive y un cuaderno.
 */

const etapaActual = HITOS.find((h) => h.estado === "En curso");
const hitosCompletados = HITOS.filter((h) => h.estado === "Completado").length;

export function ProjectMockup({ instance }: { instance?: string } = {}) {
  return (
    <MockupFrame
      title="Proyectos · Expediente"
      subtitle={`PRY-0142 · ${CASO.cliente}`}
      instance={instance}
    >
      <div className="space-y-3">
        {/* Cabecera del expediente */}
        <Panel className="shadow-soft">
          <div className="flex items-start gap-3">
            <Avatar initials={CASO.iniciales} tone="brand" size="lg" />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold tracking-tight text-ink sm:text-base">
                  {CASO.cliente}
                </p>
                <StatusPill tone="success">Activo</StatusPill>
                <StatusPill tone="neutral" dot={false}>
                  Contrato firmado
                </StatusPill>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-ink-muted sm:text-xs">
                {CASO.proyecto}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-ink-subtle">
                {CASO.universidad}
              </p>
            </div>
          </div>

          {/* Avance */}
          <div className="mt-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <FieldLabel>Avance del proyecto</FieldLabel>
                <p className="mt-1 text-[11px] text-ink-muted">
                  {hitosCompletados} de {HITOS.length} hitos completados
                </p>
              </div>
              <span className="tabular font-display text-2xl leading-none font-extrabold text-brand">
                {CASO.avance}%
              </span>
            </div>
            <ProgressBar value={CASO.avance} className="mt-2" />

            {/* Marcas de hito bajo la barra: se ve dónde está el proyecto. */}
            <ol className="mt-2 flex justify-between">
              {HITOS.map((h) => (
                <li key={h.n} className="flex flex-col items-center gap-1">
                  <span
                    className={
                      h.estado === "Completado"
                        ? "h-1.5 w-1.5 rounded-full bg-success"
                        : h.estado === "En curso"
                          ? "h-1.5 w-1.5 rounded-full bg-brand"
                          : "h-1.5 w-1.5 rounded-full bg-line"
                    }
                  />
                  <span className="text-[10px] font-medium text-ink-subtle">
                    H{h.n}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Panel>

        {/* Ficha académica */}
        <div className="grid gap-3 sm:grid-cols-3">
          <Panel className="sm:col-span-2">
            <FieldLabel>Ficha académica</FieldLabel>
            <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              <div className="min-w-0">
                <dt className="text-[10px] font-medium text-ink-subtle">Carrera</dt>
                <dd className="truncate text-[11px] font-semibold text-ink sm:text-xs">
                  {CASO.carrera}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[10px] font-medium text-ink-subtle">Modalidad</dt>
                <dd className="truncate text-[11px] font-semibold text-ink sm:text-xs">
                  {CASO.programa}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[10px] font-medium text-ink-subtle">
                  Asesor asignado
                </dt>
                <dd className="flex items-center gap-1.5 text-[11px] font-semibold text-ink sm:text-xs">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent/10 text-[8px] font-bold text-accent-ink">
                    LR
                  </span>
                  <span className="truncate">{CASO.asesor}</span>
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[10px] font-medium text-ink-subtle">
                  Inicio del servicio
                </dt>
                <dd className="tabular truncate text-[11px] font-semibold text-ink sm:text-xs">
                  10 de abril
                </dd>
              </div>
            </dl>

            <div className="mt-3 border-t border-line pt-3">
              <FieldLabel>Etapa actual</FieldLabel>
              <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-brand/20 bg-brand-soft px-2.5 py-2">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-bold text-brand-dark sm:text-xs">
                    Hito {etapaActual?.n} · {etapaActual?.titulo}
                  </p>
                  <p className="truncate text-[11px] text-brand-dark/75">
                    {etapaActual?.entregable} · vence el {etapaActual?.fecha}
                  </p>
                </div>
                <StatusPill tone="brand" dot={false} variant="surface">
                  En curso
                </StatusPill>
              </div>
            </div>
          </Panel>

          {/* Estado económico */}
          <Panel>
            <FieldLabel>Saldo del contrato</FieldLabel>
            <p className="tabular mt-1.5 font-display text-2xl leading-none font-extrabold text-ink">
              {formatSoles(CASO.saldoPendiente)}
            </p>
            <p className="mt-1 text-[11px] text-ink-subtle">Pendiente de cobro</p>

            <div className="mt-3 space-y-2 border-t border-line pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-ink-muted">Total pactado</span>
                <span className="tabular text-[11px] font-semibold text-ink">
                  {formatSoles(CASO.montoTotal)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-ink-muted">Cobrado</span>
                <span className="tabular text-[11px] font-semibold text-success-ink">
                  {formatSoles(CASO.montoCobrado)}
                </span>
              </div>
              <ProgressBar
                value={Math.round((CASO.montoCobrado / CASO.montoTotal) * 100)}
                tone="success"
                size="sm"
              />
              <p className="text-[10px] text-ink-subtle">
                Cuota 3 se habilita al cerrar el hito 3.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </MockupFrame>
  );
}
