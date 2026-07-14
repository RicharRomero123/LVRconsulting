import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { ProblemSection } from "@/components/landing/problem-section";
import { SolutionSection } from "@/components/landing/solution-section";
import { WorkflowSection } from "@/components/landing/workflow-section";
import { ModulesSection } from "@/components/landing/modules-section";
import { ProductDemo } from "@/components/landing/product-demo";
import { RolesSection } from "@/components/landing/roles-section";
import { BeforeAfter } from "@/components/landing/before-after";
import { BenefitsSection } from "@/components/landing/benefits-section";
import { SecuritySection } from "@/components/landing/security-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FinalCta } from "@/components/landing/final-cta";
import { DemoForm } from "@/components/landing/demo-form";
import { Footer } from "@/components/landing/footer";
import { WhatsAppButton } from "@/components/landing/whatsapp-button";
import { faqJsonLd } from "@/lib/seo";

/**
 * Orden de secciones (docs/03-ux.md): atención → problema reconocible → solución →
 * cómo funciona → qué incluye → verlo funcionando → para quién → contraste →
 * beneficios de negocio → objeción de seguridad → precio → objeciones restantes →
 * cierre → formulario.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* tabIndex=-1: sin esto el "Saltar al contenido" mueve el scroll pero no el foco,
          y el siguiente tabulador vuelve al principio del navbar. */}
      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <WorkflowSection />
        <ModulesSection />
        <ProductDemo />
        <RolesSection />
        <BeforeAfter />
        <BenefitsSection />
        <SecuritySection />
        <PricingSection />
        <FaqSection />
        <FinalCta />
        <DemoForm />
      </main>

      <Footer />
      <WhatsAppButton />

      <script
        type="application/ld+json"
        // Preguntas frecuentes: el contenido es nuestro y estático, no hay entrada de usuario.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
    </>
  );
}
