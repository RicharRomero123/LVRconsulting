"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { LogoInverso } from "@/components/brand/logo";
import { FOOTER, BRAND, NAV } from "@/lib/content";
import {
  APP_LOGIN_ENABLED,
  APP_LOGIN_URL,
  CONTACT_EMAIL,
  WHATSAPP_ENABLED,
  whatsappHref,
} from "@/lib/constants";
import { track } from "@/lib/analytics";

/**
 * Los enlaces de contacto vienen como palabras clave desde lib/content.ts
 * ("whatsapp", "email", "app") y se resuelven aquí contra las variables de entorno.
 * Así ningún dato de contacto queda escrito en el copy.
 */
function resolverHref(href: string): string | null {
  if (href === "whatsapp") return WHATSAPP_ENABLED ? whatsappHref() : null;
  if (href === "email") return `mailto:${CONTACT_EMAIL}`;
  if (href === "app") return APP_LOGIN_ENABLED ? APP_LOGIN_URL : null;
  return href;
}

function onLinkClick(href: string) {
  if (href === "whatsapp") track("whatsapp_clicked", { origen: "footer" });
  if (href === "app") track("login_clicked", { origen: "footer" });
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink pt-16 pb-10 text-slate-300">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-5">
            <LogoInverso id="footer" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {FOOTER.description}
            </p>
            <p className="text-sm font-medium text-slate-400">{FOOTER.madeIn}</p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {FOOTER.columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                  {column.title}
                </h2>

                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => {
                    const href = resolverHref(link.href);
                    if (!href) return null;

                    const externo = href.startsWith("http") || href.startsWith("mailto:");
                    const clases =
                      "text-sm text-slate-400 transition-colors hover:text-white";

                    return (
                      <li key={link.label}>
                        {externo ? (
                          <a
                            href={href}
                            className={clases}
                            onClick={() => onLinkClick(link.href)}
                            {...(href.startsWith("http")
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                          >
                            {link.label}
                          </a>
                        ) : href.startsWith("#") ? (
                          <a href={href} className={clases}>
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className={clases}
                            onClick={() => onLinkClick(link.href)}
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400">
          {FOOTER.legal}
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            © {year} {BRAND.name}. Todos los derechos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacidad"
              className="text-xs text-slate-400 transition-colors hover:text-white"
            >
              Política de privacidad
            </Link>
            <Link
              href="/terminos"
              className="text-xs text-slate-400 transition-colors hover:text-white"
            >
              Términos y condiciones
            </Link>
            {/* Sin app publicada no hay dónde iniciar sesión: antes esto quedaba
                como href="" y recargaba la página. */}
            {APP_LOGIN_ENABLED ? (
              <a
                href={APP_LOGIN_URL}
                className="text-xs text-slate-400 transition-colors hover:text-white"
                onClick={() => track("login_clicked", { origen: "footer_legal" })}
              >
                {NAV.login.label}
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </footer>
  );
}
