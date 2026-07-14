import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/content";

/**
 * Isotipo "mosaico en progreso": cuatro teselas en rejilla 2×2, cada una en un
 * estado distinto de avance (pendiente · en curso · completado · tesela madre).
 * Es la metáfora literal de los hitos de un proyecto. Sin birrete, sin libro.
 */
export function Isotipo({
  className,
  id = "logo",
}: {
  className?: string;
  id?: string;
}) {
  const gradientId = `${id}-tesela-madre`;
  const clipId = `${id}-clip-progreso`;

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-8", className)}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="16.9"
          y1="16.9"
          x2="29.1"
          y2="29.1"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#3730A3" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="16.9" y="2.9" width="12.2" height="12.2" rx="3.6" />
        </clipPath>
      </defs>

      {/* Hito pendiente: solo contorno */}
      <rect
        x="3.8"
        y="3.8"
        width="10.4"
        height="10.4"
        rx="2.9"
        stroke="#4F46E5"
        strokeWidth="1.8"
        strokeOpacity="0.35"
      />

      {/* Hito en curso: la tesela es una barra de progreso al 62 % */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="16.9" y="2.9" width="12.2" height="12.2" fill="#E2E8F0" />
        <rect x="16.9" y="7.5" width="12.2" height="7.6" fill="#06B6D4" />
      </g>

      {/* Hito completado */}
      <rect x="2.9" y="16.9" width="12.2" height="12.2" rx="3.6" fill="#8B5CF6" />

      {/* Tesela madre */}
      <rect
        x="16.9"
        y="16.9"
        width="12.2"
        height="12.2"
        rx="3.6"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
}

export function Logo({
  className,
  iconClassName,
  id,
}: {
  className?: string;
  iconClassName?: string;
  id?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Isotipo className={iconClassName} id={id} />
      <span className="font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.02em] text-ink">
        {BRAND.name.toLowerCase()}
      </span>
    </span>
  );
}

/** Variante para fondos oscuros (footer, CTA final). */
export function LogoInverso({ className, id }: { className?: string; id?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-8 w-8">
        <defs>
          <linearGradient
            id={`${id ?? "inv"}-madre`}
            x1="16.9"
            y1="16.9"
            x2="29.1"
            y2="29.1"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6366F1" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
          <clipPath id={`${id ?? "inv"}-clip`}>
            <rect x="16.9" y="2.9" width="12.2" height="12.2" rx="3.6" />
          </clipPath>
        </defs>
        <rect
          x="3.8"
          y="3.8"
          width="10.4"
          height="10.4"
          rx="2.9"
          stroke="#818CF8"
          strokeWidth="1.8"
          strokeOpacity="0.45"
        />
        <g clipPath={`url(#${id ?? "inv"}-clip)`}>
          <rect x="16.9" y="2.9" width="12.2" height="12.2" fill="#334155" />
          <rect x="16.9" y="7.5" width="12.2" height="7.6" fill="#06B6D4" />
        </g>
        <rect x="2.9" y="16.9" width="12.2" height="12.2" rx="3.6" fill="#8B5CF6" />
        <rect
          x="16.9"
          y="16.9"
          width="12.2"
          height="12.2"
          rx="3.6"
          fill={`url(#${id ?? "inv"}-madre)`}
        />
      </svg>
      <span className="font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.02em] text-white">
        {BRAND.name.toLowerCase()}
      </span>
    </span>
  );
}
