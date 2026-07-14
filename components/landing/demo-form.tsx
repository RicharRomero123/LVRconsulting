"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Kicker } from "@/components/ui/kicker";
import { DEMO_FORM, TRUST_BAR } from "@/lib/content";
import { WHATSAPP_ENABLED, whatsappHref } from "@/lib/constants";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  EMPTY_DEMO_FORM,
  MENSAJE_MAX_LENGTH,
  hasErrors,
  isBot,
  validateDemoForm,
  validateField,
  type DemoFormErrors,
  type DemoFormField,
  type DemoFormValues,
} from "@/lib/validations";

type Estado = "idle" | "enviando" | "ok" | "error" | "limite";

/** Los campos visibles, en orden. El honeypot se renderiza aparte. */
const CAMPOS = DEMO_FORM.fields.filter((f) => f.tipo !== "hidden");

export function DemoForm() {
  const [values, setValues] = useState<DemoFormValues>(EMPTY_DEMO_FORM);
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [estado, setEstado] = useState<Estado>("idle");
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const tituloExito = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (estado === "ok") tituloExito.current?.focus();
  }, [estado]);

  const setField = (name: DemoFormField, value: string) => {
    if (!started.current) {
      started.current = true;
      track("demo_form_started");
    }
    setValues((prev) => ({ ...prev, [name]: value }));
    // Solo limpiamos el error mientras escribe; no lo creamos hasta que sale del campo.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const onBlur = (name: DemoFormField) => {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values[name]) }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Bot: aceptamos en silencio y no enviamos nada.
    if (isBot(values)) {
      setEstado("ok");
      return;
    }

    const found = validateDemoForm(values);
    setErrors(found);

    if (hasErrors(found)) {
      const primero = (Object.keys(found) as DemoFormField[]).find((k) => found[k]);
      if (primero) {
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${primero}"]`)
          ?.focus();
      }
      return;
    }

    setEstado("enviando");

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.status === 429) {
        setEstado("limite");
        return;
      }
      if (!res.ok) {
        setEstado("error");
        return;
      }

      track("demo_form_submitted", {
        cantidad_clientes: values.cantidadClientes,
        dificultad: values.dificultad,
      });
      setEstado("ok");
    } catch {
      setEstado("error");
    }
  };

  return (
    <section id="solicitar-demo" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal className="lg:pt-4">
            <div className="flex flex-col items-start gap-5">
              <Kicker>Demostración personalizada</Kicker>

              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink text-balance sm:text-4xl">
                {DEMO_FORM.title}
              </h2>

              <p className="text-base leading-relaxed text-ink-muted text-pretty">
                {DEMO_FORM.subtitle}
              </p>

              <ul className="mt-2 flex flex-col gap-3">
                {[
                  "Te mostramos el flujo completo con un caso similar al de tu negocio.",
                  "Resolvemos tus dudas de implementación y de precio de lanzamiento.",
                  "Sin compromiso y sin conocimientos técnicos de por medio.",
                ].map((linea) => (
                  <li key={linea} className="flex gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-success-ink"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-ink-muted">
                      {linea}
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6">
                {TRUST_BAR.items.slice(0, 3).map((item) => (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-subtle"
                  >
                    <Icon name={item.icon} className="h-4 w-4 text-brand" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-panel sm:p-8">
              {estado === "ok" ? (
                <div
                  className="flex flex-col items-start gap-4 py-6"
                  role="status"
                  aria-live="polite"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success-ink">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  {/* El formulario se desmonta al enviarse: sin esto el foco caería al
                      <body> y quien navega con teclado o lector perdería el hilo. */}
                  <h3
                    ref={tituloExito}
                    tabIndex={-1}
                    className="font-display text-2xl font-bold text-ink focus:outline-none"
                  >
                    {DEMO_FORM.successTitle}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                    {DEMO_FORM.successText}
                  </p>

                  {WHATSAPP_ENABLED ? (
                    <Button
                      href={whatsappHref()}
                      variant="whatsapp"
                      className="mt-2"
                      onClick={() =>
                        track("whatsapp_clicked", { origen: "formulario_exito" })
                      }
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      {DEMO_FORM.successCta}
                    </Button>
                  ) : null}
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={onSubmit}
                  noValidate
                  aria-busy={estado === "enviando"}
                  className="flex flex-col gap-5"
                >
                  {CAMPOS.map((campo) => {
                    const name = campo.name as DemoFormField;
                    const error = errors[name];
                    const errorId = `${name}-error`;
                    const helpId = `${name}-help`;
                    const help = "help" in campo ? campo.help : undefined;

                    const describedBy =
                      [error ? errorId : null, help ? helpId : null]
                        .filter(Boolean)
                        .join(" ") || undefined;

                    // `border-line` (1.2:1) sirve para separar secciones, no para
                    // delimitar un control: SC 1.4.11 exige 3:1. De ahí line-strong.
                    const control = cn(
                      "w-full rounded-xl border bg-canvas/60 px-4 text-[0.95rem] text-ink transition-colors duration-200",
                      "placeholder:text-ink-subtle focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0",
                      error
                        ? "border-danger focus:border-danger"
                        : "border-line-strong focus:border-brand",
                    );

                    return (
                      <div key={name} className="flex flex-col gap-1.5">
                        <label
                          htmlFor={name}
                          className="text-sm font-semibold text-ink"
                        >
                          {campo.label}
                          {campo.requerido ? (
                            <span aria-hidden="true" className="ml-1 text-danger-ink">
                              *
                            </span>
                          ) : null}
                        </label>

                        {campo.tipo === "select" ? (
                          <select
                            id={name}
                            name={name}
                            required={campo.requerido}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={describedBy}
                            value={values[name]}
                            onChange={(e) => setField(name, e.target.value)}
                            onBlur={() => onBlur(name)}
                            className={cn(control, "h-12 appearance-none pr-10")}
                            style={{
                              backgroundImage:
                                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                              backgroundRepeat: "no-repeat",
                              backgroundPosition: "right 0.85rem center",
                              backgroundSize: "1.1rem",
                            }}
                          >
                            <option value="">{campo.placeholder}</option>
                            {"opciones" in campo
                              ? campo.opciones.map((op) => (
                                  <option key={op} value={op}>
                                    {op}
                                  </option>
                                ))
                              : null}
                          </select>
                        ) : campo.tipo === "textarea" ? (
                          <textarea
                            id={name}
                            name={name}
                            rows={3}
                            maxLength={MENSAJE_MAX_LENGTH}
                            placeholder={campo.placeholder}
                            aria-invalid={error ? true : undefined}
                            aria-describedby={describedBy}
                            value={values[name]}
                            onChange={(e) => setField(name, e.target.value)}
                            onBlur={() => onBlur(name)}
                            className={cn(control, "resize-y py-3")}
                          />
                        ) : (
                          <input
                            id={name}
                            name={name}
                            type={campo.tipo}
                            required={campo.requerido}
                            placeholder={campo.placeholder}
                            autoComplete={
                              "autocomplete" in campo ? campo.autocomplete : undefined
                            }
                            aria-invalid={error ? true : undefined}
                            aria-describedby={describedBy}
                            value={values[name]}
                            onChange={(e) => setField(name, e.target.value)}
                            onBlur={() => onBlur(name)}
                            className={cn(control, "h-12")}
                          />
                        )}

                        {help && !error ? (
                          <p id={helpId} className="text-xs text-ink-subtle">
                            {help}
                          </p>
                        ) : null}

                        {error ? (
                          <p
                            id={errorId}
                            className="flex items-center gap-1.5 text-xs font-medium text-danger-ink"
                          >
                            <TriangleAlert
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            {error}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}

                  {/* Honeypot: fuera de la vista y del recorrido de teclado. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] top-0">
                    <label htmlFor="empresa_web">Deja este campo vacío</label>
                    <input
                      id="empresa_web"
                      name="empresa_web"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.empresa_web}
                      onChange={(e) => setField("empresa_web", e.target.value)}
                    />
                  </div>

                  {estado === "error" || estado === "limite" ? (
                    <p
                      role="alert"
                      className="flex gap-2.5 rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm leading-relaxed text-danger-ink"
                    >
                      <TriangleAlert
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      {estado === "limite"
                        ? DEMO_FORM.rateLimitText
                        : DEMO_FORM.errorText}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={estado === "enviando"}
                    className="w-full"
                  >
                    {estado === "enviando" ? DEMO_FORM.submitting : DEMO_FORM.submit}
                    {estado === "enviando" ? null : (
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    )}
                  </Button>

                  <p className="text-xs leading-relaxed text-ink-subtle">
                    {DEMO_FORM.privacy.replace(
                      "Consulta nuestra Política de privacidad.",
                      "",
                    )}
                    Consulta nuestra{" "}
                    <Link
                      href={DEMO_FORM.privacyLink.href}
                      className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
                    >
                      {DEMO_FORM.privacyLink.label}
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
