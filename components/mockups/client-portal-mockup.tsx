import { CASO, PORTAL } from "@/lib/demo-data";
import { cn, formatSoles } from "@/lib/utils";
import { MockupFrame, Panel, PanelHeading, StatusPill } from "./frame";

/**
 * Portal del tesista. Intencionalmente MENOS denso que el panel del estudio:
 * más aire, tarjetas grandes, tono cercano. El tesista ve solo lo suyo —su avance,
 * su próxima entrega, sus documentos, sus pendientes y su saldo— y nada de la
 * operación interna (ni otros clientes, ni márgenes, ni la agenda del asesor).
 */

const RADIO = 30;
const CIRC = 2 * Math.PI * RADIO;

/** Anillo de avance. SVG propio: sin librerías de gráficos. */
function AnilloAvance({ valor }: { valor: number }) {
  return (
    <svg viewBox="0 0 72 72" className="h-20 w-20 shrink-0" aria-hidden="true">
      <circle
        cx="36"
        cy="36"
        r={RADIO}
        fill="none"
        stroke="var(--color-brand-tint)"
        strokeWidth="7"
      />
      <circle
        cx="36"
        cy="36"
        r={RADIO}
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${(CIRC * valor) / 100} ${CIRC}`}
        transform="rotate(-90 36 36)"
      />
      <text
        x="36"
        y="37.5"
        textAnchor="middle"
        dominantBaseline="middle"
        className="tabular font-display"
        fontSize="17"
        fontWeight="800"
        fill="var(--color-ink)"
      >
        {valor}%
      </text>
    </svg>
  );
}

const TIPO_TONE = {
  Contrato: "accent",
  Entregable: "brand",
} as const;

export function ClientPortalMockup() {
  return (
    <MockupFrame
      title="Mi tesis"
      subtitle="Portal del tesista · acceso privado"
      user={CASO.iniciales}
      userTone="accent"
    >
      <div className="space-y-3 sm:space-y-4">
        {/* Saludo + avance */}
        <div className="rounded-xl border border-line bg-surface p-4 shadow-soft sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                {PORTAL.saludo}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                Vas por buen camino. Estás en el{" "}
                <span className="font-semibold text-ink">{PORTAL.etapaActual}</span> y
                tu próxima entrega es el{" "}
                <span className="font-semibold text-ink">{PORTAL.proximaEntrega}</span>.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <StatusPill tone="brand">Etapa en curso</StatusPill>
                <StatusPill tone="neutral" dot={false}>
                  Asesor: {CASO.asesor}
                </StatusPill>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:flex-col sm:gap-1">
              <AnilloAvance valor={PORTAL.avance} />
              <p className="text-[11px] font-medium text-ink-subtle">
                Avance total
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {/* Próxima entrega */}
          <Panel variant="brand">
            <PanelHeading title="Tu próxima entrega" />
            <p className="mt-2 text-sm font-bold tracking-tight text-ink">
              Capítulo III — Marco metodológico
            </p>
            <p className="tabular mt-1 text-[11px] font-medium text-brand-dark sm:text-xs">
              Fecha límite: {PORTAL.proximaEntrega} · faltan 6 días
            </p>

            {/* Botón de subida: decorativo, no interactivo. */}
            <div className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-dashed border-brand/35 bg-surface px-3 py-3 text-[11px] font-semibold text-brand-dark sm:text-xs">
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M8 11.2V3.6m0 0L5.2 6.4M8 3.6l2.8 2.8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.8 10.8v1.2a1.6 1.6 0 0 0 1.6 1.6h7.2a1.6 1.6 0 0 0 1.6-1.6v-1.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Subir mi versión
            </div>
          </Panel>

          {/* Pendientes */}
          <Panel>
            <PanelHeading
              title="Tus pendientes"
              meta={`${PORTAL.pendientes.length} tareas`}
            />
            <ul className="mt-2.5 space-y-2">
              {PORTAL.pendientes.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-0.5 h-4 w-4 shrink-0 rounded border-2 border-line bg-surface" />
                  <span className="text-[11px] leading-snug text-ink-muted sm:text-xs">
                    {p}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-3 flex items-center gap-1.5 border-t border-line pt-2.5 text-[11px] text-ink-subtle">
              <span className="h-1.5 w-1.5 rounded-full bg-warning" />
              Tu asesor dejó 1 observación en la v3.
            </p>
          </Panel>
        </div>

        <div className="grid gap-3 sm:grid-cols-5">
          {/* Documentos */}
          <Panel flush className="sm:col-span-3">
            <div className="border-b border-line px-3 py-2.5 sm:px-4">
              <PanelHeading title="Mis documentos" meta="Siempre disponibles" />
            </div>
            <ul className="divide-y divide-line">
              {PORTAL.documentos.map((doc) => (
                <li
                  key={doc.nombre}
                  className="flex items-center gap-2.5 px-3 py-2.5 sm:px-4"
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
                      doc.tipo === "Contrato"
                        ? "bg-accent/10 text-accent-ink"
                        : "bg-brand-soft text-brand-dark",
                    )}
                  >
                    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                      <path
                        d="M4 1.8h5l3.2 3.2v9.2H4Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 1.9v3.2h3.1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-semibold text-ink sm:text-xs">
                      {doc.nombre}
                    </span>
                    <span className="tabular block truncate text-[11px] text-ink-subtle">
                      {doc.fecha}
                    </span>
                  </span>

                  <StatusPill tone={TIPO_TONE[doc.tipo]} dot={false}>
                    {doc.tipo}
                  </StatusPill>
                </li>
              ))}
            </ul>
          </Panel>

          {/* Saldo */}
          <Panel className="sm:col-span-2">
            <PanelHeading title="Mi saldo" />
            <p className="tabular mt-2 font-display text-2xl leading-none font-extrabold text-ink">
              {formatSoles(CASO.saldoPendiente)}
            </p>
            <p className="mt-1 text-[11px] text-ink-subtle">
              De {formatSoles(CASO.montoTotal)} acordados
            </p>

            <div className="mt-3 space-y-2 border-t border-line pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-ink-muted">
                  Cuotas 1 y 2
                </span>
                <StatusPill tone="success" dot={false}>
                  Pagadas
                </StatusPill>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-ink-muted">Cuota 3</span>
                <StatusPill tone="warning" dot={false}>
                  Vence el 20 jul
                </StatusPill>
              </div>
            </div>

            <p className="mt-3 rounded-lg bg-canvas px-2.5 py-2 text-[11px] leading-snug text-ink-subtle">
              Solo ves la información de tu proyecto. Nadie más accede a él.
            </p>
          </Panel>
        </div>
      </div>
    </MockupFrame>
  );
}
