import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/legal/legal-shell";
import { BRAND } from "@/lib/content";
import { CONTACT_EMAIL, EMPRESA, EMPRESA_CONFIGURADA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Condiciones de uso de este sitio y del servicio de suscripción a Tesela.",
  alternates: { canonical: "/terminos" },
  robots: { index: EMPRESA_CONFIGURADA, follow: true },
};

export default function TerminosPage() {
  return (
    <LegalShell title="Términos y condiciones" updatedAt="14 de julio de 2026">
      <LegalSection title="Sobre este sitio">
        <p>
          Este sitio presenta {BRAND.name}, una plataforma de gestión operada por{" "}
          {EMPRESA.razonSocial}. Navegar por él y solicitar una demostración no genera
          ningún compromiso de contratación para ninguna de las partes.
        </p>
      </LegalSection>

      <LegalSection title="Qué es y qué no es el servicio">
        <p>
          {BRAND.name} es una herramienta de gestión para el negocio que presta el
          servicio de asesoría: administra clientes, proyectos, contratos, hitos,
          entregables, reuniones y pagos.
        </p>
        <p>
          {BRAND.name} <strong>no elabora tesis, no redacta ni corrige contenido
          académico y no garantiza aprobación, sustentación ni titulación</strong>.
          Esos resultados dependen del tesista y de su universidad. El uso de la
          plataforma para fomentar fraude académico está fuera de lo que permitimos.
        </p>
      </LegalSection>

      <LegalSection title="Suscripción">
        <p>
          El acceso a la plataforma se contrata mediante una suscripción mensual. El
          precio vigente, sus límites y las condiciones de contratación se informan
          durante la demostración y se detallan en el contrato de servicio que firmas
          con nosotros, que prevalece sobre lo publicado en esta página.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilidad sobre la información cargada">
        <p>
          La empresa suscriptora es responsable de la información que carga en la
          plataforma y del tratamiento de los datos de sus propios clientes, incluido
          contar con el consentimiento que corresponda. Nosotros procesamos esa
          información para prestar el servicio contratado.
        </p>
      </LegalSection>

      <LegalSection title="Disponibilidad del servicio">
        <p>
          Trabajamos para que la plataforma esté disponible de forma continua, pero
          puede haber interrupciones por mantenimiento o por causas ajenas a nosotros.
          Cualquier compromiso de disponibilidad se establece en el contrato de
          servicio.
        </p>
      </LegalSection>

      <LegalSection title="Propiedad intelectual">
        <p>
          La marca, el software y los contenidos de este sitio pertenecen a{" "}
          {EMPRESA.razonSocial}. La información que tú cargas en la plataforma sigue
          siendo tuya.
        </p>
      </LegalSection>

      <LegalSection title="Contacto">
        <p>
          Para cualquier consulta sobre estos términos, escríbenos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
