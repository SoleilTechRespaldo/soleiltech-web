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
          relacionada con el formulario de contacto de este sitio. Tratamos dos
          tipos de datos: (1) los que nos entregas voluntariamente al escribirnos
          (los campos del formulario) y (2) datos técnicos mínimos que genera la
          verificación de seguridad anti-spam y el envío del formulario,
          detallados más abajo. Este sitio no usa cookies de seguimiento ni
          rastrea tu navegación con fines publicitarios.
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
          el envío se procesa a través de Web3Forms (operado por Web3Creative),
          un servicio de terceros que actúa como encargado: recibe los datos del
          formulario y los reenvía por correo electrónico a {siteConfig.name}.
          Es un proveedor con infraestructura fuera de Chile, por lo que el envío
          implica una transferencia internacional de tus datos, sujeta a su{" "}
          <a
            href="https://web3forms.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            política de privacidad
          </a>{" "}
          y a su{" "}
          <a
            href="https://web3forms.com/dpa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            acuerdo de tratamiento de datos (DPA)
          </a>
          . Según esas fuentes publicadas por el proveedor, Web3Forms puede
          conservar los envíos en su plataforma por un máximo de hasta tres años
          (es el plazo del proveedor, no un plazo propio de {siteConfig.name}) y
          puede apoyarse en subencargados. Este sitio no mantiene una base de
          datos propia: una vez enviado, tu mensaje queda en la casilla de correo
          de {siteConfig.name} y, según su política, en la plataforma del
          proveedor.
        </p>
        <p>
          <strong className="text-foreground">
            Verificación anti-spam (hCaptcha) y datos técnicos:
          </strong>{" "}
          para proteger el formulario del spam y el abuso automatizado, antes de
          enviar se carga hCaptcha (servicio de Intuition Machines, Inc.). Para
          distinguir personas de robots, hCaptcha puede procesar datos técnicos
          de tu dispositivo y navegación (por ejemplo, dirección IP y señales del
          navegador), conforme a su{" "}
          <a
            href="https://www.hcaptcha.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            política de privacidad
          </a>
          . Usamos hCaptcha únicamente con fines de seguridad anti-abuso en este
          sitio, no para publicidad. Además, por configuración de Web3Forms, los
          correos de notificación que recibimos incluyen la dirección IP desde la
          que se envió el formulario.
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
          solicitar el acceso, la rectificación, la cancelación (eliminación), la
          oposición y el bloqueo del tratamiento de tus datos escribiendo a{" "}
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
