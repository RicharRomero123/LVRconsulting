/**
 * Capa de analítica agnóstica. No carga ningún script de terceros por sí sola:
 * empuja eventos al dataLayer y a gtag/fbq SOLO si el proveedor ya está presente
 * en la página. Así la landing funciona sin consentimiento y sin herramientas invasivas,
 * y conectar GA4 / GTM / Meta Pixel después no exige tocar los componentes.
 */

export type AnalyticsEvent =
  | "hero_demo_clicked"
  | "hero_product_tour_clicked"
  | "navbar_demo_clicked"
  | "whatsapp_clicked"
  | "pricing_demo_clicked"
  | "pricing_price_requested"
  | "faq_opened"
  | "demo_form_started"
  | "demo_form_submitted"
  | "product_tab_viewed"
  | "demo_section_cta_clicked"
  | "final_cta_clicked"
  | "login_clicked";

type EventPayload = Record<string, string | number | boolean>;

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
}

export function track(event: AnalyticsEvent, payload: EventPayload = {}): void {
  if (typeof window === "undefined") return;

  const w = window as AnalyticsWindow;
  const data = { event, ...payload };

  w.dataLayer?.push(data);
  w.gtag?.("event", event, payload);
  w.fbq?.("trackCustom", event, payload);

  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, payload);
  }
}
