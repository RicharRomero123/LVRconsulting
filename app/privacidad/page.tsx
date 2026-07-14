import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/legal/legal-shell";
import { BRAND } from "@/lib/content";
import { CONTACT_EMAIL, EMPRESA, EMPRESA_CONFIGURADA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo tratamos los datos que nos dejas al solicitar una demostración de Tesela.",
  // Sin el canonical propio, hereda el "/" de la home y Google la lee como un
  // duplicado de la portada. Se indexa sola cuando los datos legales estén cargados.
  alternates: { canonical: "/privacidad" },
  robots: { index: EMPRESA_CONFIGURADA, follow: true },
};

export default function PrivacidadPage() {
  return (
    <LegalShell title="Política de privacidad" updatedAt="14 de julio de 2026">
      <LegalSection title="Quién trata tus datos">
        <p>
          Los datos que dejas en este sitio son tratados por {EMPRESA.razonSocial}
          {EMPRESA.ruc ? `, con RUC ${EMPRESA.ruc}` : ""}, responsable de{" "}
          {BRAND.name}. Puedes escribirnos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> para cualquier
          consulta sobre esta política.
        </p>
      </LegalSection>

      <LegalSection title="Qué datos recogemos">
        <p>
          Solo los que nos entregas en el formulario de solicitud de demostración:
        </p>
        <ul>
          <li>Nombre y apellido.</li>
          <li>Nombre de tu empresa o negocio.</li>
          <li>Número de WhatsApp y correo electrónico.</li>
          <li>Cantidad aproximada de tesistas que atiendes.</li>
          <li>Tu principal dificultad operativa y el mensaje opcional que escribas.</li>
        </ul>
        <p>
          No recogemos datos de tus clientes ni de sus proyectos a través de esta
          página.
        </p>
      </LegalSection>

      <LegalSection title="Para qué los usamos">
        <p>
          Únicamente para contactarte y coordinar la demostración que solicitaste, y
          para preparar esa demostración con un caso parecido al de tu negocio. No
          vendemos, alquilamos ni cedemos tus datos a terceros con fines comerciales.
        </p>
      </LegalSection>

      <LegalSection title="Por cuánto tiempo los conservamos">
        <p>
          Conservamos tu solicitud mientras dure la conversación comercial y el plazo
          que exija la normativa aplicable. Si nos pides que la eliminemos, la
          eliminamos.
        </p>
      </LegalSection>

      <LegalSection title="Tus derechos">
        <p>
          Puedes pedirnos acceder a tus datos, rectificarlos, actualizarlos o
          eliminarlos, y oponerte a que sigamos usándolos. Escríbenos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> y atenderemos tu
          solicitud en los plazos que establece la Ley N.° 29733, Ley de Protección de
          Datos Personales del Perú, y su reglamento.
        </p>
      </LegalSection>

      <LegalSection title="Cookies y analítica">
        <p>
          Este sitio no instala cookies de seguimiento por sí solo. Si más adelante
          activamos herramientas de analítica, lo indicaremos aquí y solicitaremos tu
          consentimiento cuando corresponda.
        </p>
      </LegalSection>

      <LegalSection title="Cambios en esta política">
        <p>
          Si cambiamos esta política, actualizaremos la fecha del encabezado. Los
          cambios rigen desde su publicación en esta página.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
