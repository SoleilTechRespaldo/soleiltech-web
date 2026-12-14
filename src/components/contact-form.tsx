"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { Loader2, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig, services } from "@/lib/site-config";

type Status = "idle" | "sending" | "success" | "error" | "captcha";
// Estado del SDK de hCaptcha, separado del estado de envío:
// loading = script aún no listo · ready = API disponible · error = no cargó.
type SdkStatus = "loading" | "ready" | "error";

// hCaptcha vía Web3Forms (plan gratis, "zero-config"): la sitekey pública es la
// que Web3Forms documenta para todas las cuentas free; es pública por diseño
// (no es un secreto). Se puede sobreescribir con NEXT_PUBLIC_HCAPTCHA_SITEKEY.
// IMPORTANTE: además hay que activar hCaptcha como "Block Spam" en el panel de
// Web3Forms para que el token se valide del lado servidor.
const HCAPTCHA_SITEKEY =
  process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY ??
  "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

// API mínima de hCaptcha que usamos (render explícito + lectura/reset del token)
// y el callback global `onload` que exige el contrato oficial de render explícito
// (https://docs.hcaptcha.com/configuration#explicitly-render-hcaptcha).
declare global {
  interface Window {
    hcaptcha?: {
      render: (
        container: HTMLElement,
        params: Record<string, unknown>
      ) => string;
      getResponse: (widgetId?: string) => string;
      reset: (widgetId?: string) => void;
    };
    onHcaptchaApiLoad?: () => void;
  }
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  // Si la API de hCaptcha ya está presente (remontaje por navegación sin recarga),
  // partimos en "ready". En la primera carga (y en SSG) window.hcaptcha no existe
  // todavía → "loading", coincidiendo con el HTML del servidor (sin desajuste de
  // hidratación, porque el script se inyecta después de hidratar).
  const [sdkStatus, setSdkStatus] = useState<SdkStatus>(() =>
    typeof window !== "undefined" && window.hcaptcha ? "ready" : "loading"
  );
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const whatsappHref = `${siteConfig.whatsappLink}?text=${encodeURIComponent(
    "Hola SoleilTech, quiero solicitar información sobre un proyecto."
  )}`;

  // RV-CAP-01 — Readiness del SDK por el callback oficial `onload`, no por
  // onLoad/onReady de Next (que se disparan antes de que la API interna esté
  // lista). El caso "API ya cargada" (remontaje) lo cubre el inicializador de
  // estado de arriba; aquí solo registramos el callback para la primera carga.
  useEffect(() => {
    window.onHcaptchaApiLoad = () => setSdkStatus("ready");
  }, []);

  // Render explícito del widget cuando la API está lista y el contenedor montado.
  // widgetId evita renderizar dos veces; en móvil usamos "compact" para no
  // desbordar horizontalmente (RV-CAP-03: el iframe normal fuerza ~302 px).
  useEffect(() => {
    if (sdkStatus !== "ready") return;
    if (!captchaRef.current || widgetIdRef.current !== null) return;
    const compact =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 400px)").matches;
    try {
      widgetIdRef.current = window.hcaptcha!.render(captchaRef.current, {
        sitekey: HCAPTCHA_SITEKEY,
        size: compact ? "compact" : "normal",
        "error-callback": () => setSdkStatus("error"),
      });
    } catch {
      // Defensivo: si render() lanza, marcamos error fuera del cuerpo del efecto.
      queueMicrotask(() => setSdkStatus("error"));
    }
  }, [sdkStatus]);

  function resetCaptcha() {
    if (window.hcaptcha && widgetIdRef.current !== null) {
      window.hcaptcha.reset(widgetIdRef.current);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    if (!accessKey) {
      setStatus("error");
      return;
    }

    // RV-CAP-02 — Si el SDK no cargó, no hay forma de obtener token: no enviamos
    // (nada de bypass) y mostramos recuperación por WhatsApp. No tocar status
    // "captcha" aquí para no pedir "completa la verificación" cuando es imposible.
    if (sdkStatus !== "ready") {
      return;
    }

    // Exigimos el token de hCaptcha antes de enviar (mejor UX que esperar el
    // rechazo de Web3Forms). getResponse devuelve "" si no se resolvió.
    const token =
      window.hcaptcha && widgetIdRef.current !== null
        ? window.hcaptcha.getResponse(widgetIdRef.current)
        : "";
    if (!token) {
      setStatus("captcha");
      return;
    }
    // set (no append): el widget ya inyecta un campo h-captcha-response.
    formData.set("h-captcha-response", token);

    formData.append("access_key", accessKey);
    formData.append("subject", `Nueva solicitud desde soleiltech.cl — ${formData.get("servicio")}`);
    formData.append("from_name", "Formulario SoleilTech");

    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
        resetCaptcha();
      } else {
        setStatus("error");
        resetCaptcha();
      }
    } catch {
      setStatus("error");
      resetCaptcha();
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-8 py-14 text-center">
        <CheckCircle2 className="h-10 w-10 text-primary" />
        <h2 className="text-lg font-semibold">¡Solicitud enviada!</h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Recibimos tu mensaje y te vamos a responder a la brevedad por
          correo. Si es urgente, también puedes escribirnos por WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* hCaptcha con render explícito: el contrato oficial exige el callback
          `onload` (abajo) para saber cuándo la API está lista. onError marca el
          fallo de carga para mostrar recuperación. */}
      <Script
        id="hcaptcha-api"
        src="https://js.hcaptcha.com/1/api.js?render=explicit&onload=onHcaptchaApiLoad"
        strategy="afterInteractive"
        onError={() => setSdkStatus("error")}
      />
      {/* Honeypot anti-spam de Web3Forms: oculto para personas; si un bot lo
          marca, Web3Forms descarta el envío. No se envía si queda sin marcar. */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre y Apellido" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="input"
          />
        </Field>
        <Field label="Empresa (opcional)" htmlFor="company">
          <input id="company" name="company" type="text" className="input" />
        </Field>
        <Field label="Correo electrónico" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="input"
          />
        </Field>
        <Field label="Teléfono" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+56 9 1234 5678"
            className="input"
          />
        </Field>
      </div>

      <Field label="Servicio de interés" htmlFor="servicio">
        <select id="servicio" name="servicio" required defaultValue="" className="input">
          <option value="" disabled>
            Selecciona un servicio
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.title} disabled={service.comingSoon}>
              {service.title}
              {service.comingSoon ? " (Futuramente)" : ""}
            </option>
          ))}
          <option value="Otro">Otro / no estoy seguro</option>
        </select>
      </Field>

      <Field label="Cuéntanos tu requerimiento" htmlFor="message">
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe brevemente lo que necesitas: qué problema quieres resolver, plazos, y cualquier referencia que tengas."
          className="input resize-none"
        />
      </Field>

      {/* Verificación hCaptcha. El widget se renderiza dentro del contenedor (que
          se mantiene estrecho para no desbordar en móvil) e inyecta el campo
          oculto h-captcha-response que viaja en el FormData. */}
      <div className="flex flex-col gap-2">
        <div ref={captchaRef} className="max-w-full" />

        {sdkStatus === "loading" && (
          <p className="text-xs text-muted-foreground">
            Cargando verificación de seguridad…
          </p>
        )}

        {sdkStatus === "error" && (
          <div
            role="alert"
            className="rounded-xl border border-secondary/40 bg-surface-muted px-4 py-3 text-sm"
          >
            <p>
              No pudimos cargar la verificación de seguridad (puede estar
              bloqueada por una extensión del navegador o la red). Escríbenos
              directo por WhatsApp y te atendemos igual.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-semibold text-secondary hover:underline"
            >
              <MessageCircle className="h-4 w-4" /> Abrir WhatsApp
            </a>
          </div>
        )}

        {status === "captcha" && sdkStatus === "ready" && (
          <p className="text-sm text-secondary">
            Por favor completa la verificación &quot;No soy un robot&quot; antes
            de enviar.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <button
          type="submit"
          disabled={status === "sending" || sdkStatus !== "ready"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          {status === "sending"
            ? "Enviando..."
            : sdkStatus === "loading"
              ? "Cargando verificación..."
              : "Enviar solicitud"}
        </button>
        <p className="text-xs text-muted-foreground">
          Te respondemos por correo o WhatsApp a la brevedad.
        </p>
      </div>

      {status === "error" && (
        <div className="rounded-xl border border-secondary/40 bg-surface-muted px-4 py-3 text-sm">
          <p>
            No pudimos enviar el formulario en este momento. Escríbenos
            directo por WhatsApp y te respondemos altiro.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 font-semibold text-secondary hover:underline"
          >
            <MessageCircle className="h-4 w-4" /> Abrir WhatsApp
          </a>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Al enviar este formulario aceptas nuestra{" "}
        <a href="/privacidad" className="underline hover:text-primary">
          política de privacidad
        </a>
        . Solo usamos tus datos para responder tu solicitud.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}
