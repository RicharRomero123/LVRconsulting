import { FINANZAS } from "@/lib/demo-data";
import { cn, formatSoles } from "@/lib/utils";
import { MockupFrame, Panel, ProgressBar, StatusPill, type Tone } from "./frame";

/**
 * Finanzas del proyecto: cada cuota colgada de su hito. Se ve de un vistazo
 * qué está cobrado, qué toca cobrar y qué está apenas programado.
 *
 * En móvil la tabla se convierte en tarjetas: nunca hay scroll horizontal.
 */

type CuotaEstado = (typeof FINANZAS.cuotas)[number]["estado"];

const CUOTA_TONE: Record<CuotaEstado, Tone> = {
  Pagada: "success",
  "Por cobrar": "warning",
  Programada: "neutral",
};

const pctCobrado = Math.round((FINANZAS.cobrado / FINANZAS.totalProyecto) * 100);

function Resumen({
  label,
  monto,
  tone,
  hint,
}: {
  label: string;
  monto: number;
  tone: "ink" | "success" | "warning";
  hint: string;
}) {
  const color =
    tone === "success"
      ? "text-success-ink"
      : tone === "warning"
        ? "text-warning-ink"
        : "text-ink";

  return (
    <div className="rounded-xl border border-line bg-surface p-3">
      <p className="text-[11px] font-medium text-ink-muted">{label}</p>
      <p
        className={cn(
          "tabular mt-1 font-display text-xl leading-none font-extrabold sm:text-2xl",
          color,
        )}
      >
        {formatSoles(monto)}
      </p>
      <p className="mt-1.5 truncate text-[10px] text-ink-subtle sm:text-[11px]">
        {hint}
      </p>
    </div>
  );
}

export function FinancesMockup() {
  return (
    <MockupFrame title="Finanzas del proyecto" subtitle="PRY-0142 · 5 cuotas pactadas">
      <div className="space-y-3">
        {/* Resumen */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          <Resumen
            label="Total del proyecto"
            monto={FINANZAS.totalProyecto}
            tone="ink"
            hint="Contrato firmado el 10 de abril"
          />
          <Resumen
            label="Cobrado"
            monto={FINANZAS.cobrado}
            tone="success"
            hint="2 cuotas validadas"
          />
          <Resumen
            label="Pendiente"
            monto={FINANZAS.pendiente}
            tone="warning"
            hint="3 cuotas por vencer"
          />
        </div>

        {/* Avance financiero */}
        <Panel>
          <div className="flex items-end justify-between gap-3">
            <p className="text-xs font-semibold tracking-tight text-ink sm:text-sm">
              Avance financiero
            </p>
            <span className="tabular font-display text-lg leading-none font-extrabold text-success-ink">
              {pctCobrado}%
            </span>
          </div>
          <ProgressBar value={pctCobrado} tone="success" className="mt-2" />
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="tabular text-[11px] text-ink-subtle">
              {formatSoles(FINANZAS.cobrado)} cobrados
            </span>
            <span className="tabular text-[11px] text-ink-subtle">
              {formatSoles(FINANZAS.totalProyecto)}
            </span>
          </div>
        </Panel>

        {/* Cuotas — tabla en ≥sm, tarjetas en móvil */}
        <Panel flush>
          <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
            <p className="text-xs font-semibold tracking-tight text-ink sm:text-sm">
              Cuotas
            </p>
            <span className="text-[10px] font-medium text-ink-subtle">
              Cada cuota se ancla a un hito
            </span>
          </div>

          {/* Tabla (sm+) */}
          <table className="hidden w-full text-left sm:table">
            <thead>
              <tr className="border-b border-line">
                <th className="px-4 py-2 text-[10px] font-semibold tracking-[0.06em] text-ink-subtle uppercase">
                  Concepto
                </th>
                <th className="px-3 py-2 text-right text-[10px] font-semibold tracking-[0.06em] text-ink-subtle uppercase">
                  Monto
                </th>
                <th className="px-3 py-2 text-[10px] font-semibold tracking-[0.06em] text-ink-subtle uppercase">
                  Vence
                </th>
                <th className="px-3 py-2 text-[10px] font-semibold tracking-[0.06em] text-ink-subtle uppercase">
                  Estado
                </th>
                <th className="hidden px-4 py-2 text-[10px] font-semibold tracking-[0.06em] text-ink-subtle uppercase lg:table-cell">
                  Comprobante
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {FINANZAS.cuotas.map((c) => (
                <tr
                  key={c.n}
                  className={cn(
                    c.estado === "Por cobrar" && "bg-warning/6",
                    c.estado === "Programada" && "text-ink-muted",
                  )}
                >
                  <td className="px-4 py-2.5">
                    <span className="block truncate text-xs font-semibold text-ink">
                      {c.concepto}
                    </span>
                  </td>
                  <td className="tabular px-3 py-2.5 text-right text-xs font-semibold text-ink">
                    {formatSoles(c.monto)}
                  </td>
                  <td className="tabular px-3 py-2.5 text-[11px] whitespace-nowrap text-ink-muted">
                    {c.vence}
                  </td>
                  <td className="px-3 py-2.5">
                    <StatusPill tone={CUOTA_TONE[c.estado]}>{c.estado}</StatusPill>
                  </td>
                  <td className="hidden px-4 py-2.5 text-[11px] text-ink-subtle lg:table-cell">
                    <span className="block max-w-[13rem] truncate">
                      {c.comprobante}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Tarjetas (móvil) */}
          <ul className="divide-y divide-line sm:hidden">
            {FINANZAS.cuotas.map((c) => (
              <li
                key={c.n}
                className={cn(
                  "px-3 py-2.5",
                  c.estado === "Por cobrar" && "bg-warning/6",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-ink">
                      {c.concepto}
                    </span>
                    <span className="tabular mt-0.5 block text-[11px] text-ink-subtle">
                      Vence el {c.vence}
                    </span>
                  </span>
                  <span className="tabular shrink-0 text-xs font-bold text-ink">
                    {formatSoles(c.monto)}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <StatusPill tone={CUOTA_TONE[c.estado]}>{c.estado}</StatusPill>
                  <span className="truncate text-[11px] text-ink-subtle">
                    {c.comprobante}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </MockupFrame>
  );
}
