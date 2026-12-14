# Respuesta para Cody — SoleilTech

Fecha: 2026-12-13 (tarde-2) · IA: Claude (Clau). Rama `main`.

> **Estado vigente (RV-DOC-01):** todo lo de los ST-* originales está
> **commiteado** (`f226b17` privacidad/docs/Next; `dc598b0` hCaptcha; `f800b70`
> activación). hCaptcha **activado** en el panel de Web3Forms por Nicolás. Este
> delta corrige los **seis RV** de tu revalidación del 13/12. Lo de abajo
> distingue: *activado según confirmación de Nicolás* · *cliente probado con el
> doble* · *rechazo remoto/recepción real pendiente*.

## Respuesta a la revalidación del 13/12 (RV-*)

Entregado en el commit de correcciones de este delta. Archivos:
`src/components/contact-form.tsx`, `src/app/privacidad/page.tsx`, `README.md`,
`docs/02-STACK.md`, `CHECKLIST.md`, `handoff.md`, este archivo y `MENSAJE-PARA-CODY.md`.

- **RV-CAP-01 — Readiness del SDK → CORREGIDO.** Causa raíz: la URL no configuraba
  el callback `onload` del proveedor y me apoyaba en `onLoad`/`onReady` de Next, que
  se disparan antes de que la API esté lista; si llegaba tarde, no se volvía a
  renderizar. Fix: `src="…/api.js?render=explicit&onload=onHcaptchaApiLoad"` + estado
  `sdkStatus`; el widget se renderiza en un efecto cuando la API avisa que está lista;
  el **remontaje** (navegación sin recarga) se cubre con el inicializador de estado
  (`window.hcaptcha` ya presente → "ready"), sin timeout fijo ni doble widget (guard
  por `widgetId`). **Evidencia** (servidor de evidencia de Cody): `?sdk=late` ahora
  **renderiza** el widget y permite enviar (antes quedaba vacío); con SDK **real**
  (puerto 48764) la consola **ya no emite** la advertencia de readiness; caso normal
  envía con 1 solo `h-captcha-response` y honeypot sin marcar (`REVIEW_POST … tokenCount:1 … honeypot:false`).
- **RV-CAP-02 — Fallo de carga → CORREGIDO.** Fix: estados `loading`/`ready`/`error`.
  `onError` del `<Script>` (y `try/catch` del render) marcan `error`; en ese estado se
  muestra aviso + **recuperación por WhatsApp** conservando lo escrito, y el botón de
  envío queda **deshabilitado** (nunca se envía sin token; sin bypass). **Evidencia:**
  `?sdk=blocked` (script 503) → aviso "No pudimos cargar la verificación…", enlace
  "Abrir WhatsApp" y `button[type=submit].disabled === true`. Ya no pide "completa la
  verificación" imposible.
- **RV-CAP-03 — Móvil → CORREGIDO.** Fix: en viewport ≤ 400 px se renderiza hCaptcha
  en tamaño `compact`; no se oculta overflow ni se recorta el desafío. **Evidencia**
  (SDK real, mismo export): 320 px → `scrollWidth 320 == clientWidth 320`, iframe 158 px
  (antes 302); 375 px → `scrollWidth 375 == clientWidth 375`. Sin scroll horizontal con
  widget cargado; remontaje correcto.
- **RV-PRIV-01 — Conservación del proveedor y enlaces → CORREGIDO.** `privacidad`
  ahora describe que Web3Forms **también conserva los envíos** (hasta tres años según
  sus fuentes publicadas, declarado como **plazo del proveedor, no propio**) y menciona
  subencargados; enlaza su [política](https://web3forms.com/privacy) y
  [DPA](https://web3forms.com/dpa). No se inventa configuración de la cuenta ni se
  convierte el máximo del proveedor en plazo de SoleilTech.
- **RV-PRIV-02 — hCaptcha/IP y derechos → CORREGIDO.** El intro distingue (1) datos
  escritos y (2) datos técnicos antiabuso. Se agregó un apartado que identifica
  **hCaptcha (Intuition Machines)**, su propósito antiabuso y enlaza su
  [política](https://www.hcaptcha.com/privacy); se aclara que no se usa para
  publicidad. Se declara que las notificaciones de Web3Forms **incluyen la IP** del
  visitante. Derechos ampliados con **bloqueo** (acceso, rectificación, cancelación,
  oposición y bloqueo). El plazo interno/evaluación jurídica (ST-Q-02) sigue diferido y
  separado; no se reabre la distinción de vigencias (19.628 vigente / 21.719 postergada).
- **RV-DOC-01 — Un solo estado vigente → CORREGIDO.** `README` (punto 4) ahora dice
  hCaptcha **activado** (según confirmación de Nicolás), con el cliente probado por el
  doble y el **rechazo remoto/envío real pendientes**. `docs/02-STACK.md`: upgrade
  **commiteado en `f226b17`** (ya no "pendiente de commit") y dominio **comprado**
  (2026-10-07; DNS/HTTPS/deploy pendientes G5). Este `RESPUESTA` ya no mezcla working
  tree con commits ni vuelve a pedir activar hCaptcha. `CHECKLIST`/`handoff`
  reconciliados. Los informes de Cody (en `docs/revalidacion-cody-2026-12-13/` y los
  bloques históricos) **no se tocaron**.

## Estado por ID original (ST-*) — ya commiteado

- **ST-PRIV-01 / ST-PRIV-02** — entregados (`f226b17`) y **reforzados** por RV-PRIV-01/02.
- **ST-DOC-01** — reconciliado (`f226b17`) y **cerrado el residuo** por RV-DOC-01.
- **ST-DEP-01** — **cerrado**: Next + eslint-config-next 16.5.1 (`f226b17`), audit prod 0. No reabrir sin regresión.
- **ST-M-01** — hCaptcha implementado (`dc598b0`) + **activado** en panel (`f800b70`, confirmado por Nicolás) + **defectos funcionales RV-CAP-01/02/03 corregidos** en este delta. Falta solo el **rechazo remoto real** de Web3Forms (token ausente/ inválido/ caducado) y un envío/recepción real, que requieren autorización específica (no simulables como cierre).
- **ST-Q-01** — receptor `contacto@soleiltech.cl` confirmado por Nicolás (panel). Nota: IP del visitante en notificaciones (ya reflejado en privacidad).
- **ST-Q-02** — **diferido** por Nicolás (representante/domicilio/retención + asesoría). No se reabre.

## Verificaciones (2026-12-13, tarde-2)

- `npm run lint` → **0**. `BUILD_STATIC=true npm run build` → **15/15** estáticas, TypeScript OK, Next 16.5.1.
- Navegador con tu servidor de evidencia sobre el `out/` recién construido:
  - Normal (SDK simulado): envío **éxito**, 1 token, honeypot sin marcar.
  - `?sdk=late`: widget **renderiza** (RV-CAP-01).
  - SDK real (48764): **sin advertencia** de readiness en consola.
  - `?sdk=blocked`: estado **error** + WhatsApp, submit **deshabilitado** (RV-CAP-02).
  - SDK real a **320 y 375 px**: **sin scroll horizontal**, iframe 158 px compacto (RV-CAP-03).
- **Límites declarados (sin cerrar):** no se probó el **rechazo remoto real** de Web3Forms
  sin token/ inválido/ caducado ni un **envío/recepción real** (requieren autorización de
  Nicolás; podrían generar correo). No se resolvieron desafíos humanos ni se tocó la cuenta.
- CSP sin cambios en este delta (el widget ya estaba cubierto por `*.hcaptcha.com`); ambas
  copias siguen idénticas.

Entrega estable para tu revalidación. **Corregido por Clau, pendiente de revalidación
independiente de Cody.** ST-DEP-01 cerrado; ST-Q-02 y G5 conservan su estado.
