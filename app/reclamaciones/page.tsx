import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/legal/legal-shell";
import { CONTACT_EMAIL, EMPRESA, EMPRESA_CONFIGURADA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Libro de reclamaciones",
  description:
    "Espacio preparado para el Libro de Reclamaciones virtual exigido en el Perú.",
  alternates: { canonical: "/reclamaciones" },
  robots: { index: EMPRESA_CONFIGURADA, follow: true },
};

/**
 * Espacio PREPARADO, no operativo: el Libro de Reclamaciones virtual exige datos
 * de la empresa y un canal de recepción con plazos de respuesta regulados
 * (D.S. 011-2011-PCM). Mientras esos datos no existan, la página lo dice en lugar
 * de simular un formulario que no registra nada.
 */
export default function ReclamacionesPage() {
  return (
    <LegalShell title="Libro de reclamaciones" updatedAt="14 de julio de 2026">
      <LegalSection title="Espacio preparado">
        <p>
          Conforme al Código de Protección y Defensa del Consumidor del Perú, este es
          el espacio del Libro de Reclamaciones virtual de {EMPRESA.razonSocial}.
        </p>
        <p>
          El formulario de registro se habilita junto con la puesta en marcha
          comercial del servicio, una vez completados los datos de la empresa
          ({EMPRESA.razonSocial}, RUC {EMPRESA.ruc}, {EMPRESA.direccion}).
        </p>
      </LegalSection>

      <LegalSection title="Mientras tanto">
        <p>
          Si tienes una queja o un reclamo, escríbenos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Registramos tu caso
          y te respondemos dentro de los plazos que establece la normativa.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
