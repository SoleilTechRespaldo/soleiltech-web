import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Política de privacidad de SoleilTech.",
};

// Fecha de última revisión del contenido de esta política. Actualizar si cambia
// qué datos se recopilan, cómo se tratan o con qué proveedores se comparten.
const ultimaActualizacion = "13 de diciembre de 2026";

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Política de privacidad</h1>
      <p className="mt-3 text-xs text-muted-foreground">
        Última actualización: {ultimaActualizacion}.
      </p>
      <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          Esta página describe cómo {siteConfig.name} trata la información
          que entregas a través del formulario de contacto de este sitio.
          Solo tratamos los datos que nos entregas voluntariamente al
          escribirnos; este sitio no usa cookies de seguimiento ni rastrea tu
          navegación.
        </p>
        <p>
          <strong className="text-foreground">Responsable de los datos:</strong>{" "}
          {siteConfig.legalName}, RUT {siteConfig.rut}. Puedes contactarnos en{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
        <p>
          <strong className="text-foreground">Qué recopilamos:</strong>{" "}
          los datos que ingresas en el formulario de contacto:
        </p>
        <ul className="-mt-2 flex list-disc flex-col gap-1 pl-5">
          <li>Nombre y apellido (obligatorio).</li>
          <li>Correo electrónico (obligatorio).</li>
          <li>Teléfono (obligatorio).</li>
          <li>Servicio de interés (obligatorio).</li>
          <li>Descripción de tu requerimiento (obligatorio).</li>
          <li>Empresa (opcional).</li>
        </ul>
        <p>
          No solicitamos datos sensibles. Te pedimos que no incluyas en el
          mensaje información que no sea necesaria para atender tu solicitud.
        </p>
        <p>
          <strong className="text-foreground">Para qué se usa:</strong>{" "}
          únicamente para responder tu solicitud y coordinar una eventual
          propuesta de trabajo. No vendemos ni compartimos tu información
          con terceros con fines comerciales, ni la usamos con fines
          distintos a responder tu solicitud.
        </p>
        <p>
          <strong className="text-foreground">Cómo y con quién se procesa:</strong>{" "}
          el envío se procesa a través de Web3Forms (web3forms.com), un
          servicio de terceros que actúa como encargado: recibe los datos del
          formulario y los reenvía por correo electrónico a {siteConfig.name}.
          Web3Forms es un proveedor con infraestructura fuera de Chile, por lo
          que el envío implica una transferencia internacional de tus datos a
          dicho proveedor, sujeta a su propia política de privacidad (disponible
          en web3forms.com). Este sitio no mantiene una base de datos propia con
          tus datos: una vez enviado, tu mensaje queda en la casilla de correo
          de {siteConfig.name}.
        </p>
        <p>
          <strong className="text-foreground">Por cuánto tiempo:</strong>{" "}
          conservamos los mensajes en nuestra casilla de correo mientras sean
          necesarios para atender tu solicitud y dar seguimiento a una eventual
          propuesta. Puedes pedirnos su eliminación en cualquier momento.
        </p>
        <p>
          <strong className="text-foreground">Tus derechos:</strong> conforme a
          la legislación chilena de protección de datos personales, puedes
          solicitar el acceso, la rectificación, la cancelación (eliminación) y
          la oposición al tratamiento de tus datos escribiendo a{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
            {siteConfig.email}
          </a>
          . Responderemos tu solicitud a la brevedad.
        </p>
        <p>
          Si prefieres no usar el formulario, también puedes contactarnos
          directamente por correo o WhatsApp.
        </p>
      </div>
    </div>
  );
}
