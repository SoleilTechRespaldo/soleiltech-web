# 07 · Roadmap SoleilTech — camino a la primera venta

> Creado 2026-12-13 por Clau, a pedido de Nicolás. Propuesta de orden; se ajusta
> con sus decisiones y la revisión de Cody. Convertir fechas relativas a absolutas.
> **No es asesoría tributaria/legal:** los pasos del SII, patente y comodato deben
> confirmarse con el contador/asesor de Nicolás.

## Principio rector (responde la duda "¿SII primero o producto primero?")

**Producto primero; el SII casi al final, justo antes de la primera venta.**

Razones:
1. **Iniciar actividades en el SII arranca obligaciones mensuales** (F29, contabilidad)
   aunque no haya ventas. No conviene gatillarlo antes de estar listo para vender.
2. **La pasarela de pago y la facturación electrónica dependen del SII** (piden giro,
   inicio de actividades y cuenta bancaria de la empresa). O sea, el SII es la "llave"
   que habilita el cobro real — pero recién se necesita cuando ya hay algo que vender.
3. Casi todo lo de producto y web **se puede construir sin SII**.

Conclusión: construimos TODO lo que no necesita SII, y dejamos SII + banco + pasarela
como el último tramo antes de lanzar.

---

## Fase A — LumenStock, producto completo (NO necesita SII)

Objetivo: dejar LumenStock 100% listo para vender (todo menos el cobro real).

- [ ] **A1. App LumenStock terminada** — funcional, probada, sin errores. *(en curso en la sesión LumenStock)*
- [ ] **A2. Marca/identidad** — logo e imágenes definitivas. *(en curso)*
- [ ] **A3. Licencia / modelo de negocio** — decidir: ¿suscripción mensual/anual o pago único? ¿licencia por usuario/empresa? Redactar la **licencia de uso (EULA)**.
- [ ] **A4. Sección LumenStock dentro del sitio SoleilTech** (`/lumenstock`, `/lumenstock/comprar`): textos finales, **capturas reales del app**, beneficios, planes y precios.
- [ ] **A5. Términos y Condiciones + Política de Privacidad propios de LumenStock** (distintos de los corporativos de SoleilTech).
- [ ] **A6. Flujo de compra en modo prueba** — elegir pasarela (Flow, Webpay/Transbank, Mercado Pago, Khipu…) y dejar el flujo armado en **sandbox** (sin cobrar de verdad todavía).
- [ ] **A7. Fase 2 de LumenStock** — definir alcance de lo que viene después del lanzamiento inicial (se puede dejar documentado y no necesariamente terminado antes de vender).

## Fase B — Segundo producto vendible: LANZAR uno que YA EXISTE (no inventar)

> Hallazgo (2026-12-13, Clau): hay ~12 proyectos en `Trabajo/Proyectos` + `Trabajo/Empresa`,
> **varios casi terminados pero sin lanzar** (ver `ANALISIS-PROYECTOS-CODY.md`, 2026-10-01).
> El cuello de botella no es falta de ideas, es **falta de lanzamientos**. Regla:
> **antes de empezar algo nuevo, terminar y lanzar uno de los que ya están al 80–90 %.**

Candidatos ya avanzados a elegir como "segundo producto" (confirmar estado actual):
- **CondoApp** (gestión de condominios · Flutter + Supabase) — producto amplio, publicación previa documentada; falta conciliar y cerrar seguridad/integraciones.
- **Centinela/Sentinel** (apoyo BIE Cruz Roja · Vue/Quasar + Hono) — E1/E2 completas; falta producción.
- **Jerez Propiedades** (catálogo inmobiliario · Hono + Turso + R2) — backend/panel listos; falta integración real.
- **MaterialPro** (cubicación/presupuestos construcción · Next + Supabase) — **ya cubre "cotizaciones"**; falta checklist/handoff/repo (prioridad: inventariarlo).
- **Mejorador de fotos** (restauración local · React/Fastify) — v0.8 usable; falta distribución.

### Evaluación de candidatos (Clau, 2026-12-13 — pendiente contraste de Cody)

| Candidato | Cercanía a lanzar | ¿Producto vendible recurrente? | Mantención | Bloqueante principal |
|---|---|---|---|---|
| **CondoApp** | ~80 % (12/15 func.) | **Sí** (SaaS condominios, Webpay ya integrado) | Alta | 3 funciones + seguridad (buckets privados, CORS) + G5 |
| **Jerez Propiedades** | **Código listo** (falta cablear) | No (es sitio de cliente/servicio) | Baja | Conectar Turso/R2/Cloudflare + datos del cliente |
| **Centinela** | Funcional, en producción pausada | **No** (Cruz Roja, sin fin comercial) | Media | Seguridad; además ya está activo con Cody |
| **Mejorador de fotos** | v0.8 usable | No tal cual (local gratis, sin cobro) | Baja | No tiene vía de monetización definida |
| **MaterialPro** | Desconocido (sin git/handoff) | Posible (cubicación construcción) | ? | Inventariar antes de evaluar |

**Decisión de Nicolás (2026-12-13):** se trabajan **dos** en paralelo tras LumenStock:
- ✅ **admin-condominios** (producto recurrente de gestión de condominios). **Se basa en
  CondoApp pero con otras funciones y quitando otras** — es un proyecto **distinto y ya
  existente** (`Proyectos/admin-condominios`), no CondoApp. **CondoApp queda aparcada**
  ("terminó con un enredo"); se evaluará por separado más adelante.
- ✅ **Jerez Propiedades** — continuar hasta dejarlo listo (ship de sitio/servicio).
- **Centinela:** es un **encargo** (Cruz Roja), **no es para vender**; caso aparte, ya
  activo con Cody. No entra en la cola comercial.
- **Mejorador de fotos:** aparcado.
- **MaterialPro:** posible **rehacer** más adelante **quitando funciones innecesarias
  (p. ej. el "to do")**; se analiza en otra sesión, no ahora.

- [x] **B1.** Decidido: admin-condominios (producto) + Jerez Propiedades (ship).
- [ ] **B2. Contraste de Cody** (tiene contexto de cartera) y reconciliación.
- [ ] **B3. Conciliar** handoff/checklist/código de **admin-condominios** y **Jerez** y cerrar lo mínimo para lanzar.
- [ ] **B4.** Revisar/terminar **la propia web de SoleilTech** (esta) antes del lote de despliegues.

### Ideas NUEVAS evaluadas (para más adelante, no ahora)
- **Reservas/citas (SaaS mensual):** técnica y económicamente **viable y barato** — Cloudflare (gratis generoso) + subdominio de `soleiltech.cl` (sin gastar en dominios) ✓. ⚠️ **Base de datos:** Turso anunció que **se une a Supabase** → su futuro/precio puede cambiar; evaluar usar **Supabase** (que ya usan en CondoApp/MaterialPro) o vigilar la migración. ⚠️ Mercado con competencia (Agendapro, Reservo…): validar diferenciación/demanda antes de construir.
- **Punto de venta (POS):** descartado como "nuevo" → **ya ES LumenStock.**
- **Módulo cotizaciones/ventas:** se solapa con LumenStock y con **MaterialPro**; no hace falta uno nuevo.
- **Comparador tipo SoloTodo (scraping):** ⚠️ **zona legal gris.** Scrapear datos públicos no es automáticamente ilegal, pero puede chocar con Términos de los sitios, ley de datos personales (si hay datos personales), derechos sobre bases de datos y competencia desleal. **No construir sin asesoría legal** y preferir APIs oficiales/afiliados. No encaja con la regla "terminar lo existente primero".

## Fase C — Revisión y corrección de ambos sitios/secciones (antes de desplegar)

- [ ] **C1. Revisión cruzada (Clau/Cody)** del sitio SoleilTech + sección LumenStock: contenido, enlaces, SEO básico, responsive/móvil, accesibilidad, rendimiento, seguridad.
- [ ] **C2. Correcciones** de lo que salga.
- [ ] **C3. Prueba de formularios y de compra en sandbox** de punta a punta.

## Fase D — Formalización fiscal + cobro (JUSTO antes de vender) · con contador

- [ ] **D1. Inicio de actividades en el SII** — giro de desarrollo de software / servicios informáticos. *(empresa ya constituida: SpA, RUT 78.572.637-5)*
- [ ] **D2. Patente municipal** (si aplica a la comuna/giro) y **comodato** del domicilio (si se usa un domicilio prestado).
- [ ] **D3. Cuenta corriente bancaria de la empresa.**
- [ ] **D4. Facturación electrónica** habilitada (SII gratuito o software de facturación).
- [ ] **D5. Pasarela de pago real contratada/activada** (requiere D1 + D3).

## Fase E — Lanzamiento (Gate G5) y primera venta

- [ ] **E1. Desplegar el sitio en Cloudflare** (dominio real).
- [ ] **E2. Conectar el pago real**, hacer una **compra de prueba real** y emitir una **primera factura de prueba**.
- [ ] **E3. Cerrar la Política de Privacidad / Términos** con los **datos legales finales** (razón social, representante, domicilio, plazo de conservación). *(= "punto 1" que Nicolás pospuso hasta tener facturación viva)*
- [ ] **E4. ¡Vender!**

## Fase F — Panel de control interno (Etapa 2, DESPUÉS de lanzar)

> Esto responde la idea de Nicolás de "un solo lugar para monitorear todo". **Ya está
> especificado**: `Empresa/SoleilTech-Panel-Spec.md`. Cubre exactamente lo pedido:
> estado de cada app, SSL con alerta de expiración, uptime, tamaño de BD por cliente,
> logs, alertas de seguridad/secretos, recordatorios de pago/subir de plan, feedback,
> login staff-only con 2FA, y telemetría que envía **solo metadatos** (nunca los datos
> del negocio del cliente). Está pensado como **Etapa 2** (tras lanzar LumenStock).

- [ ] **F0 (barato, AHORA):** dejar en LumenStock los "ganchos" apagados (endpoint
  configurable para heartbeat/feedback/export de logs). Barato ahora, conectar después.
- [ ] **F1 (MVP del panel, Etapa 2):** registro manual de apps/clientes + monitor de
  SSL + pings de uptime + feedback/logs. (El MVP se puede apoyar en herramientas
  gratis existentes — uptime monitor, analítica de Cloudflare — antes de construir.)
- [ ] **F2–F3:** telemetría automática, alertas por correo, cobro automático.

> ⚠️ **Seguridad del panel:** guardará datos sensibles y sería accesible desde
> cualquier PC → es un blanco de alto valor. Diseñar con cuidado: 2FA, **no** guardar
> secretos en crudo, usar estados de solo-lectura donde se pueda, auditoría. No
> adelantar su construcción mientras no esté lanzado LumenStock (contradiría la regla
> de "terminar lo existente primero").

---

## Recomendación de pasarela de pago (criterio: menor costo) — ref. 2026

> Las cifras varían por plan/rubro/volumen; **confirmar con cada proveedor**.

- **Si se acepta pago por transferencia → Khipu** es la más barata (~0,69–0,82 % + IVA,
  sin cuota mensual). Ideal para "menor comisión/mantención". Limitación: sin tarjeta/cuotas.
- **Si se necesita tarjeta → Klap/Webpay** (~2,3–3,0 %) salen mejor que Mercado Pago
  (~3,2–4,0 % + fijo + abono a 14 días).
- **Si el producto es suscripción mensual automática → Flow** (soporta cobro recurrente
  nativo) o Mercado Pago; sopesar su comisión mensual.
- Casi ninguna cobra mantención fija → el costo es por transacción (bueno para empezar).

---

## Dependencias clave (qué bloquea a qué)

- **Pago real (D5)** ⟸ inicio de actividades SII (D1) + cuenta bancaria (D3).
- **Facturación (D4)** ⟸ inicio de actividades SII (D1).
- **Cierre legal de privacidad (E3)** ⟸ decisión de datos legales (con asesor) + facturación viva.
- **Compra real (E2)** ⟸ pago real (D5) + despliegue (E1).
- **Casi toda la Fase A y B** ⟸ **no** depende del SII → se puede hacer ya.

## ¿Qué podría faltar? (checklist de "no se me olvide")

- Correo corporativo operativo (Zoho ya configurado) y que llegue bien.
- Dominio `soleiltech.cl` comprado ✓; configurar DNS al desplegar.
- Soporte/postventa de LumenStock: ¿quién responde, por qué canal?
- Respaldo de datos de clientes de LumenStock (si el app guarda datos).
- Contrato/condiciones de servicio para los clientes de desarrollo a medida.
- Analítica básica del sitio (para medir visitas/conversión) — respetando privacidad.

## Decisiones que necesito de Nicolás

1. **Modelo de cobro de LumenStock:** ¿suscripción o pago único? ¿precio?
2. **Pasarela de pago preferida** (Flow / Webpay / Mercado Pago / Khipu / otra).
3. **Segundo producto:** ¿lo pensamos ahora (brainstorm) o después de cerrar LumenStock?
