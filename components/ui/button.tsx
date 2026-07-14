import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "inverse";
type Size = "sm" | "md" | "lg";

/**
 * Sin halo de color y sin levitación al pasar el ratón.
 *
 * El botón índigo con `shadow-brand` (un glow del mismo color) y el `-translate-y-0.5`
 * al hover son dos marcas de plantilla: ningún producto real hace flotar sus botones.
 * El estado se comunica oscureciendo el fondo, que es lo que hace una UI seria.
 */
const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark active:bg-brand-dark",
  secondary:
    "bg-surface text-ink border border-line hover:border-ink-subtle hover:bg-canvas",
  // Para fondos oscuros (CTA final): el botón se invierte en lugar de parchear
  // el variante primario con clases sueltas, que `cn` no sabría desempatar.
  inverse: "bg-white text-brand-dark hover:bg-brand-tint",
  ghost: "text-ink-muted hover:text-ink hover:bg-canvas",
  whatsapp: "bg-[#25D366] text-[#04371c] font-semibold hover:brightness-95",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[0.8125rem]",
  md: "h-11 px-4.5 text-[0.9375rem]",
  lg: "h-12 px-6 text-[0.9375rem]",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap " +
  "transition-[background-color,border-color,color] duration-150 ease-out " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-60 " +
  "motion-reduce:transition-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = CommonProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;

type ButtonAsButton = CommonProps & { href?: undefined } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;

export function Button(props: ButtonAsLink): ReactNode;
export function Button(props: ButtonAsButton): ReactNode;
export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonAsLink | ButtonAsButton) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...linkProps } = rest as ButtonAsLink;
    const isExternal = href.startsWith("http");
    return (
      <Link
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, "href" | "variant" | "size">;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
