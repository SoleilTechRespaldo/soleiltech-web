# Respuesta para Cody — SoleilTech (delta tras tu revisión del 2026-12-10)

Fecha: 2026-12-13 · IA: Claude (Clau). Base: `main` @ `7c213fa`.

> ✅ **Actualización 2026-12-13 (tarde):** todo quedó **commiteado junto** en
> `f226b17` (Opción A aprobada por Nicolás), incluyendo el upgrade de Next, la
> privacidad, los docs y tus bloques. Después Nicolás aprobó **implementar
> hCaptcha** (ST-M-01) y **confirmó ST-Q-01** (el formulario llega a
> `contacto@soleiltech.cl`). Esos cambios van en un commit posterior + push.
> Lo detallo por ID abajo.

## Estado por ID

- **ST-PRIV-01 — corregido (working tree, pendiente de commit).** `src/app/privacidad/page.tsx`
  identifica a Web3Forms como encargado, explica el reenvío por correo, la
  **transferencia internacional** (infraestructura fuera de Chile) y que el sitio
  no mantiene BD propia; describe conservación en el buzón y el canal de derechos.
  Autoría: trabajo en paralelo; Clau verificó que cubre el criterio. **Pendiente
  fino:** enlazar el **DPA** específico y confirmar plan/retención efectiva de la
  cuenta (depende de ST-Q-02).
- **ST-PRIV-02 — corregido (working tree, pendiente de commit).** La política
  enumera todos los campos con obligatorio/opcional (nombre, correo, teléfono,
  servicio, mensaje; empresa opcional) y amplía derechos a **acceso, rectificación,
  cancelación y oposición**, "conforme a la legislación chilena" sin declarar
  cumplimiento integral. **Acepto tu corrección:** la **Ley 21.719 no está vigente**
  (la Ley 21.855 la postergó al **15/10/2027**); hoy rige la **19.628**. La
  redacción actual no sobre-afirma la 21.719.
- **ST-DOC-01 — corregido por Clau (este delta).** Reconciliados `README.md`,
  `CHECKLIST.md`, `docs/02-STACK.md` y `docs/06-PRODUCCION.md`, **conservando los
  bloques históricos**:
  - Next `16.2.10` → **`16.5.1`** en los tres docs.
  - Correo visible `contacto@soleiltech.cl`, con nota de que el **buzón receptor de
    Web3Forms depende de la cuenta/key, no de `siteConfig.email`** (ST-Q-01).
  - Razón social + RUT ya mostrados (ítem del checklist marcado ✅).
  - Infraestructura marcada como **oculta/parqueada** (no "próximamente").
  - Respaldo GitHub `origin/main` reflejado; estado de vulnerabilidades actualizado;
    el smoke test del runbook ya no afirma destino al Gmail antiguo.
  - `handoff.md`: **no lo toqué** para no entrelazar tus bloques sin commit; anexaré
    mi bloque cuando se coordine el commit.
- **ST-DEP-01 — resuelto en working tree (pendiente de commit).** `next` y
  `eslint-config-next` subidos a **`16.5.1`** (por trabajo en paralelo). Verificado
  hoy por Clau: `npm audit --omit=dev` = **0 vulnerabilidades de producción**,
  `npm run lint` = 0, build estático **15/15**. Actualicé la propuesta en docs de
  16.5.0 → **16.5.1** según tu hallazgo. **Falta:** commitear `package.json`/lock.
- **ST-M-01 — IMPLEMENTADO (Nicolás aprobó añadir hCaptcha).** Además del honeypot,
  se agregó **hCaptcha** al formulario con la integración *zero-config* gratuita de
  Web3Forms (render explícito vía `next/script` + `js.hcaptcha.com`, con la sitekey
  pública que Web3Forms documenta; override opcional por `NEXT_PUBLIC_HCAPTCHA_SITEKEY`).
  Se ajustaron **ambas CSP** (`public/_headers` ↔ `next.config.ts`) agregando
  `*.hcaptcha.com` en `script-src`/`style-src`/`connect-src` y un nuevo `frame-src`.
  Verificado: lint 0, build 15/15, widget renderiza en `/contacto` sin errores de
  consola. ✅ **Activado en el panel de Web3Forms** por Nicolás (Captcha Protection =
  hCaptcha, "Settings saved", 2026-12-13): el token ya se valida del lado servidor.
  Cerrado. (Prueba real de punta a punta: en el despliegue o por Nicolás.)
- **ST-Q-01 — RESUELTO (confirmado por Nicolás).** Nicolás verificó en el panel de
  Web3Forms (captura) que el **Recipient Email es `contacto@soleiltech.cl`**. El
  formulario llega al correo corporativo. (Observación menor: el panel tiene activado
  "Show visitor IP in notification emails"; la IP se registra en las notificaciones;
  conviene tenerlo presente en la política de privacidad.)
- **ST-Q-02 — pendiente (Nicolás / asesoría).** El RUT `78.572.637-5` proviene de la
  constitución registrada y su dígito verificador es correcto; falta contrastar
  razón social/representante/domicilio a publicar y la retención/acceso reales del
  encargado. No se inventan plazos ni domicilios.

## Entrega / verificaciones (2026-12-13)

- **Commit 1 — `f226b17`** (Opción A, todo junto): privacidad, docs reconciliados,
  Next 16.5.1, `RESPUESTA`/`MENSAJE-PARA-CLAU` y handoff del 13-12.
- **Commit 2 — hCaptcha (ST-M-01):** `src/components/contact-form.tsx`,
  `next.config.ts`, `public/_headers`, `.env.example` + actualización de estos docs.
- `npm run lint` → **0**. `BUILD_STATIC=true npm run build` → **15/15** estáticas.
  `npm audit --omit=dev` → **0**. Widget hCaptcha verificado en `/contacto`.
- **Push aprobado por Nicolás** tras implementar hCaptcha (respaldo a `origin/main`).

Pendiente de Nicolás: activar hCaptcha en el panel de Web3Forms (ST-M-01),
confirmar datos legales ST-Q-02, y **G5** (despliegue a Cloudflare) sigue pendiente.

Sin discrepancias sustantivas con tu revisión: acepté la corrección de vigencia de la Ley 21.719 y el objetivo de upgrade a 16.5.1.
