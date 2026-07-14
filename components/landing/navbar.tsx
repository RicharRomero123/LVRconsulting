"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/brand/logo";
import { NAV } from "@/lib/content";
import { APP_LOGIN_ENABLED, APP_LOGIN_URL } from "@/lib/constants";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * El header va `fixed` + espaciador, no `sticky`. Siendo `sticky` sigue ocupando su
 * sitio en el flujo, así que encogerlo al hacer scroll (h-20 → h-16) desplazaba 16 px
 * toda la página y eso puntúa como CLS. Fijo, el encogido no mueve nada.
 *
 * Sin cristal esmerilado ni fondo translúcido: el `backdrop-blur` sobre fondo
 * semitransparente es el uniforme de las plantillas y ensucia el texto al pasar por
 * encima del mockup. Aquí el fondo es sólido y lo único que cambia al hacer scroll es
 * que aparece un filete inferior. Los enlaces se subrayan; no se meten en una pastilla.
 */
const ALTO_NAVBAR = "h-[72px]";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const botonMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape cierra el menú y devuelve el foco al botón que lo abrió (SC 2.4.3).
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      botonMenu.current?.focus();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const cerrar = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-canvas transition-[border-color] duration-200",
          scrolled || open ? "border-b border-line" : "border-b border-transparent",
        )}
      >
        <Container>
          <nav
            aria-label="Navegación principal"
            className={cn(
              "flex items-center justify-between gap-4 lg:gap-10",
              ALTO_NAVBAR,
            )}
          >
            <Link
              href="/"
              className="shrink-0 rounded-md"
              aria-label="Tesela, ir al inicio"
            >
              <Logo />
            </Link>

            <ul className="hidden flex-1 items-center gap-7 lg:flex">
              {NAV.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.9375rem] font-medium text-ink-muted decoration-brand/40 underline-offset-[6px] transition-colors hover:text-ink hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-5 lg:flex">
              {APP_LOGIN_ENABLED ? (
                <a
                  href={APP_LOGIN_URL}
                  className="text-[0.9375rem] font-medium text-ink-muted transition-colors hover:text-ink"
                  onClick={() => track("login_clicked", { origen: "navbar" })}
                >
                  {NAV.login.label}
                </a>
              ) : null}
              <Button href={NAV.cta.href} size="sm" onClick={() => track("navbar_demo_clicked")}>
                {NAV.cta.label}
              </Button>
            </div>

            {/* En móvil el CTA vive FUERA del menú: si se esconde tras la hamburguesa,
                el visitante recorre nueve secciones sin ver un solo botón de conversión. */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                href={NAV.cta.href}
                size="sm"
                onClick={() => track("navbar_demo_clicked", { origen: "navbar_movil" })}
              >
                Solicitar demo
              </Button>

              <button
                ref={botonMenu}
                type="button"
                className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
                aria-expanded={open}
                aria-controls="menu-movil"
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? (
                  <X className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </nav>
        </Container>

        {open ? (
          <div id="menu-movil" className="border-t border-line bg-surface lg:hidden">
            <Container className="flex max-h-[calc(100dvh-72px)] flex-col overflow-y-auto py-2">
              {NAV.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={cerrar}
                  className="border-b border-line py-3.5 text-[0.9375rem] font-medium text-ink transition-colors last:border-b-0 hover:text-brand"
                >
                  {link.label}
                </a>
              ))}

              <div className="flex flex-col gap-2 pt-4 pb-2">
                <Button
                  href={NAV.cta.href}
                  onClick={() => {
                    track("navbar_demo_clicked", { origen: "menu_movil" });
                    cerrar();
                  }}
                >
                  {NAV.cta.label}
                </Button>
                {APP_LOGIN_ENABLED ? (
                  <Button
                    href={APP_LOGIN_URL}
                    variant="secondary"
                    onClick={() => {
                      track("login_clicked", { origen: "navbar_movil" });
                      cerrar();
                    }}
                  >
                    {NAV.login.label}
                  </Button>
                ) : null}
              </div>
            </Container>
          </div>
        ) : null}
      </header>

      {/* Reserva el sitio del header fijo: sin esto, el hero se metería debajo. */}
      <div className={ALTO_NAVBAR} aria-hidden="true" />
    </>
  );
}
