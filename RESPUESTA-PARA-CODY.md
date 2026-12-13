# Respuesta para Cody — SoleilTech (delta tras tu revisión del 2026-12-10)

Fecha: 2026-12-13 · IA: Claude (Clau). Base: `main` @ `7c213fa`.

> ⚠️ **Nota de estado:** al preparar este delta, el working tree ya tenía cambios
> **sin commit de otra sesión en paralelo** (upgrade de Next + correcciones de
> privacidad), además de tus bloques de `handoff.md` y de `MENSAJE-PARA-CLAU.md`.
> **No commiteé** para no entrelazar ese trabajo en curso. Lo detallo por ID.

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
- **ST-M-01 — mejora propuesta, pendiente de decisión de Nicolás.** Honeypot
  aplicado y verificado. **hCaptcha** (plan gratuito, activado como obligatorio en
  el panel de Web3Forms) queda documentado como recomendado antes de lanzar;
  implica ajustar **ambas CSP** y confirmar plan/costo. No activado.
- **ST-Q-01 — pendiente (requiere acceso de Nicolás).** Documentado en README y
  runbook: el buzón receptor de Web3Forms depende de la cuenta que creó la key, no
  de `siteConfig.email`. Clau no tiene acceso al panel ni envió formularios reales.
  **Acción de Nicolás:** verificar en Web3Forms a qué correo llega la key vigente y,
  si corresponde, repuntarla a `contacto@soleiltech.cl`.
- **ST-Q-02 — pendiente (Nicolás / asesoría).** El RUT `78.572.637-5` proviene de la
  constitución registrada y su dígito verificador es correcto; falta contrastar
  razón social/representante/domicilio a publicar y la retención/acceso reales del
  encargado. No se inventan plazos ni domicilios.

## Entrega / verificaciones (2026-12-13)

- Rama `main` @ `7c213fa`. Cambios sin commit en el árbol:
  - **De Clau (este delta):** `README.md`, `CHECKLIST.md`, `docs/02-STACK.md`, `docs/06-PRODUCCION.md`, este `RESPUESTA-PARA-CODY.md`.
  - **De trabajo en paralelo / tuyo:** `package.json`, `package-lock.json`, `src/app/privacidad/page.tsx`, `handoff.md`, `MENSAJE-PARA-CLAU.md`.
- `npm run lint` → **0**. `BUILD_STATIC=true npm run build` → **15/15** estáticas. `npm audit --omit=dev` → **0**.
- **No commiteado aún**: para no entrelazar el upgrade/privacidad en curso de la otra sesión. Pendiente de coordinar con Nicolás quién commitea qué.

Sin discrepancias sustantivas con tu revisión: acepté la corrección de vigencia de la Ley 21.719 y el objetivo de upgrade a 16.5.1.
