import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/content";

/**
 * Imagen de Open Graph generada en el build con `next/og` (viene incluido con Next:
 * no añade ninguna dependencia). Evita mantener un PNG binario en el repo y garantiza
 * que la tarjeta compartida diga siempre lo mismo que `lib/content.ts`.
 *
 * Satori (el motor de `next/og`) no entiende Tailwind ni nuestros tokens: los colores
 * van en literal y todo contenedor con más de un hijo lleva `display: flex`.
 * El alto útil son 630 − 2×64 = 502 px: si crece el titular, hay que bajar los tamaños.
 */
export const alt = `${BRAND.name} — ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Las cuatro teselas del isotipo: pendiente · en curso · completado · tesela madre. */
function Isotipo() {
  const tile = { width: 68, height: 68, borderRadius: 19, display: "flex" } as const;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", width: 152, gap: 16 }}>
      <div
        style={{
          ...tile,
          border: "6px solid rgba(129, 140, 248, 0.45)",
          boxSizing: "border-box",
        }}
      />
      <div
        style={{
          ...tile,
          backgroundColor: "#334155",
          flexDirection: "column",
          justifyContent: "flex-end",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", height: 42, backgroundColor: "#06B6D4" }} />
      </div>
      <div style={{ ...tile, backgroundColor: "#8B5CF6" }} />
      <div
        style={{
          ...tile,
          backgroundImage: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
        }}
      />
    </div>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundColor: "#0F172A",
          backgroundImage:
            "radial-gradient(900px 520px at 88% 0%, rgba(79, 70, 229, 0.42) 0%, rgba(139, 92, 246, 0.16) 45%, rgba(15, 23, 42, 0) 72%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Isotipo />
          <div
            style={{
              display: "flex",
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {BRAND.name.toLowerCase()}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: "-0.025em",
            maxWidth: 1000,
          }}
        >
          Administra cada cliente, tesis, entrega y pago desde un solo lugar.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", height: 4, width: 120, backgroundColor: "#06B6D4" }} />
          <div style={{ display: "flex", fontSize: 30, color: "#94A3B8", maxWidth: 940 }}>
            {BRAND.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
