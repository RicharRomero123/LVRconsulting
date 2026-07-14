import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { Container } from "@/components/ui/container";
import { EMPRESA_CONFIGURADA } from "@/lib/constants";

/**
 * Carcasa común de las páginas legales. El aviso de "documento por completar"
 * se muestra mientras la empresa no haya configurado sus datos legales:
 * es preferible decirlo a publicar un texto legal que aparente estar cerrado.
 */
export function LegalShell({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />

      <main id="contenido" tabIndex={-1} className="py-16 focus:outline-none lg:py-20">
        <Container className="max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>

          <h1 className="mt-8 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-ink-subtle">
            Última actualización: {updatedAt}
          </p>

          {!EMPRESA_CONFIGURADA ? (
            <p className="mt-8 flex gap-3 rounded-2xl border border-warning/30 bg-warning/8 p-4 text-sm leading-relaxed text-warning-ink">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                Documento base pendiente de revisión legal. Los campos entre
                corchetes se completan con los datos reales de la empresa antes de
                publicar el sitio.
              </span>
            </p>
          ) : null}

          <div className="mt-10 flex flex-col gap-8">{children}</div>
        </Container>
      </main>

      <Footer />
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <div className="flex flex-col gap-3 text-[0.95rem] leading-relaxed text-ink-muted [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2 [&_li]:leading-relaxed [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
